'use server'

import { headers } from 'next/headers'
import { clientIp } from './client-ip'
import { redirect } from 'next/navigation'
import bcrypt from 'bcryptjs'
import { exec, isDuplicate, one, q, transaction } from './db'
import {
  clearFailedLogins, currentTokenHash, endSession, hashPassword, loginAllowed, noteFailedLogin, requireUser, startSession, verifyLogin,
} from './auth'
import { cleanArticleHtml, htmlToText, slugify } from './html'
import { RESERVED_SLUGS } from './site'
import { ICON_NAMES } from '@/components/Icon'
import { syncContent } from './seed'
import { saveSettings } from './settings'

export type FormState = { error?: string; ok?: string } | undefined

const str = (f: FormData, k: string, max = 500) => String(f.get(k) ?? '').trim().slice(0, max)
/** A plugin download: an uploaded zip, or a full https address (for example the WordPress.org page). */
const downloadUrl = (v: string) => (/^\/uploads\/[\w/.-]+\.zip$/.test(v) || /^https:\/\/[^\s"'<>]+$/.test(v) ? v : '')
/** An image address: one of our own uploads, or a full https address. Anything else is dropped. */
const imageUrl = (v: string) => (/^\/uploads\/[\w/.-]+$/.test(v) || /^https:\/\/[^\s"'<>]+$/.test(v) ? v : '')
const int = (f: FormData, k: string) => {
  const n = parseInt(String(f.get(k) ?? ''), 10)
  return Number.isFinite(n) ? n : 0
}

/* ---------- Auth ---------- */

export async function loginAction(_prev: FormState, form: FormData): Promise<FormState> {
  const h = await headers()
  const ip = clientIp(h)
  if (!loginAllowed(ip)) return { error: 'Too many attempts. Please wait 15 minutes and try again.' }
  const user = await verifyLogin(str(form, 'email', 200), String(form.get('password') ?? ''))
  if (!user) {
    noteFailedLogin(ip)
    return { error: 'That email and password don’t match an account.' }
  }
  clearFailedLogins(ip)
  await startSession(user.id)
  const next = str(form, 'next')
  redirect(next.startsWith('/admin') && !next.startsWith('//') ? next : '/admin')
}

export async function logoutAction() {
  await endSession()
  redirect('/admin/login')
}

export async function changePasswordAction(_prev: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser()
  const current = String(form.get('current') ?? '')
  const next = String(form.get('next') ?? '')
  if (next.length < 10) return { error: 'Use at least 10 characters for the new password.' }
  if (next !== String(form.get('confirm') ?? '')) return { error: 'The new passwords don’t match.' }
  const row = await one<{ password_hash: string }>('SELECT password_hash FROM users WHERE id = ?', [user.id])
  if (!row || !(await bcrypt.compare(current, row.password_hash))) return { error: 'Your current password is not correct.' }
  await exec('UPDATE users SET password_hash = ? WHERE id = ?', [await hashPassword(next), user.id])
  // Sign out every other device that was using the old password.
  await exec('DELETE FROM sessions WHERE user_id = ? AND token_hash != ?', [user.id, await currentTokenHash()])
  return { ok: 'Password changed.' }
}

/* ---------- Articles ---------- */

export async function saveArticleAction(_prev: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser()
  const id = int(form, 'id')
  const title = str(form, 'title', 200)
  const productId = int(form, 'product_id')
  const categoryId = int(form, 'category_id') || null
  const excerpt = str(form, 'excerpt', 300)
  const status = form.get('intent') === 'publish' ? 'published' : form.get('intent') === 'unpublish' ? 'draft' : str(form, 'status') === 'published' ? 'published' : 'draft'
  const featured = form.get('featured') ? 1 : 0
  const sort = int(form, 'sort')
  const slug = slugify(str(form, 'slug', 120) || title)
  const html = cleanArticleHtml(String(form.get('body_html') ?? ''))
  const metaTitle = str(form, 'meta_title', 200)
  const metaDescription = str(form, 'meta_description', 300)
  const ogImage = imageUrl(str(form, 'og_image', 300))
  const keywords = str(form, 'keywords', 300)

  if (!title) return { error: 'Give the article a title.' }
  if (!slug) return { error: 'The URL slug can only contain letters, numbers and dashes.' }
  const product = await one('SELECT id FROM products WHERE id = ?', [productId])
  if (!product) return { error: 'Choose a product.' }
  if (categoryId) {
    const ok = await one('SELECT 1 AS ok FROM categories WHERE id = ? AND product_id = ?', [categoryId, productId])
    if (!ok) return { error: 'That category belongs to a different product.' }
  }
  if (status === 'published' && !htmlToText(html)) return { error: 'Add some content before publishing.' }

  const text = htmlToText(html)
  let articleId = id
  try {
    if (id) {
      const existing = await one('SELECT id FROM articles WHERE id = ?', [id])
      if (!existing) return { error: 'This article no longer exists.' }
      await exec(
        // edited_in_admin is set first, while title, excerpt and text still hold their old values. An article whose text
        // was changed here is then left alone by "Update built-in articles".
        `UPDATE articles SET edited_in_admin = (edited_in_admin OR title <> ? OR excerpt <> ? OR body_text <> ? OR meta_title <> ? OR meta_description <> ? OR keywords <> ?),
         title=?, slug=?, product_id=?, category_id=?, excerpt=?, body_html=?, body_text=?, status=?, featured=?, sort=?,
         meta_title=?, meta_description=?, og_image=?, keywords=?,
         updated_at=UTC_TIMESTAMP(), published_at=COALESCE(published_at, CASE WHEN ?='published' THEN UTC_TIMESTAMP() END) WHERE id=?`,
        [title, excerpt, text, metaTitle, metaDescription, keywords, title, slug, productId, categoryId, excerpt, html, text, status, featured, sort, metaTitle, metaDescription, ogImage, keywords, status, id],
      )
    } else {
      articleId = (
        await exec(
          `INSERT INTO articles (title, slug, product_id, category_id, excerpt, body_html, body_text, status, featured, sort, author_id,
             meta_title, meta_description, og_image, keywords, edited_in_admin, published_at)
           VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,1, CASE WHEN ?='published' THEN UTC_TIMESTAMP() END)`,
          [title, slug, productId, categoryId, excerpt, html, text, status, featured, sort, user.id, metaTitle, metaDescription, ogImage, keywords, status],
        )
      ).insertId
    }
  } catch (e) {
    if (isDuplicate(e)) return { error: `Another article in this product already uses the URL “${slug}”. Change the slug.` }
    throw e
  }
  redirect(`/admin/articles/${articleId}?saved=${status}`)
}

export async function deleteArticleAction(form: FormData) {
  await requireUser()
  await exec('DELETE FROM articles WHERE id = ?', [int(form, 'id')])
  redirect('/admin/articles?msg=deleted')
}

/* ---------- Products ---------- */

function productFields(form: FormData) {
  const name = str(form, 'name', 80)
  const status = ['live', 'coming_soon', 'hidden'].includes(str(form, 'status')) ? str(form, 'status') : 'live'
  const accent = /^#[0-9a-fA-F]{6}$/.test(str(form, 'accent')) ? str(form, 'accent') : '#0a9b83'
  const website = str(form, 'website_url', 300)
  return {
    name,
    slug: slugify(str(form, 'slug', 80) || name),
    tagline: str(form, 'tagline', 160),
    description: str(form, 'description', 400),
    platform: str(form, 'platform', 60),
    accent,
    status,
    website_url: /^https?:\/\//.test(website) ? website : '',
    og_image: imageUrl(str(form, 'og_image', 300)),
    meta_title: str(form, 'meta_title', 200),
    meta_description: str(form, 'meta_description', 300),
    keywords: str(form, 'keywords', 300),
    download_url: downloadUrl(str(form, 'download_url', 300)),
    download_label: str(form, 'download_label', 80),
    sort: int(form, 'sort'),
  }
}

export async function saveProductAction(_prev: FormState, form: FormData): Promise<FormState> {
  await requireUser('admin')
  const id = int(form, 'id')
  const p = productFields(form)
  if (!p.name) return { error: 'Give the product a name.' }
  if (!p.slug || RESERVED_SLUGS.includes(p.slug)) return { error: `The URL “${p.slug}” can’t be used. Choose another.` }
  let productId = id
  try {
    if (id) {
      await exec(
        `UPDATE products SET edited_in_admin = (edited_in_admin OR name <> ? OR tagline <> ? OR description <> ? OR status <> ? OR meta_title <> ? OR meta_description <> ? OR keywords <> ?),
         name=?, slug=?, tagline=?, description=?, platform=?, accent=?, status=?, website_url=?, og_image=?, meta_title=?, meta_description=?, keywords=?, download_url=?, download_label=?, sort=? WHERE id=?`,
        [p.name, p.tagline, p.description, p.status, p.meta_title, p.meta_description, p.keywords, p.name, p.slug, p.tagline, p.description, p.platform, p.accent, p.status, p.website_url, p.og_image, p.meta_title, p.meta_description, p.keywords, p.download_url, p.download_label, p.sort, id],
      )
    } else {
      productId = (
        await exec(
          'INSERT INTO products (name, slug, tagline, description, platform, accent, status, website_url, og_image, meta_title, meta_description, keywords, download_url, download_label, sort, edited_in_admin) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,1)',
          [p.name, p.slug, p.tagline, p.description, p.platform, p.accent, p.status, p.website_url, p.og_image, p.meta_title, p.meta_description, p.keywords, p.download_url, p.download_label, p.sort],
        )
      ).insertId
    }
  } catch (e) {
    if (isDuplicate(e)) return { error: `Another product already uses the URL “${p.slug}”.` }
    throw e
  }
  redirect(`/admin/products/${productId}?saved=1`)
}

export async function deleteProductAction(form: FormData) {
  await requireUser('admin')
  const id = int(form, 'id')
  const row = await one<{ n: number }>('SELECT COUNT(*) AS n FROM articles WHERE product_id = ?', [id])
  if (row && row.n > 0) redirect(`/admin/products/${id}?error=has-articles`)
  await exec('DELETE FROM products WHERE id = ?', [id])
  redirect('/admin/products?msg=deleted')
}

/* ---------- Categories ---------- */

export async function saveCategoryAction(form: FormData) {
  await requireUser()
  const id = int(form, 'id')
  const productId = int(form, 'product_id')
  const name = str(form, 'name', 80)
  const slug = slugify(str(form, 'slug', 80) || name)
  const icon = ICON_NAMES.includes(str(form, 'icon')) ? str(form, 'icon') : 'book'
  const description = str(form, 'description', 200)
  const sort = int(form, 'sort')
  const seo = [str(form, 'meta_title', 200), str(form, 'meta_description', 300), str(form, 'keywords', 300)]
  const hasSeo = form.has('meta_title')
  if (!name || !slug) redirect(`/admin/products/${productId}?error=category-name`)
  try {
    if (id) {
      await exec(
        `UPDATE categories SET edited_in_admin = (edited_in_admin OR name <> ? OR description <> ?${hasSeo ? ' OR meta_title <> ? OR meta_description <> ? OR keywords <> ?' : ''}),
         name=?, slug=?, icon=?, description=?, sort=?${hasSeo ? ', meta_title=?, meta_description=?, keywords=?' : ''} WHERE id=? AND product_id=?`,
        hasSeo
          ? [name, description, ...seo, name, slug, icon, description, sort, ...seo, id, productId]
          : [name, description, name, slug, icon, description, sort, id, productId],
      )
    } else {
      const max = await one<{ n: number }>('SELECT COALESCE(MAX(sort), -1) + 1 AS n FROM categories WHERE product_id = ?', [productId])
      await exec('INSERT INTO categories (product_id, name, slug, icon, description, sort, edited_in_admin) VALUES (?,?,?,?,?,?,1)', [productId, name, slug, icon, description, sort || max?.n || 0])
    }
  } catch (e) {
    if (isDuplicate(e)) redirect(`/admin/products/${productId}?error=category-slug`)
    throw e
  }
  redirect(`/admin/products/${productId}?saved=category#categories`)
}

export async function moveCategoryAction(form: FormData) {
  await requireUser()
  const id = int(form, 'id')
  const productId = int(form, 'product_id')
  const dir = form.get('dir') === 'up' ? -1 : 1
  const cats = await q<{ id: number }>('SELECT id FROM categories WHERE product_id = ? ORDER BY sort, name', [productId])
  const i = cats.findIndex((c) => c.id === id)
  const j = i + dir
  if (i >= 0 && j >= 0 && j < cats.length) {
    ;[cats[i], cats[j]] = [cats[j], cats[i]]
    await transaction(async (conn) => {
      for (const [k, c] of cats.entries()) await conn.query('UPDATE categories SET sort = ? WHERE id = ?', [k, c.id])
    })
  }
  redirect(`/admin/products/${productId}#categories`)
}

export async function deleteCategoryAction(form: FormData) {
  await requireUser()
  const productId = int(form, 'product_id')
  await exec('DELETE FROM categories WHERE id = ? AND product_id = ?', [int(form, 'id'), productId])
  redirect(`/admin/products/${productId}?saved=category-deleted#categories`)
}

/* ---------- Users ---------- */

export async function createUserAction(_prev: FormState, form: FormData): Promise<FormState> {
  await requireUser('admin')
  const email = str(form, 'email', 200).toLowerCase()
  const name = str(form, 'name', 80)
  const role = str(form, 'role') === 'admin' ? 'admin' : 'editor'
  const password = String(form.get('password') ?? '')
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { error: 'Enter a valid email address.' }
  if (!name) return { error: 'Enter a name.' }
  if (password.length < 10) return { error: 'Use at least 10 characters for the password.' }
  try {
    await exec('INSERT INTO users (email, name, role, password_hash) VALUES (?,?,?,?)', [email, name, role, await hashPassword(password)])
  } catch (e) {
    if (isDuplicate(e)) return { error: 'A user with that email already exists.' }
    throw e
  }
  return { ok: `${name} can now log in.` }
}

export async function deleteUserAction(form: FormData) {
  const me = await requireUser('admin')
  const id = int(form, 'id')
  if (id === me.id) redirect('/admin/users?error=self')
  await exec('DELETE FROM users WHERE id = ?', [id])
  redirect('/admin/users?msg=deleted')
}

/* ---------- Reader feedback ---------- */

function backToFeedback(form: FormData): string {
  const back = str(form, 'back', 300)
  return back.startsWith('/admin/feedback') ? back : '/admin/feedback'
}

export async function setFeedbackStatusAction(form: FormData) {
  await requireUser()
  const status = str(form, 'status') === 'done' ? 'done' : 'new'
  await exec('UPDATE feedback SET status = ? WHERE id = ?', [status, int(form, 'id')])
  redirect(backToFeedback(form))
}

export async function deleteFeedbackAction(form: FormData) {
  await requireUser()
  await exec('DELETE FROM feedback WHERE id = ?', [int(form, 'id')])
  redirect(backToFeedback(form))
}

export async function resetArticleVotesAction(form: FormData) {
  await requireUser()
  const id = int(form, 'id')
  await exec('UPDATE articles SET helpful_yes = 0, helpful_no = 0 WHERE id = ?', [id])
  redirect(`/admin/articles/${id}?saved=votes-reset`)
}

/* ---------- Built-in articles ---------- */

export async function syncBuiltInAction(form: FormData) {
  await requireUser('admin')
  const force = form.get('force') === 'on'
  const r = await transaction((conn) => syncContent(conn, { force }))
  const qs = new URLSearchParams({
    done: '1',
    added: String(r.added),
    updated: String(r.updated),
    unchanged: String(r.unchanged),
    skipped: String(r.skipped.length),
    retired: String(r.retired),
  })
  redirect(`/admin/built-in?${qs}`)
}

/* ---------- SEO and scripts ---------- */

export async function saveSettingsAction(form: FormData) {
  await requireUser('admin')
  const text = (k: string, max = 20000) => String(form.get(k) ?? '').replace(/\r\n/g, '\n').trim().slice(0, max)
  await saveSettings({
    home_title: text('home_title', 200),
    home_description: text('home_description', 300),
    home_keywords: text('home_keywords', 300),
    default_og_image: imageUrl(text('default_og_image', 300)),
    head_html: text('head_html'),
    body_html: text('body_html'),
    robots_txt: text('robots_txt'),
    ai_bots: form.get('ai_bots') === 'block' ? 'block' : 'allow',
    llms_txt: text('llms_txt', 200000),
    listen_enabled: form.get('listen_enabled') ? '1' : '0',
    voice_search_enabled: form.get('voice_search_enabled') ? '1' : '0',
    policy_enabled: form.get('policy_enabled') ? '1' : '0',
    policy_title: text('policy_title', 120),
    policy_text: text('policy_text', 1000),
    policy_links: text('policy_links', 2000),
    policy_button: text('policy_button', 60) || 'Accept and continue',
    policy_version: text('policy_version', 20) || '1',
  })
  redirect('/admin/settings?saved=1')
}

/* ---------- Product images ---------- */

export async function addProductImagesAction(productId: number, urls: string[]) {
  await requireUser('admin')
  const max = await one<{ n: number }>('SELECT COALESCE(MAX(sort), -1) + 1 AS n FROM product_images WHERE product_id = ?', [productId])
  let sort = max?.n ?? 0
  for (const url of urls.slice(0, 20)) {
    if (!imageUrl(url)) continue
    await exec('INSERT INTO product_images (product_id, url, sort) VALUES (?,?,?)', [productId, url, sort++])
  }
}

export async function saveProductImageAction(form: FormData) {
  await requireUser('admin')
  const id = int(form, 'id')
  const productId = int(form, 'product_id')
  const intent = String(form.get('intent') || 'save')
  if (intent === 'delete') {
    await exec('DELETE FROM product_images WHERE id = ? AND product_id = ?', [id, productId])
  } else if (intent === 'up' || intent === 'down') {
    await transaction(async (conn) => {
      const [rows] = await conn.query('SELECT id FROM product_images WHERE product_id = ? ORDER BY sort, id', [productId])
      const list = rows as { id: number }[]
      const i = list.findIndex((r) => r.id === id)
      const j = intent === 'up' ? i - 1 : i + 1
      if (i < 0 || j < 0 || j >= list.length) return
      ;[list[i], list[j]] = [list[j], list[i]]
      for (const [k, r] of list.entries()) await conn.query('UPDATE product_images SET sort = ? WHERE id = ?', [k, r.id])
    })
  } else {
    await exec('UPDATE product_images SET alt = ?, caption = ? WHERE id = ? AND product_id = ?', [str(form, 'alt', 200), str(form, 'caption', 200), id, productId])
  }
  redirect(`/admin/products/${productId}?saved=images#images`)
}
