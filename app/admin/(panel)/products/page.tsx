import Link from 'next/link'
import { listProducts } from '@/lib/content'
import { q } from '@/lib/db'
import { currentUser } from '@/lib/auth'

export const metadata = { title: 'Products' }

const LABEL: Record<string, string> = { live: 'Live', coming_soon: 'Coming soon', hidden: 'Hidden' }

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  const { msg } = await searchParams
  const user = await currentUser()
  const products = await listProducts(true)
  const cats = await q<{ product_id: number; n: number }>('SELECT product_id, COUNT(*) AS n FROM categories GROUP BY product_id')
  const drafts = await q<{ product_id: number; n: number }>("SELECT product_id, COUNT(*) AS n FROM articles WHERE status='draft' GROUP BY product_id")
  const by = (rows: { product_id: number; n: number }[], id: number) => rows.find((r) => r.product_id === id)?.n ?? 0
  return (
    <>
      <div className="admin-head">
        <h1>Products & categories</h1>
        {user?.role === 'admin' && <div className="actions"><Link className="btn btn-primary" href="/admin/products/new">Add product</Link></div>}
      </div>
      {msg === 'deleted' && <div className="alert alert-ok">Product deleted.</div>}
      <div className="panel">
        <table className="table">
          <thead><tr><th>Product</th><th>Visibility</th><th>Categories</th><th>Published</th><th>Drafts</th><th /></tr></thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td className="title-cell">
                  <span className="dot" style={{ background: p.accent, marginRight: 8 }} />
                  <Link href={`/admin/products/${p.id}`}>{p.name}</Link>
                  <span className="sub">/{p.slug} · {p.tagline}</span>
                </td>
                <td><span className={`status status-${p.status}`}>{LABEL[p.status]}</span></td>
                <td>{by(cats, p.id)}</td>
                <td>{p.article_count}</td>
                <td>{by(drafts, p.id)}</td>
                <td className="row-actions">
                  <Link className="btn btn-sm" href={`/admin/products/${p.id}`}>Edit</Link>
                  <Link className="btn btn-sm" href={`/admin/articles?product=${p.id}`}>Articles</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
