import 'server-only'
import { exec, one, q } from './db'
import { withPrices } from './prices'

export type Product = {
  id: number
  slug: string
  name: string
  tagline: string
  description: string
  platform: string
  accent: string
  status: 'live' | 'coming_soon' | 'hidden'
  website_url: string
  sort: number
  meta_title: string
  meta_description: string
  keywords: string
  og_image: string
  download_url: string
  download_label: string
  article_count?: number
}

export type Category = {
  id: number
  product_id: number
  slug: string
  name: string
  description: string
  icon: string
  sort: number
  meta_title: string
  meta_description: string
  keywords: string
  article_count?: number
}

export type Article = {
  id: number
  product_id: number
  category_id: number | null
  slug: string
  title: string
  excerpt: string
  body_html: string
  body_text: string
  status: 'draft' | 'published'
  featured: number
  sort: number
  views: number
  helpful_yes: number
  helpful_no: number
  created_at: string
  updated_at: string
  published_at: string | null
  meta_title: string
  meta_description: string
  keywords: string
  og_image: string
}

export type ArticleLink = Pick<Article, 'id' | 'slug' | 'title' | 'excerpt' | 'updated_at'> & {
  product_slug: string
  product_name: string
  category_name?: string | null
}

const LINK_COLS = `a.id, a.slug, a.title, a.excerpt, a.updated_at, p.slug AS product_slug, p.name AS product_name, c.name AS category_name`
const LINK_FROM = `FROM articles a JOIN products p ON p.id = a.product_id LEFT JOIN categories c ON c.id = a.category_id`

export function listProducts(includeHidden = false): Promise<Product[]> {
  return q<Product>(
    `SELECT p.*, (SELECT COUNT(*) FROM articles a WHERE a.product_id = p.id AND a.status = 'published') AS article_count
     FROM products p ${includeHidden ? '' : "WHERE p.status != 'hidden'"} ORDER BY p.sort, p.name`,
  )
}

export function getProduct(slug: string): Promise<Product | undefined> {
  return one<Product>(`SELECT * FROM products WHERE slug = ? AND status != 'hidden'`, [slug])
}

export function listCategories(productId: number): Promise<Category[]> {
  return q<Category>(
    `SELECT c.*, (SELECT COUNT(*) FROM articles a WHERE a.category_id = c.id AND a.status = 'published') AS article_count
     FROM categories c WHERE c.product_id = ? ORDER BY c.sort, c.name`,
    [productId],
  )
}

export function getCategory(productId: number, slug: string): Promise<Category | undefined> {
  return one<Category>('SELECT * FROM categories WHERE product_id = ? AND slug = ?', [productId, slug])
}

export function articlesInCategory(categoryId: number, limit = 500): Promise<ArticleLink[]> {
  return q<ArticleLink>(
    `SELECT ${LINK_COLS} ${LINK_FROM} WHERE a.category_id = ? AND a.status = 'published' ORDER BY a.sort, a.title LIMIT ?`,
    [categoryId, limit],
  ).then((rows) => withPrices(rows))
}

export function getArticle(productId: number, slug: string): Promise<Article | undefined> {
  return one<Article>(`SELECT * FROM articles WHERE product_id = ? AND slug = ? AND status = 'published'`, [productId, slug]).then((a) => withPrices(a))
}

export function featuredArticles(productId?: number, limit = 6): Promise<ArticleLink[]> {
  const where = productId ? 'AND a.product_id = ?' : ''
  const args = productId ? [productId, limit] : [limit]
  return q<ArticleLink>(
    `SELECT ${LINK_COLS} ${LINK_FROM} WHERE a.status = 'published' AND p.status != 'hidden' ${where}
     ORDER BY a.featured DESC, a.views DESC, p.sort, c.sort, a.sort LIMIT ?`,
    args,
  ).then((rows) => withPrices(rows))
}

export function relatedArticles(article: Article, limit = 4): Promise<ArticleLink[]> {
  return q<ArticleLink>(
    `SELECT ${LINK_COLS} ${LINK_FROM} WHERE a.status = 'published' AND a.id != ? AND a.product_id = ?
     ORDER BY (a.category_id <=> ?) DESC, a.featured DESC, a.views DESC, a.sort LIMIT ?`,
    [article.id, article.product_id, article.category_id, limit],
  ).then((rows) => withPrices(rows))
}

export async function recordView(id: number) {
  await exec(`UPDATE articles SET views = views + 1 WHERE id = ? AND status = 'published'`, [id])
}

