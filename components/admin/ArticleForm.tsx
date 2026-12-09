'use client'

import { startTransition, useActionState, useEffect, useMemo, useState } from 'react'
import { submitKeepingValues } from './useKeepValues'
import Link from 'next/link'
import { RichEditor } from './RichEditor'
import { SeoFields } from './SeoFields'
import { saveArticleAction, deleteArticleAction, resetArticleVotesAction } from '@/lib/admin-actions'
import { slugify } from '@/lib/slug'

type Opt = { id: number; name: string; slug?: string }
type Cat = { id: number; name: string; product_id: number }
export type ArticleInput = {
  id?: number
  title: string
  slug: string
  product_id: number
  category_id: number | null
  excerpt: string
  body_html: string
  status: 'draft' | 'published'
  featured: number
  sort: number
  updated_at?: string
  views?: number
  helpful_yes?: number
  helpful_no?: number
  meta_title?: string
  meta_description?: string
  keywords?: string
  og_image?: string
}

export type FeedbackSummary = { views: number; yes: number; no: number; comments: number; open: number }

export function ArticleForm({ article, products, categories, savedMsg, feedback }: { article: ArticleInput; products: Opt[]; categories: Cat[]; savedMsg?: string; feedback?: FeedbackSummary }) {
  const [state, action, pending] = useActionState(saveArticleAction, undefined)
  const [title, setTitle] = useState(article.title)
  const [slug, setSlug] = useState(article.slug)
  const [slugTouched, setSlugTouched] = useState(Boolean(article.id))
  const [productId, setProductId] = useState(article.product_id)
  const [html, setHtml] = useState(article.body_html)
  const [dirty, setDirty] = useState(false)
  const productCats = useMemo(() => categories.filter((c) => c.product_id === productId), [categories, productId])
  const product = products.find((p) => p.id === productId)

  useEffect(() => {
    if (!dirty) return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  const published = article.status === 'published'

  return (
    <form
      onChange={() => setDirty(true)}
      onSubmit={(e) => {
        setDirty(false)
        submitKeepingValues(action)(e)
      }}
    >
      <input type="hidden" name="id" value={article.id ?? ''} />
      <input type="hidden" name="body_html" value={html} />
      <input type="hidden" name="status" value={article.status} />

      <div className="admin-head">
        <div>
          <Link href="/admin/articles" className="small">← All articles</Link>
        </div>
        <div className="actions">
          {article.id && <a className="btn" href={`/admin/preview/${article.id}`} target="_blank" rel="noreferrer">Preview</a>}
          {published && product?.slug && <a className="btn" href={`/${product.slug}/${article.slug}`} target="_blank" rel="noreferrer">View live ↗</a>}
          <button className="btn" name="intent" value="save" disabled={pending}>{published ? 'Save changes' : 'Save draft'}</button>
          {!published && <button className="btn btn-primary" name="intent" value="publish" disabled={pending}>Publish</button>}
          {published && <button className="btn btn-primary" name="intent" value="save" disabled={pending}>{pending ? 'Saving…' : 'Update'}</button>}
        </div>
      </div>

      {state?.error && <div className="alert alert-error" role="alert">{state.error}</div>}
      {!state?.error && savedMsg && <div className="alert alert-ok">{savedMsg}</div>}

      <div className="editor-layout">
        <div>
          <input
            className="input title-input"
            name="title"
            placeholder="Article title"
            aria-label="Title"
            value={title}
            required
            onChange={(e) => {
              setTitle(e.target.value)
              if (!slugTouched) setSlug(slugify(e.target.value))
            }}
          />
          <div className="field" style={{ marginTop: 8 }}>
            <textarea className="textarea" name="excerpt" defaultValue={article.excerpt} maxLength={300} rows={2} placeholder="One-sentence summary shown under the title and in search results" aria-label="Summary" />
          </div>
          <RichEditor
            initial={article.body_html}
            onChange={(v) => {
              setHtml(v)
              setDirty(true)
            }}
          />
          <section className="panel panel-pad seo-panel">
            <h2 className="h-sm">Search and sharing</h2>
            <SeoFields
              values={article}
              fallbackTitle={`${title || 'Article title'} · ${product?.name ?? ''} | OrderPulseX Help Centre`}
              fallbackDescription={article.excerpt || 'The summary is used when this is empty.'}
              path={`/${product?.slug ?? ''}/${slugify(slug) || ''}`}
              autoImage={article.id ? `/og?a=${article.id}` : ''}
            />
          </section>
        </div>

        <aside className="editor-side">
          <div className="panel panel-pad">
            <p className="label" style={{ margin: '0 0 8px' }}>Status</p>
            <span className={`status status-${article.status}`}>{published ? 'Published' : 'Draft'}</span>
            {published && (
              <button className="btn btn-sm" name="intent" value="unpublish" style={{ marginLeft: 8 }} disabled={pending}>Unpublish</button>
            )}
          </div>
          <div className="panel panel-pad">
            <div className="field">
              <label htmlFor="product_id">Product</label>
              <select className="select" id="product_id" name="product_id" value={productId} onChange={(e) => setProductId(Number(e.target.value))}>
                {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="category_id">Category</label>
              <select className="select" id="category_id" name="category_id" defaultValue={article.category_id ?? ''} key={productId}>
                <option value="">Uncategorised</option>
                {productCats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <span className="hint"><Link href={`/admin/products/${productId}#categories`}>Manage categories</Link></span>
            </div>
            <div className="field">
              <label htmlFor="slug">URL</label>
              <input
                className="input"
                id="slug"
                name="slug"
                value={slug}
                onChange={(e) => {
                  setSlug(e.target.value)
                  setSlugTouched(true)
                }}
              />
              <span className="hint">help.orderpulsex.com/{product?.slug}/{slugify(slug) || '…'}</span>
            </div>
            <div className="field">
              <label htmlFor="sort">Order in category</label>
              <input className="input" id="sort" name="sort" type="number" defaultValue={article.sort} />
              <span className="hint">Lower numbers appear first.</span>
            </div>
            <label className="check"><input type="checkbox" name="featured" defaultChecked={Boolean(article.featured)} /> Feature on the home and product pages</label>
          </div>
          {article.id && feedback && (
            <div className="panel panel-pad">
              <p className="label" style={{ margin: '0 0 8px' }}>Reader feedback</p>
              {feedback.yes + feedback.no === 0 ? (
                <p className="muted small" style={{ margin: 0 }}>No votes yet · {feedback.views} views</p>
              ) : (
                <>
                  <p style={{ margin: '0 0 6px' }}>
                    <b>{Math.round((feedback.yes / (feedback.yes + feedback.no)) * 100)}% found it helpful</b>
                  </p>
                  <div className="bar" aria-hidden="true"><span style={{ width: `${(feedback.yes / (feedback.yes + feedback.no)) * 100}%` }} /></div>
                  <p className="muted small" style={{ margin: '6px 0 0' }}>{feedback.yes} yes · {feedback.no} no · {feedback.views} views</p>
                </>
              )}
              {feedback.comments > 0 && (
                <p className="small" style={{ margin: '10px 0 0' }}>
                  <Link href={`/admin/feedback?article=${article.id}&status=all`}>
                    {feedback.comments} comment{feedback.comments === 1 ? '' : 's'}{feedback.open ? ` (${feedback.open} new)` : ''}
                  </Link>
                </p>
              )}
              {feedback.yes + feedback.no > 0 && (
                <button
                  type="button"
                  className="btn btn-sm"
                  style={{ marginTop: 10 }}
                  onClick={() => {
                    if (!confirm('Reset this article’s helpful votes to zero? Useful after a big rewrite. Comments are kept.')) return
                    setDirty(false)
                    const fd = new FormData()
                    fd.set('id', String(article.id))
                    startTransition(() => resetArticleVotesAction(fd))
                  }}
                >
                  Reset votes
                </button>
              )}
            </div>
          )}
          {article.id && (
            <div className="panel panel-pad">
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => {
                  if (!confirm('Delete this article permanently? This cannot be undone.')) return
                  setDirty(false)
                  const fd = new FormData()
                  fd.set('id', String(article.id))
                  startTransition(() => deleteArticleAction(fd))
                }}
              >
                Delete article
              </button>
            </div>
          )}
        </aside>
      </div>
    </form>
  )
}
