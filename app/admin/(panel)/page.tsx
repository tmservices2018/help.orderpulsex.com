import Link from 'next/link'
import { one, q } from '@/lib/db'
import { formatDate } from '@/lib/site'

export const metadata = { title: 'Dashboard' }

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams
  const stats = (await one<{ published: number; drafts: number; views: number; yes: number; no: number }>(
    `SELECT COALESCE(SUM(status='published'),0) AS published, COALESCE(SUM(status='draft'),0) AS drafts, COALESCE(SUM(views),0) AS views,
     COALESCE(SUM(helpful_yes),0) AS yes, COALESCE(SUM(helpful_no),0) AS no FROM articles`,
  ))!
  const helpfulPct = stats.yes + stats.no ? Math.round((stats.yes / (stats.yes + stats.no)) * 100) : null
  const [recent, missing, top, unhelpful] = await Promise.all([
    q<{ id: number; title: string; status: string; updated_at: string; product: string }>(
      `SELECT a.id, a.title, a.status, a.updated_at, p.name AS product FROM articles a JOIN products p ON p.id = a.product_id ORDER BY a.updated_at DESC, a.id DESC LIMIT 8`,
    ),
    q<{ query: string; n: number }>(
      `SELECT MIN(query) AS query, COUNT(*) AS n FROM searches WHERE results = 0 AND created_at > UTC_TIMESTAMP() - INTERVAL 30 DAY GROUP BY LOWER(query) ORDER BY n DESC LIMIT 10`,
    ),
    q<{ query: string; n: number }>(
      `SELECT MIN(query) AS query, COUNT(*) AS n FROM searches WHERE created_at > UTC_TIMESTAMP() - INTERVAL 30 DAY GROUP BY LOWER(query) ORDER BY n DESC LIMIT 10`,
    ),
    q<{ id: number; title: string; helpful_yes: number; helpful_no: number }>(
      `SELECT id, title, helpful_yes, helpful_no FROM articles WHERE helpful_no > 0 ORDER BY helpful_no / (helpful_yes + helpful_no) DESC, helpful_no DESC LIMIT 6`,
    ),
  ])

  return (
    <>
      <div className="admin-head">
        <h1>Dashboard</h1>
        <div className="actions"><Link className="btn btn-primary" href="/admin/articles/new">New article</Link></div>
      </div>
      {error === 'forbidden' && <div className="alert alert-error">Only administrators can open that page.</div>}
      <div className="stats">
        <div className="stat"><b>{stats.published ?? 0}</b><span>Published articles</span></div>
        <div className="stat"><b>{stats.drafts ?? 0}</b><span>Drafts</span></div>
        <div className="stat"><b>{(stats.views ?? 0).toLocaleString()}</b><span>Article views</span></div>
        <div className="stat"><b>{helpfulPct === null ? '–' : `${helpfulPct}%`}</b><span>Found it helpful</span></div>
      </div>
      <div className="grid-2">
        <div className="panel">
          <div className="panel-pad"><h2>Recently edited</h2></div>
          <table className="table">
            <tbody>
              {recent.map((a) => (
                <tr key={a.id}>
                  <td className="title-cell"><Link href={`/admin/articles/${a.id}`}>{a.title}</Link><span className="sub">{a.product} · {formatDate(a.updated_at)}</span></td>
                  <td style={{ textAlign: 'right' }}><span className={`status status-${a.status}`}>{a.status === 'published' ? 'Published' : 'Draft'}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div>
          <div className="panel panel-pad">
            <h2>Searches with no results (30 days)</h2>
            {missing.length === 0 ? <p className="muted">None yet. Readers are finding what they search for.</p> : (
              <p className="muted small" style={{ marginTop: -6 }}>Topics people looked for that no article covers. Good candidates for new articles.</p>
            )}
            <ul>{missing.map((m) => <li key={m.query}>“{m.query}” <span className="muted">× {m.n}</span></li>)}</ul>
          </div>
          <div className="panel panel-pad">
            <h2>Top searches (30 days)</h2>
            {top.length === 0 ? <p className="muted">No searches yet.</p> : <ul>{top.map((m) => <li key={m.query}>“{m.query}” <span className="muted">× {m.n}</span></li>)}</ul>}
          </div>
          {unhelpful.length > 0 && (
            <div className="panel panel-pad">
              <h2>Marked not helpful</h2>
              <ul>{unhelpful.map((a) => <li key={a.id}><Link href={`/admin/articles/${a.id}`}>{a.title}</Link> <span className="muted">{a.helpful_no} no · {a.helpful_yes} yes</span></li>)}</ul>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