export async function recordFeedback(id: number, helpful: boolean) {
  await exec(
    `UPDATE articles SET ${helpful ? 'helpful_yes = helpful_yes + 1' : 'helpful_no = helpful_no + 1'} WHERE id = ? AND status = 'published'`,
    [id],
  )
}

export type SearchHit = ArticleLink & { snippet: string; product_accent: string }

const STOPWORDS = new Set(
  'a about an are as at be by com de en for from how i in is it la of on or that the this to was what when where who will with und www can do does my your you we our'.split(' '),
)

function terms(input: string): string[] {
  return input
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 10)
}

/**
 * Full-text search over published articles. Title matches rank highest. Falls back to a
 * plain substring match for very short words that MySQL's full-text index ignores.
 */
export async function search(input: string, opts: { productId?: number; limit?: number } = {}): Promise<SearchHit[]> {
  const all = terms(input)
  if (!all.length) return []
  // Words MySQL's full-text index skips (short words and its default stopwords) would make a
  // required match fail, so search on the meaningful words only.
  const meaningful = all.filter((w) => w.length >= 3 && !STOPWORDS.has(w))
  const words = meaningful.length ? meaningful : all
  const limit = opts.limit ?? 30
  const boolean = words.map((w) => `+${w}*`).join(' ')
  const productFilter = opts.productId ? 'AND a.product_id = ?' : ''
  const ftArgs: (string | number)[] = [boolean, boolean, boolean]
  if (opts.productId) ftArgs.push(opts.productId)
  ftArgs.push(limit)
  let rows: (SearchHit & { body_text: string })[] = []
  if (meaningful.length) rows = await q<SearchHit & { body_text: string }>(
    `SELECT ${LINK_COLS}, p.accent AS product_accent, a.body_text,
           MATCH(a.title) AGAINST (? IN BOOLEAN MODE) * 5 + MATCH(a.title, a.excerpt, a.body_text) AGAINST (? IN BOOLEAN MODE) + a.featured * 0.5 AS score
         ${LINK_FROM}
         WHERE MATCH(a.title, a.excerpt, a.body_text) AGAINST (? IN BOOLEAN MODE)
           AND a.status = 'published' AND p.status != 'hidden' ${productFilter}
         ORDER BY score DESC LIMIT ?`,
    ftArgs,
  ).catch((e) => {
    console.error('Full-text search failed, using simple search instead:', e)
    return []
  })

  if (rows.length === 0) {
    const likeArgs: (string | number)[] = []
    const conds = words.map((w) => {
      const pat = `%${w.replace(/[%_\\]/g, '\\$&')}%`
      likeArgs.push(pat, pat, pat)
      return '(a.title LIKE ? OR a.excerpt LIKE ? OR a.body_text LIKE ?)'
    })
    if (opts.productId) likeArgs.push(opts.productId)
    likeArgs.push(limit)
    rows = await q<SearchHit & { body_text: string }>(
      `SELECT ${LINK_COLS}, p.accent AS product_accent, a.body_text ${LINK_FROM}
       WHERE ${conds.join(' AND ')} AND a.status = 'published' AND p.status != 'hidden' ${productFilter}
       ORDER BY a.featured DESC, a.views DESC LIMIT ?`,
      likeArgs,
    )
  }

  return (await withPrices(rows)).map(({ body_text, ...r }) => ({ ...r, snippet: makeSnippet(body_text || r.excerpt, words) }) as SearchHit)
}

/** A short excerpt around the first match, HTML-escaped, with the matching words in <mark>. */
function makeSnippet(text: string, words: string[]): string {
  const lower = text.toLowerCase()
  let at = -1
  for (const w of words) {
    const i = lower.indexOf(w)
    if (i >= 0 && (at < 0 || i < at)) at = i
  }
  const start = Math.max(0, at < 0 ? 0 : at - 60)
  let s = text.slice(start, start + 180)
  if (start > 0) s = '…' + s.replace(/^\S*\s/, '')
  if (start + 180 < text.length) s = s.replace(/\s\S*$/, '') + '…'
  const escaped = escapeHtml(s)
  const re = new RegExp(`(${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi')
  return escaped.replace(re, '<mark>$1</mark>')
}

export async function logSearch(query: string, results: number) {
  const s = query.trim().slice(0, 200)
  if (s.length < 2) return
  await exec('INSERT INTO searches (query, results) VALUES (?, ?)', [s, results])
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

export type ProductImage = { id: number; url: string; alt: string; caption: string }

export function productImages(productId: number): Promise<ProductImage[]> {
  return q<ProductImage>('SELECT id, url, alt, caption FROM product_images WHERE product_id = ? ORDER BY sort, id LIMIT 20', [productId])
}
