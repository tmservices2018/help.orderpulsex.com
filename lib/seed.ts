import type { PoolConnection, ResultSetHeader } from 'mysql2/promise'
import { htmlToText } from './html'
import { orderpulsex } from './seed/orderpulsex'
import { nexorax } from './seed/nexorax'
import { codshieldx } from './seed/codshieldx'
import { reachx } from './seed/reachx'

export type SeedArticle = { slug: string; title: string; excerpt: string; html: string; featured?: boolean }
export type SeedCategory = { slug: string; name: string; description: string; icon: string; articles: SeedArticle[] }
export type SeedProduct = {
  slug: string
  name: string
  tagline: string
  description: string
  platform: string
  accent: string
  status: 'live' | 'coming_soon'
  website_url: string
  categories: SeedCategory[]
}

/** Starter content written from the public product pages on orderpulsex.com. Runs once, on an empty database. */
export async function seedContent(conn: PoolConnection) {
  const products = [orderpulsex, nexorax, codshieldx, reachx]
  for (const [pi, p] of products.entries()) {
    const [res] = await conn.query<ResultSetHeader>(
      `INSERT INTO products (slug, name, tagline, description, platform, accent, status, website_url, sort) VALUES (?,?,?,?,?,?,?,?,?)`,
      [p.slug, p.name, p.tagline, p.description, p.platform, p.accent, p.status, p.website_url, pi],
    )
    const productId = res.insertId
    for (const [ci, c] of p.categories.entries()) {
      const [cres] = await conn.query<ResultSetHeader>(
        'INSERT INTO categories (product_id, slug, name, description, icon, sort) VALUES (?,?,?,?,?,?)',
        [productId, c.slug, c.name, c.description, c.icon, ci],
      )
      for (const [ai, a] of c.articles.entries()) {
        const html = a.html.trim().replace(/\n\s*/g, '\n')
        await conn.query(
          `INSERT INTO articles (product_id, category_id, slug, title, excerpt, body_html, body_text, status, featured, sort, published_at)
           VALUES (?,?,?,?,?,?,?,'published',?,?,UTC_TIMESTAMP())`,
          [productId, cres.insertId, a.slug, a.title, a.excerpt, html, htmlToText(html), a.featured ? 1 : 0, ai],
        )
      }
    }
  }
}
