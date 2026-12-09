import { Fragment, createElement } from 'react'

/**
 * Turns the admin's header or footer code (analytics, verification tags) into real elements.
 * Only <script>, <meta>, <link>, <noscript> and <style> are kept (with only='tags', just <meta> and <link>), at the top level. Scripts run as the page loads.
 * Meta, link and async scripts are moved into <head> by React. Admin-only setting: it is trusted code.
 */
const TAG = /<(script|noscript|style)\b([^>]*)>([\s\S]*?)<\/\1\s*>|<(meta|link)\b([^>]*?)\/?>/gi
const ATTR = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g
const RENAME: Record<string, string> = {
  class: 'className', crossorigin: 'crossOrigin', referrerpolicy: 'referrerPolicy', nomodule: 'noModule', charset: 'charSet',
  'http-equiv': 'httpEquiv', fetchpriority: 'fetchPriority', hreflang: 'hrefLang', nonce: 'nonce',
}
const BOOLEAN = new Set(['async', 'defer', 'nomodule'])

function attrs(src: string) {
  const out: Record<string, string | boolean> = {}
  for (const m of src.matchAll(ATTR)) {
    const name = m[1].toLowerCase()
    if (name.startsWith('on')) continue // no inline event handlers
    const value = m[2] ?? m[3] ?? m[4]
    out[RENAME[name] || name] = BOOLEAN.has(name) ? true : value ?? ''
  }
  return out
}

/** Just the <script>, <noscript> and <style> tags, for loading after the visitor accepts the policies. */
export const scriptTags = (html: string) => [...html.matchAll(TAG)].filter((m) => !m[4]).map((m) => m[0]).join('\n')

export function InjectedHtml({ html, only }: { html: string; only?: 'tags' }) {
  if (!html.trim()) return null
  const nodes = [...html.matchAll(TAG)].map((m, i) => {
    if (m[4]) return createElement(m[4].toLowerCase(), { key: i, ...attrs(m[5]) })
    if (only === 'tags') return null
    const tag = m[1].toLowerCase()
    const a = attrs(m[2])
    const body = m[3]
    if (tag === 'script' && a.src) return createElement('script', { key: i, ...a })
    return createElement(tag, { key: i, ...a, dangerouslySetInnerHTML: { __html: body } })
  })
  return <Fragment>{nodes}</Fragment>
}
