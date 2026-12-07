import sanitizeHtml from 'sanitize-html'
import { slugify } from './slug'

export { slugify } from './slug'

const CALLOUTS = ['tip', 'note', 'warning']

/** Clean HTML coming from the editor so only safe, expected markup is stored. */
export function cleanArticleHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: [
      'p', 'h2', 'h3', 'h4', 'ul', 'ol', 'li', 'strong', 'b', 'em', 'i', 'u', 's', 'code', 'pre',
      'blockquote', 'a', 'img', 'figure', 'figcaption', 'hr', 'br', 'mark', 'kbd',
      'table', 'thead', 'tbody', 'tr', 'th', 'td', 'colgroup', 'col', 'aside', 'div', 'span',
    ],
    allowedAttributes: {
      a: ['href', 'target', 'rel'],
      img: ['src', 'alt', 'title', 'width', 'height'],
      th: ['colspan', 'rowspan', 'style'],
      td: ['colspan', 'rowspan', 'style'],
      col: ['style'],
      p: ['style'],
      h2: ['style'], h3: ['style'], h4: ['style'],
      aside: ['data-callout'],
      div: ['data-callout'],
      ol: ['start'],
      pre: ['class'],
      code: ['class'],
    },
    allowedStyles: {
      '*': { 'text-align': [/^(left|right|center|justify)$/] },
      col: { width: [/^\d+(px|%)$/], 'min-width': [/^\d+(px|%)$/] },
    },
    allowedSchemes: ['http', 'https', 'mailto'],
    allowedSchemesByTag: { img: ['http', 'https'] },
    allowProtocolRelative: false,
    transformTags: {
      a: (tagName, attribs) => {
        const href = attribs.href || ''
        const external = /^https?:\/\//i.test(href) && !/^https?:\/\/help\.orderpulsex\.com/i.test(href)
        const out: Record<string, string> = external ? { href, target: '_blank', rel: 'noopener noreferrer' } : { href }
        return { tagName, attribs: out }
      },
      aside: (tagName, attribs) => ({
        tagName,
        attribs: CALLOUTS.includes(attribs['data-callout']) ? { 'data-callout': attribs['data-callout'] } : { 'data-callout': 'note' },
      }),
    },
  })
}

export function htmlToText(html: string): string {
  return sanitizeHtml(html.replace(/<\/(p|h\d|li|tr|td|th|blockquote|pre|aside|div|figcaption)>/gi, '$& '), {
    allowedTags: [],
    allowedAttributes: {},
  })
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
}

export type TocItem = { id: string; text: string; level: 2 | 3 }

/** Give each h2/h3 a stable id so the page can show a table of contents. */
export function withHeadingIds(html: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = []
  const used = new Set<string>()
  const out = html.replace(/<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi, (_m, lvl: string, attrs: string, inner: string) => {
    const text = htmlToText(inner)
    let id = slugify(text) || 'section'
    let n = 2
    while (used.has(id)) id = `${slugify(text)}-${n++}`
    used.add(id)
    toc.push({ id, text, level: Number(lvl) as 2 | 3 })
    return `<h${lvl}${attrs} id="${id}"><a class="anchor" href="#${id}" aria-hidden="true" tabindex="-1">#</a>${inner}</h${lvl}>`
  })
  return { html: out, toc }
}

export function readingMinutes(text: string): number {
  return Math.max(1, Math.round(text.split(/\s+/).length / 200))
}
