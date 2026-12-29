import { ImageResponse } from 'next/og'
import fs from 'node:fs/promises'
import path from 'node:path'
import { one } from '@/lib/db'
import { SITE } from '@/lib/site'
import { withPrices } from '@/lib/prices'

/**
 * Branded 1200×630 share image, made on the fly for any page without its own.
 * Text comes from the database by id or slug, never from the address, so it can't be used to make arbitrary images.
 */
const fontDir = path.join(/*turbopackIgnore: true*/ process.cwd(), 'node_modules/@fontsource/ibm-plex-sans/files')
let fonts: Promise<{ name: string; data: Buffer; weight: 400 | 700; style: 'normal' }[]> | undefined
const loadFonts = () =>
  (fonts ??= Promise.all([
    fs.readFile(path.join(fontDir, 'ibm-plex-sans-latin-400-normal.woff')).then((data) => ({ name: 'Plex', data, weight: 400 as const, style: 'normal' as const })),
    fs.readFile(path.join(fontDir, 'ibm-plex-sans-latin-700-normal.woff')).then((data) => ({ name: 'Plex', data, weight: 700 as const, style: 'normal' as const })),
  ]))

export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams
  let eyebrow = 'Help Centre'
  let title = 'How can we help?'
  let sub = 'Guides, how-tos and answers for every OrderPulseX product'
  let accent = '#2bd4b4'

  const a = sp.get('a')
  const p = sp.get('p')
  const c = sp.get('c')
  if (a && /^\d+$/.test(a)) {
    const row = await withPrices(await one<{ title: string; excerpt: string; product: string; accent: string; category: string | null }>(
      `SELECT a.title, a.excerpt, p.name AS product, p.accent, c.name AS category FROM articles a JOIN products p ON p.id = a.product_id
       LEFT JOIN categories c ON c.id = a.category_id WHERE a.id = ? AND a.status = 'published'`,
      [Number(a)],
    ), 'USD')
    if (row) {
      title = row.title
      sub = row.excerpt
      eyebrow = row.category ? `${row.product} · ${row.category}` : row.product
      accent = row.accent
    }
  } else if (c && /^\d+$/.test(c)) {
    const row = await one<{ name: string; description: string; product: string; accent: string }>(
      'SELECT c.name, c.description, p.name AS product, p.accent FROM categories c JOIN products p ON p.id = c.product_id WHERE c.id = ?',
      [Number(c)],
    )
    if (row) {
      title = row.name
      sub = row.description
      eyebrow = `${row.product} help`
      accent = row.accent
    }
  } else if (p && /^[a-z0-9-]+$/.test(p)) {
    const row = await one<{ name: string; tagline: string; accent: string }>("SELECT name, tagline, accent FROM products WHERE slug = ? AND status != 'hidden'", [p])
    if (row) {
      title = `${row.name} help`
      sub = row.tagline
      accent = row.accent
    }
  }
  const clip = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s)
  const host = SITE.url.replace(/^https?:\/\//, '')

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px', background: '#0f2236', fontFamily: 'Plex', color: '#fff', position: 'relative' }}>
        <div style={{ position: 'absolute', right: -160, top: -160, width: 560, height: 560, borderRadius: 560, background: accent, opacity: 0.16, display: 'flex' }} />
        <div style={{ position: 'absolute', right: 60, bottom: -220, width: 420, height: 420, borderRadius: 420, background: '#0a9b83', opacity: 0.18, display: 'flex' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <svg width="56" height="56" viewBox="0 0 256 256"><rect width="256" height="256" rx="60" fill="#0b1a2b" stroke="#2BD4B4" strokeWidth="8" /><path d="M34 140 H86 L104 92 L128 186 L150 112 L162 140 H222" fill="none" stroke="#2BD4B4" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <div style={{ fontSize: 30, fontWeight: 700, display: 'flex' }}>OrderPulseX<span style={{ color: '#9fb3c8', fontWeight: 400, marginLeft: 10 }}>Help Centre</span></div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22, maxWidth: 980 }}>
          <div style={{ fontSize: 26, color: accent, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', display: 'flex' }}>{clip(eyebrow, 60)}</div>
          <div style={{ fontSize: title.length > 48 ? 60 : 72, fontWeight: 700, lineHeight: 1.08, display: 'flex' }}>{clip(title, 90)}</div>
          {sub && <div style={{ fontSize: 30, color: '#c5d3e0', lineHeight: 1.35, display: 'flex' }}>{clip(sub, 130)}</div>}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 24, color: '#9fb3c8' }}>
          <span>{host}</span>
          <div style={{ display: 'flex', height: 8, width: 160, borderRadius: 8, background: accent }} />
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: await loadFonts(), headers: { 'Cache-Control': 'public, max-age=86400, s-maxage=86400' } },
  )
}
