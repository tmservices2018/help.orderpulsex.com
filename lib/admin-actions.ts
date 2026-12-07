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

export type FormState = { error?: string; ok?: string } | undefined

const str = (f: FormData, k: string, max = 500) => String(f.get(k) ?? '').trim().slice(0, max)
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
        `UPDATE articles SET title=?, slug=?, product_id=?, category_id=?, excerpt=?, body_html=?, body_text=?, status=?, featured=?, sort=?,
         updated_at=UTC_TIMESTAMP(), published_at=COALESCE(published_at, CASE WHEN ?='published' THEN UTC_TIMESTAMP() END) WHERE id=?`,
        [title, slug, productId, categoryId, excerpt, html, text, status, featured, sort, status, id],
      )
    } else {
      articleId = (
        await exec(
          `INSERT INTO articles (title, slug, product_id, category_id, excerpt, body_html, body_text, status, featured, sort, author_id, published_at)
           VALUES (?,?,?,?,?,?,?,?,?,?,?, CASE WHEN ?='published' THEN UTC_TIMESTAMP() END)`,
          [title, slug, productId, categoryId, excerpt, html, text, status, featured, sort, user.id, status],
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
        'UPDATE products SET name=?, slug=?, tagline=?, description=?, platform=?, accent=?, status=?, website_url=?, sort=? WHERE id=?',
        [p.name, p.slug, p.tagline, p.description, p.platform, p.accent, p.status, p.website_url, p.sort, id],
      )
    } else {
      productId = (
        await exec(
          'INSERT INTO products (name, slug, tagline, description, platform, accent, status, website_url, sort) VALUES (?,?,?,?,?,?,?,?,?)',
          [p.name, p.slug, p.tagline, p.description, p.platform, p.accent, p.status, p.website_url, p.sort],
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
  if (!name || !slug) redirect(`/admin/products/${productId}?error=category-name`)
  try {
    if (id) {
      await exec('UPDATE categories SET name=?, slug=?, icon=?, description=?, sort=? WHERE id=? AND product_id=?', [name, slug, icon, description, sort, id, productId])
    } else {
      const max = await one<{ n: number }>('SELECT COALESCE(MAX(sort), -1) + 1 AS n FROM categories WHERE product_id = ?', [productId])
      await exec('INSERT INTO categories (product_id, name, slug, icon, description, sort) VALUES (?,?,?,?,?,?)', [productId, name, slug, icon, description, sort || max?.n || 0])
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
