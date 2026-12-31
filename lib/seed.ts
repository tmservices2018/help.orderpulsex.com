import { createHash } from 'node:crypto'
import type { PoolConnection, ResultSetHeader, RowDataPacket } from 'mysql2/promise'
import { htmlToText } from './html'
import { orderpulsex } from './seed/orderpulsex'
import { orderpulsexPro } from './seed/orderpulsex-pro'
import { nexorax } from './seed/nexorax'
import { codshieldx } from './seed/codshieldx'
import { reachx } from './seed/reachx'
import { SEO } from './seed/seo'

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

const NO_SEO = { title: '', description: '', keywords: '' }
/** SEO title, description and keywords for a product (key 'slug'), category ('slug/category/x') or article ('slug/x'). */
export const seoFor = (key: string) => {
  const s = SEO[key]
  return s ? { title: s[0], description: s[1], keywords: s[2] } : NO_SEO
}

export const SEED_PRODUCTS = [orderpulsex, orderpulsexPro, nexorax, codshieldx, reachx]

/** Changes whenever a built-in product, article or SEO text changes. */
export const contentVersion = () => createHash('sha256').update(JSON.stringify([SEED_PRODUCTS, SEO])).digest('hex').slice(0, 32)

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

  let before = -1 // position of the product before this one in our own order
  for (const p of SEED_PRODUCTS) {
    const [[prod]] = await conn.query<Row[]>('SELECT id, edited_in_admin, sort FROM products WHERE slug = ?', [p.slug])
    const ps = seoFor(p.slug)
    let productId: number
    if (!prod) {
      let sort = nextSort++
      if (before >= 0 && before + 1 < sort) {
        // a new product between existing ones: the ones after it move down
        sort = before + 1
        await conn.query('UPDATE products SET sort = sort + 1 WHERE sort >= ?', [sort])
      }
      before = sort
      const [res] = await conn.query<ResultSetHeader>(
        `INSERT INTO products (slug, name, tagline, description, platform, accent, status, website_url, sort, meta_title, meta_description, keywords)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
        [p.slug, p.name, p.tagline, p.description, p.platform, p.accent, p.status, p.website_url, sort, ps.title, ps.description, ps.keywords],
      )
      productId = res.insertId
    } else {
      productId = Number(prod.id)
      before = Number(prod.sort)
      if (!prod.edited_in_admin || force) {
        await conn.query(
          'UPDATE products SET name=?, tagline=?, description=?, platform=?, accent=?, status=?, website_url=?, meta_title=?, meta_description=?, keywords=? WHERE id=?',
          [p.name, p.tagline, p.description, p.platform, p.accent, p.status, p.website_url, ps.title, ps.description, ps.keywords, productId],
        )
      } else out.skipped.push(`Product: ${p.name}`)
    }

    for (const [ci, c] of p.categories.entries()) {
      const [[cat]] = await conn.query<Row[]>('SELECT id, edited_in_admin FROM categories WHERE product_id = ? AND slug = ?', [productId, c.slug])
      const cs = seoFor(`${p.slug}/category/${c.slug}`)
      let categoryId: number
      if (!cat) {
        const [cres] = await conn.query<ResultSetHeader>(
          'INSERT INTO categories (product_id, slug, name, description, icon, sort, meta_title, meta_description, keywords) VALUES (?,?,?,?,?,?,?,?,?)',
          [productId, c.slug, c.name, c.description, c.icon, ci, cs.title, cs.description, cs.keywords],
        )
        categoryId = cres.insertId
      } else {
        categoryId = Number(cat.id)
        if (!cat.edited_in_admin || force) {
          await conn.query(
            'UPDATE categories SET name=?, description=?, icon=?, sort=?, meta_title=?, meta_description=?, keywords=? WHERE id=?',
            [c.name, c.description, c.icon, ci, cs.title, cs.description, cs.keywords, categoryId],
          )
        }
      }

      for (const [ai, a] of c.articles.entries()) {
        const html = a.html.trim().replace(/\n\s*/g, '\n')
        const text = htmlToText(html)
        const as = seoFor(`${p.slug}/${a.slug}`)
        const [[art]] = await conn.query<Row[]>(
          `SELECT id, title, excerpt, body_html, category_id, featured, sort, status, edited_in_admin, meta_title, meta_description, keywords
           FROM articles WHERE product_id = ? AND slug = ?`,
          [productId, a.slug],
        )
        if (!art) {
          await conn.query(
            `INSERT INTO articles (product_id, category_id, slug, title, excerpt, body_html, body_text, status, featured, sort,
               meta_title, meta_description, keywords, published_at)
             VALUES (?,?,?,?,?,?,?,'published',?,?,?,?,?,UTC_TIMESTAMP())`,
            [productId, categoryId, a.slug, a.title, a.excerpt, html, text, a.featured ? 1 : 0, ai, as.title, as.description, as.keywords],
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
          Number(art.featured) === (a.featured ? 1 : 0) && Number(art.sort) === ai && art.status === 'published' &&
          art.meta_title === as.title && art.meta_description === as.description && art.keywords === as.keywords
        if (same) {
          out.unchanged++
          continue
        }
        await conn.query(
          `UPDATE articles SET title=?, excerpt=?, body_html=?, body_text=?, category_id=?, featured=?, sort=?, status='published',
             meta_title=?, meta_description=?, keywords=?,
             published_at=COALESCE(published_at, UTC_TIMESTAMP()), updated_at=UTC_TIMESTAMP(), edited_in_admin=0 WHERE id=?`,
          [a.title, a.excerpt, html, text, categoryId, a.featured ? 1 : 0, ai, as.title, as.description, as.keywords, art.id],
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
