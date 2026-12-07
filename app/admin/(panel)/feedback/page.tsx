import Link from 'next/link'
import { q } from '@/lib/db'
import { formatDate } from '@/lib/site'
import { deleteFeedbackAction, setFeedbackStatusAction } from '@/lib/admin-actions'

export const metadata = { title: 'Feedback' }

type Fb = {
  id: number; helpful: number; reason: string; comment: string; email: string; status: 'new' | 'done'; created_at: string
  article_id: number; title: string; slug: string; product_slug: string; product: string
}
type Score = { id: number; title: string; slug: string; product_slug: string; product: string; yes: number; no: number; comments: number }

type SP = { status?: string; vote?: string; article?: string; sort?: string }

export default async function FeedbackPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams
  const status = sp.status === 'done' || sp.status === 'all' ? sp.status : 'new'
  const where: string[] = []
  const args: (string | number)[] = []
  if (status !== 'all') { where.push('f.status = ?'); args.push(status) }
  if (sp.vote === 'yes' || sp.vote === 'no') { where.push('f.helpful = ?'); args.push(sp.vote === 'yes' ? 1 : 0) }
  if (sp.article && /^\d+$/.test(sp.article)) { where.push('f.article_id = ?'); args.push(Number(sp.article)) }

  const [items, counts, scores] = await Promise.all([
    q<Fb>(
      `SELECT f.*, a.title, a.slug, p.slug AS product_slug, p.name AS product
       FROM feedback f JOIN articles a ON a.id = f.article_id JOIN products p ON p.id = a.product_id
       ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY f.created_at DESC, f.id DESC LIMIT 200`,
      args,
    ),
    q<{ status: string; n: number }>('SELECT status, COUNT(*) AS n FROM feedback GROUP BY status'),
    q<Score>(
      `SELECT a.id, a.title, a.slug, p.slug AS product_slug, p.name AS product, a.helpful_yes AS yes, a.helpful_no AS no,
         (SELECT COUNT(*) FROM feedback f WHERE f.article_id = a.id) AS comments
       FROM articles a JOIN products p ON p.id = a.product_id
       WHERE a.helpful_yes + a.helpful_no > 0
       ORDER BY ${sp.sort === 'best' ? 'a.helpful_yes / (a.helpful_yes + a.helpful_no) DESC' : 'a.helpful_no / (a.helpful_yes + a.helpful_no) DESC'}, a.helpful_yes + a.helpful_no DESC
       LIMIT 25`,
    ),
  ])
  const n = (s: string) => counts.find((c) => c.status === s)?.n ?? 0
  const qs = (patch: Partial<SP>) => {
    const next = { ...sp, ...patch }
    const p = new URLSearchParams(Object.entries(next).filter(([, v]) => v) as [string, string][])
    return `/admin/feedback${p.size ? '?' + p : ''}`
  }
  const back = qs({})
  const filteredArticle = sp.article ? items[0]?.title : null

  return (
    <>
      <div className="admin-head">
        <div>
          <h1>Reader feedback</h1>
          <p className="muted" style={{ margin: 0 }}>Votes and comments from “Was this article helpful?”. Comments are private to your team.</p>
        </div>
      </div>

      <div className="panel">
        <nav className="tabs" aria-label="Filter feedback">
          <Link className={status === 'new' ? 'on' : ''} href={qs({ status: undefined })}>New ({n('new')})</Link>
          <Link className={status === 'done' ? 'on' : ''} href={qs({ status: 'done' })}>Done ({n('done')})</Link>
          <Link className={status === 'all' ? 'on' : ''} href={qs({ status: 'all' })}>All</Link>
          <span style={{ flex: 1 }} />
          <Link className={!sp.vote ? 'on' : ''} href={qs({ vote: undefined })}>Any vote</Link>
          <Link className={sp.vote === 'no' ? 'on' : ''} href={qs({ vote: 'no' })}>Not helpful</Link>
          <Link className={sp.vote === 'yes' ? 'on' : ''} href={qs({ vote: 'yes' })}>Helpful</Link>
        </nav>
        {sp.article && (
          <div className="panel-pad" style={{ paddingBottom: 0 }}>
            <span className="small">Showing one article{filteredArticle ? `: ${filteredArticle}` : ''}. </span>
            <Link className="small" href={qs({ article: undefined })}>Show all articles</Link>
          </div>
        )}
        <table className="table">
          <tbody>
            {items.length === 0 && <tr><td className="muted" style={{ padding: 24 }}>No feedback here yet.</td></tr>}
            {items.map((f) => (
              <tr key={f.id}>
                <td style={{ width: '70%' }}>
                  <div className="fb-meta">
                    <span className={f.helpful ? 'vote-yes' : 'vote-no'}>{f.helpful ? '👍 Helpful' : '👎 Not helpful'}</span>
                    {f.reason && <span className="pill" style={{ margin: 0 }}>{f.reason}</span>}
                    <span>on <Link href={`/admin/articles/${f.article_id}`}>{f.title}</Link></span>
                    <span>· {f.product}</span>
                    <span>· {formatDate(f.created_at)}</span>
                  </div>
                  {f.comment && <p className="fb-comment">{f.comment}</p>}
                  {f.email && (
                    <p className="small" style={{ margin: '6px 0 0' }}>
                      Reply to <a href={`mailto:${f.email}?subject=${encodeURIComponent('Your feedback on “' + f.title + '”')}`}>{f.email}</a>
                    </p>
                  )}
                </td>
                <td>
                  <div className="row-actions">
                    <a className="btn btn-sm" href={`/${f.product_slug}/${f.slug}`} target="_blank" rel="noreferrer">View ↗</a>
                    <form action={setFeedbackStatusAction}>
                      <input type="hidden" name="id" value={f.id} />
                      <input type="hidden" name="back" value={back} />
                      <input type="hidden" name="status" value={f.status === 'new' ? 'done' : 'new'} />
                      <button className="btn btn-sm">{f.status === 'new' ? 'Mark done' : 'Reopen'}</button>
                    </form>
                    <form action={deleteFeedbackAction}>
                      <input type="hidden" name="id" value={f.id} />
                      <input type="hidden" name="back" value={back} />
                      <button className="btn btn-sm btn-danger" aria-label="Delete feedback">Delete</button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="panel" style={{ marginTop: 18 }}>
        <div className="panel-pad" style={{ paddingBottom: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 8 }}>
          <h2>Helpfulness by article</h2>
          <span className="small">
            <Link href={qs({ sort: undefined })} style={{ fontWeight: sp.sort !== 'best' ? 600 : 400 }}>Least helpful first</Link>
            {' · '}
            <Link href={qs({ sort: 'best' })} style={{ fontWeight: sp.sort === 'best' ? 600 : 400 }}>Most helpful first</Link>
          </span>
        </div>
        <table className="table">
          <thead><tr><th>Article</th><th>Helpful</th><th style={{ width: 160 }} /><th>Votes</th><th>Comments</th></tr></thead>
          <tbody>
            {scores.length === 0 && <tr><td colSpan={5} className="muted">No votes yet.</td></tr>}
            {scores.map((s) => {
              const pct = Math.round((s.yes / (s.yes + s.no)) * 100)
              return (
                <tr key={s.id}>
                  <td className="title-cell"><Link href={`/admin/articles/${s.id}`}>{s.title}</Link><span className="sub">{s.product}</span></td>
                  <td><b>{pct}%</b></td>
                  <td><div className="bar" aria-hidden="true"><span style={{ width: `${pct}%` }} /></div></td>
                  <td className="muted">{s.yes} yes · {s.no} no</td>
                  <td>{s.comments ? <Link href={qs({ article: String(s.id), status: 'all' })}>{s.comments}</Link> : <span className="muted">0</span>}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </>
  )
}
