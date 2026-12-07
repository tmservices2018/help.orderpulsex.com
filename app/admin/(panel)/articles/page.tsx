import Link from 'next/link'
import { q } from '@/lib/db'
import { formatDate } from '@/lib/site'

export const metadata = { title: 'Articles' }

type Row = { id: number; title: string; slug: string; status: string; featured: number; views: number; updated_at: string; product: string; product_slug: string; category: string | null }

export default async function ArticlesPage({ searchParams }: { searchParams: Promise<{ product?: string; status?: string; q?: string; msg?: string }> }) {
  const sp = await searchParams
  const products = await q<{ id: number; name: string }>('SELECT id, name FROM products ORDER BY sort, name')
  const where: string[] = []
  const args: (string | number)[] = []
  if (sp.product) { where.push('a.product_id = ?'); args.push(Number(sp.product)) }
  if (sp.status === 'published' || sp.status === 'draft') { where.push('a.status = ?'); args.push(sp.status) }
  if (sp.q) { where.push('a.title LIKE ?'); args.push(`%${sp.q}%`) }
  const rows = await q<Row>(
      `SELECT a.id, a.title, a.slug, a.status, a.featured, a.views, a.updated_at, p.name AS product, p.slug AS product_slug, c.name AS category
       FROM articles a JOIN products p ON p.id = a.product_id LEFT JOIN categories c ON c.id = a.category_id
       ${where.length ? 'WHERE ' + where.join(' AND ') : ''}
       ORDER BY p.sort, c.sort, a.sort, a.title`,
      args,
    )

  return (
    <>
      <div className="admin-head">
        <h1>Articles</h1>
        <div className="actions"><Link className="btn btn-primary" href="/admin/articles/new">New article</Link></div>
      </div>
      {sp.msg === 'deleted' && <div className="alert alert-ok">Article deleted.</div>}
      <div className="panel">
        <form className="filters">
          <input className="input" name="q" placeholder="Search titles" defaultValue={sp.q} />
          <select className="select" name="product" defaultValue={sp.product}>
            <option value="">All products</option>
            {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          <select className="select" name="status" defaultValue={sp.status}>
            <option value="">Any status</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
          <button className="btn btn-sm">Filter</button>
          {(sp.q || sp.product || sp.status) && <Link className="btn btn-sm" href="/admin/articles">Clear</Link>}
        </form>
        <table className="table">
          <thead><tr><th>Title</th><th>Product › Category</th><th>Status</th><th>Views</th><th>Updated</th></tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={5} className="muted">No articles match.</td></tr>}
            {rows.map((a) => (
              <tr key={a.id}>
                <td className="title-cell">
                  <Link href={`/admin/articles/${a.id}`}>{a.title}</Link>
                  {a.featured ? <span className="pill" style={{ background: 'var(--ok-soft)', color: 'var(--pulse-dark)' }}>Featured</span> : null}
                  <span className="sub">/{a.product_slug}/{a.slug}</span>
                </td>
                <td>{a.product}{a.category ? ` › ${a.category}` : <span className="muted"> › Uncategorised</span>}</td>
                <td><span className={`status status-${a.status}`}>{a.status === 'published' ? 'Published' : 'Draft'}</span></td>
                <td>{a.views}</td>
                <td className="muted">{formatDate(a.updated_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
