import type { MetadataRoute } from 'next'
import { q } from '@/lib/db'
import { SITE } from '@/lib/site'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await q<{ slug: string }>("SELECT slug FROM products WHERE status != 'hidden'")
  const articles = await q<{ slug: string; product_slug: string; updated_at: string }>(
      `SELECT a.slug, p.slug AS product_slug, a.updated_at FROM articles a JOIN products p ON p.id = a.product_id
       WHERE a.status = 'published' AND p.status != 'hidden'`,
    )
  return [
    { url: SITE.url, changeFrequency: 'weekly', priority: 1 },
    ...products.map((p) => ({ url: `${SITE.url}/${p.slug}`, priority: 0.8 })),
    ...articles.map((a) => ({ url: `${SITE.url}/${a.product_slug}/${a.slug}`, lastModified: new Date(a.updated_at.replace(' ', 'T') + 'Z'), priority: 0.6 })),
  ]
}
export const dynamic = 'force-dynamic'
