import 'server-only'
import type { Metadata } from 'next'
import { SITE } from './site'
import { getSettings } from './settings'

export const HOME_TITLE = 'OrderPulseX Help Centre: Guides for WooCommerce Plugins'
export const HOME_DESCRIPTION =
  'Setup guides, how-tos and answers for OrderPulseX failed payment recovery, NexoraX AI chat and every Kelvora Enterprises plugin for WordPress and WooCommerce.'

type PageMeta = {
  /** A written SEO title, used as is. */
  seoTitle?: string
  /** A fallback title, shown with the site name after it. */
  title?: string
  description?: string
  keywords?: string
  path: string
  /** Image chosen in the admin for this page, if any. */
  image?: string
  /** Query string for the auto-made share image, used when no image is set. */
  autoImage: string
  type?: 'website' | 'article'
  published?: string
  modified?: string
  noindex?: boolean
}

const iso = (d?: string | null) => (d ? d.replace(' ', 'T') + (d.includes('Z') ? '' : 'Z') : undefined)

/** Full metadata for a public page: title, description, keywords, canonical, Open Graph and X (Twitter) card. */
export async function pageMeta(m: PageMeta): Promise<Metadata> {
  const s = await getSettings()
  const image = m.image || s.default_og_image || `/og?${m.autoImage}`
  const title = m.seoTitle ? { absolute: m.seoTitle } : m.title
  const shareTitle = m.seoTitle || m.title || SITE.name
  const keywords = m.keywords?.split(',').map((k) => k.trim()).filter(Boolean)
  return {
    title,
    description: m.description,
    keywords: keywords?.length ? keywords : undefined,
    alternates: { canonical: m.path },
    robots: m.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: m.type || 'website',
      url: m.path,
      siteName: SITE.name,
      title: shareTitle,
      description: m.description,
      locale: 'en_GB',
      images: [{ url: image, width: 1200, height: 630, alt: shareTitle }],
      ...(m.type === 'article' ? { publishedTime: iso(m.published), modifiedTime: iso(m.modified) } : {}),
    },
    twitter: { card: 'summary_large_image', title: shareTitle, description: m.description, images: [image] },
  }
}

export { iso }

/** JSON for a <script type="application/ld+json">, safe to put inside HTML. */
export const ldJson = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c')

export const ORGANIZATION = {
  '@type': 'Organization',
  '@id': `${SITE.url}/#organization`,
  name: SITE.company,
  url: SITE.mainSite,
  logo: `${SITE.url}/icon.svg`,
  email: SITE.supportEmail,
  brand: { '@type': 'Brand', name: 'OrderPulseX' },
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: SITE.url + it.path })),
  }
}

/** Question and answer pairs from an FAQ article: each h2 is a question, the content up to the next h2 its answer. */
export function faqFromHtml(html: string) {
  const parts = html.split(/<h2[^>]*>/i).slice(1)
  const strip = (s: string) => s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()
  return parts
    .map((p) => {
      const [q, ...rest] = p.split(/<\/h2>/i)
      return { q: strip(q), a: strip(rest.join(' ')) }
    })
    .filter((x) => x.q.endsWith('?') && x.a)
}
