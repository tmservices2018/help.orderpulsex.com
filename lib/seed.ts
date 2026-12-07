import type { PoolConnection, ResultSetHeader, RowDataPacket } from 'mysql2/promise'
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
  /** Built-in articles that no longer match the product. An update turns them into drafts. */
  retired?: string[]
}

export const SEED_PRODUCTS = [orderpulsex, nexorax, codshieldx, reachx]

export type SyncResult = { added: number; updated: number; unchanged: number; skipped: string[]; retired: number }

type Row = RowDataPacket & Record<string, unknown>

/**
 * Writes the built-in products, categories and articles (written from each plugin's readme) to the database.
 * On an empty database it creates everything. On a live one it adds what is new and updates what changed,
 * matching by slug. Anything edited in the admin is left alone unless `force` is set.
 */
export async function syncContent(conn: PoolConnection, { force = false } = {}): Promise<SyncResult> {
  const out: SyncResult = { added: 0, updated: 0, unchanged: 0, skipped: [], retired: 0 }
  const [[maxSort]] = await conn.query<Row[]>('SELECT COALESCE(MAX(sort), -1) AS n FROM products')
  let nextSort = Number(maxSort.n) + 1

  for (const p of SEED_PRODUCTS) {
    const [[prod]] = await conn.query<Row[]>('SELECT id, edited_in_admin FROM products WHERE slug = ?', [p.slug])
    let productId: number
    if (!prod) {
      const [res] = await conn.query<ResultSetHeader>(
        `INSERT INTO products (slug, name, tagline, description, platform, accent, status, website_url, sort) VALUES (?,?,?,?,?,?,?,?,?)`,
        [p.slug, p.name, p.tagline, p.description, p.platform, p.accent, p.status, p.website_url, nextSort++],
      )
      productId = res.insertId
    } else {
      productId = Number(prod.id)
      if (!prod.edited_in_admin || force) {
        await conn.query(
          'UPDATE products SET name=?, tagline=?, description=?, platform=?, accent=?, status=?, website_url=? WHERE id=?',
          [p.name, p.tagline, p.description, p.platform, p.accent, p.status, p.website_url, productId],
        )
      } else out.skipped.push(`Product: ${p.name}`)
    }

    for (const [ci, c] of p.categories.entries()) {
      const [[cat]] = await conn.query<Row[]>('SELECT id, edited_in_admin FROM categories WHERE product_id = ? AND slug = ?', [productId, c.slug])
      let categoryId: number
      if (!cat) {
        const [cres] = await conn.query<ResultSetHeader>(
          'INSERT INTO categories (product_id, slug, name, description, icon, sort) VALUES (?,?,?,?,?,?)',
          [productId, c.slug, c.name, c.description, c.icon, ci],
        )
        categoryId = cres.insertId
      } else {
        categoryId = Number(cat.id)
        if (!cat.edited_in_admin || force) {
          await conn.query('UPDATE categories SET name=?, description=?, icon=?, sort=? WHERE id=?', [c.name, c.description, c.icon, ci, categoryId])
        }
      }

      for (const [ai, a] of c.articles.entries()) {
        const html = a.html.trim().replace(/\n\s*/g, '\n')
        const text = htmlToText(html)
        const [[art]] = await conn.query<Row[]>(
          'SELECT id, title, excerpt, body_html, category_id, featured, sort, status, edited_in_admin FROM articles WHERE product_id = ? AND slug = ?',
          [productId, a.slug],
        )
        if (!art) {
          await conn.query(
            `INSERT INTO articles (product_id, category_id, slug, title, excerpt, body_html, body_text, status, featured, sort, published_at)
             VALUES (?,?,?,?,?,?,?,'published',?,?,UTC_TIMESTAMP())`,
            [productId, categoryId, a.slug, a.title, a.excerpt, html, text, a.featured ? 1 : 0, ai],
          )
          out.added++
          continue
        }
        if (art.edited_in_admin && !force) {
          out.skipped.push(`${p.name}: ${art.title}`)
          continue
        }
        const same =
          art.title === a.title && art.excerpt === a.excerpt && art.body_html === html && Number(art.category_id) === categoryId &&
          Number(art.featured) === (a.featured ? 1 : 0) && Number(art.sort) === ai && art.status === 'published'
        if (same) {
          out.unchanged++
          continue
        }
        await conn.query(
          `UPDATE articles SET title=?, excerpt=?, body_html=?, body_text=?, category_id=?, featured=?, sort=?, status='published',
             published_at=COALESCE(published_at, UTC_TIMESTAMP()), updated_at=UTC_TIMESTAMP(), edited_in_admin=0 WHERE id=?`,
          [a.title, a.excerpt, html, text, categoryId, a.featured ? 1 : 0, ai, art.id],
        )
        out.updated++
      }
    }

    if (p.retired?.length) {
      const [res] = await conn.query<ResultSetHeader>(
        `UPDATE articles SET status='draft', updated_at=UTC_TIMESTAMP() WHERE product_id = ? AND slug IN (?) AND status='published' ${force ? '' : 'AND edited_in_admin = 0'}`,
        [productId, p.retired],
      )
      out.retired += res.affectedRows
    }
    // A built-in category that no longer has anything in it (for example COD ShieldX's) is removed.
    await conn.query(
      `DELETE c FROM categories c WHERE c.product_id = ? AND c.edited_in_admin = 0 AND c.slug NOT IN (?)
         AND NOT EXISTS (SELECT 1 FROM articles a WHERE a.category_id = c.id AND a.status = 'published')`,
      [productId, p.categories.length ? p.categories.map((c) => c.slug) : ['']],
    )
  }
  return out
}
