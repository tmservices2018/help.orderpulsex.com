import 'server-only'
import { headers } from 'next/headers'

/**
 * Plan placeholders in articles, the same ones as on orderpulsex.com. Prices, plan names and website counts are set only
 * in the admin panel (Plans and prices); a placeholder always shows the current value, in the reader's currency.
 *
 *   {{pro.yearly}} {{pro.monthly}} {{pro.first_year}} {{pro.name}} {{pro.sites}} {{pro.websites}} {{pro.trial}}
 *
 * Works for every plan code (free, pro, pro3, agency). An unknown plan code stays visible, so a typo is easy to spot.
 */
export type Currency = 'USD' | 'INR'
type Plan = {
  code: string
  name: string
  is_free: boolean
  sites: number
  trial_days: number
  prices: { monthly: number | null; yearly: number | null }
  first_year?: { percent: number; yearly: number } | null
}
type PriceMap = Record<string, string>

const API = (process.env.API_URL || 'https://api.orderpulsex.com').replace(/\/+$/, '')
const RE = /\{\{\s*([a-z0-9_-]{1,40}\.(name|sites|websites|trial|yearly|monthly|first_year))\s*\}\}/g
const FRESH_MS = 60_000

function money(n: number, cur: Currency) {
  const v = cur === 'INR' ? Math.round(n) : Math.round(n * 100) / 100
  return new Intl.NumberFormat(cur === 'INR' ? 'en-IN' : 'en-US', {
    style: 'currency', currency: cur, minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2,
  }).format(v)
}

function toMap(plans: Plan[], cur: Currency): PriceMap {
  const out: PriceMap = {}
  for (const p of plans) {
    const { yearly, monthly } = p.prices
    out[`${p.code}.name`] = p.name.replace(/\s*[-–—|:(]?\s*\d+\s*(?:sites?|websites?|stores?)\)?\s*$/i, '').trim() || p.name
    out[`${p.code}.sites`] = String(p.sites)
    out[`${p.code}.websites`] = p.sites > 1 ? `up to ${p.sites} websites` : '1 website'
    out[`${p.code}.trial`] = String(p.trial_days || 0)
    out[`${p.code}.yearly`] = p.is_free ? money(0, cur) : yearly ? money(yearly, cur) : ''
    out[`${p.code}.monthly`] = p.is_free ? money(0, cur) : yearly ? money(yearly / 12, cur) : monthly ? money(monthly, cur) : ''
    // no first-purchase offer running: the normal yearly price
    out[`${p.code}.first_year`] = !p.is_free && p.first_year ? money(p.first_year.yearly, cur) : out[`${p.code}.yearly`]
  }
  return out
}

/** The price list is asked for at most once a minute. If it can't be reached, the last one that loaded is used. */
const store: Partial<Record<Currency, { at: number; map: PriceMap | null; loading?: Promise<PriceMap | null> }>> = {}

async function priceMap(cur: Currency): Promise<PriceMap | null> {
  const s = (store[cur] ??= { at: 0, map: null })
  if (Date.now() - s.at < FRESH_MS) return s.map
  s.loading ??= (async () => {
    try {
      const r = await fetch(`${API}/api/v1/public/plans?channel=portal&currency=${cur}`, { cache: 'no-store', signal: AbortSignal.timeout(4000) })
      if (!r.ok) throw new Error(`status ${r.status}`)
      const j = (await r.json()) as { plans?: Plan[] }
      if (!Array.isArray(j.plans)) throw new Error('no plans in the answer')
      s.map = toMap(j.plans, cur)
    } catch (e) {
      console.error('Price list not loaded, using the last one:', e instanceof Error ? e.message : e)
    }
    s.at = Date.now()
    s.loading = undefined
    return s.map
  })()
  return s.loading
}

/** India sees rupees, everyone else US dollars, as on orderpulsex.com: Cloudflare's country first, then the browser language. */
export async function readerCurrency(): Promise<Currency> {
  const h = await headers()
  const country = (h.get('cf-ipcountry') || '').toUpperCase()
  if (country) return country === 'IN' ? 'INR' : 'USD'
  return /(^|,)\s*(en-in|hi|bn|ta|te|mr|gu|kn|ml|pa|or)(-in)?\b/.test((h.get('accept-language') || '').toLowerCase()) ? 'INR' : 'USD'
}

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function fill(s: string, map: PriceMap | null, html: boolean) {
  return s.replace(RE, (all, key: string, field: string) => {
    const v = map?.[key]
    if (v) return html ? escapeHtml(v) : v
    // never loaded since the start, or not sold: point to the price list instead of showing code to a reader
    return (!map || v === '') && /yearly|monthly|first_year/.test(field) ? 'the price on orderpulsex.com/pricing' : all
  })
}

/**
 * Fill the placeholders in every text of a row or a list of rows. Costs nothing when there are none.
 * Fields ending in _html get HTML-safe values; everything else is escaped by React when it is shown.
 */
export async function withPrices<T>(value: T, currency?: Currency): Promise<T> {
  if (!value || !JSON.stringify(value).includes('{{')) return value
  const map = await priceMap(currency ?? (await readerCurrency()))
  const walk = (v: unknown, html: boolean): unknown => {
    if (typeof v === 'string') return fill(v, map, html)
    if (Array.isArray(v)) return v.map((x) => walk(x, html))
    if (v && Object.getPrototypeOf(v) !== Date.prototype && typeof v === 'object')
      return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x, k.endsWith('_html'))]))
    return v
  }
  return walk(value, false) as T
}
