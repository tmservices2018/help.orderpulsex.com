import type { MetadataRoute } from 'next'
import { q } from '@/lib/db'
import { SITE } from '@/lib/site'

const date = (d: string | null) => (d ? new Date(d.replace(' ', 'T') + 'Z') : undefined)

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, categories, articles] = await Promise.all([
    q<{ slug: string; updated: string | null }>(
      `SELECT p.slug, (SELECT MAX(a.updated_at) FROM articles a WHERE a.product_id = p.id AND a.status = 'published') AS updated
       FROM products p WHERE p.status != 'hidden' ORDER BY p.sort`,
    ),
    q<{ slug: string; product_slug: string; updated: string | null }>(
      `SELECT c.slug, p.slug AS product_slug, MAX(a.updated_at) AS updated FROM categories c
       JOIN products p ON p.id = c.product_id JOIN articles a ON a.category_id = c.id AND a.status = 'published'
       WHERE p.status != 'hidden' GROUP BY c.id, c.slug, p.slug`,
    ),
    q<{ slug: string; product_slug: string; updated_at: string }>(
      `SELECT a.slug, p.slug AS product_slug, a.updated_at FROM articles a JOIN products p ON p.id = a.product_id
       WHERE a.status = 'published' AND p.status != 'hidden'`,
    ),
  ])
  const latest = articles.reduce<string | null>((m, a) => (!m || a.updated_at > m ? a.updated_at : m), null)
  return [
    { url: SITE.url, lastModified: date(latest), changeFrequency: 'weekly', priority: 1 },
    ...products.map((p) => ({ url: `${SITE.url}/${p.slug}`, lastModified: date(p.updated), changeFrequency: 'weekly' as const, priority: 0.9 })),
    ...categories.map((c) => ({ url: `${SITE.url}/${c.product_slug}/category/${c.slug}`, lastModified: date(c.updated), priority: 0.7 })),
    ...articles.map((a) => ({ url: `${SITE.url}/${a.product_slug}/${a.slug}`, lastModified: date(a.updated_at), priority: 0.8 })),
  ]
}

export const dynamic = 'force-dynamic'
