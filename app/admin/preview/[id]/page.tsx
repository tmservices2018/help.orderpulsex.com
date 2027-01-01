import { notFound } from 'next/navigation'
import { requireUser } from '@/lib/auth'
import { one } from '@/lib/db'
import { withHeadingIds } from '@/lib/html'
import { withNofollow } from '@/lib/links'
import { SiteHeader } from '@/components/SiteHeader'
import { Toc } from '@/components/Toc'
import { listProducts } from '@/lib/content'
import { withPrices } from '@/lib/prices'

export const metadata = { title: 'Preview' }

export default async function Preview({ params }: { params: Promise<{ id: string }> }) {
  await requireUser()
  const id = Number((await params).id)
  if (!Number.isInteger(id)) notFound()
  const a = await withPrices(await one<{ title: string; excerpt: string; body_html: string; status: string }>(
    'SELECT title, excerpt, body_html, status FROM articles WHERE id = ?',
    [id],
  ))
  if (!a) notFound()
  const { html, toc } = withHeadingIds(withNofollow(a.body_html))
  return (
    <div style={{ background: 'var(--paper)', minHeight: '100vh' }}>
      <div className="alert alert-error" style={{ borderRadius: 0, margin: 0, textAlign: 'center' }}>
        Preview{a.status === 'draft' ? ' of a draft. Readers can’t see this yet.' : '.'}
      </div>
      <SiteHeader products={await listProducts()} />
      <div className="wrap doc-layout with-toc">
        <div />
        <article className="doc-main">
          <h1 className="article-title">{a.title}</h1>
          {a.excerpt && <p className="article-lead">{a.excerpt}</p>}
          <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
        </article>
        <aside className="doc-toc"><Toc items={toc} /></aside>
      </div>
    </div>
  )
}
