import Link from 'next/link'
import { requireUser } from '@/lib/auth'
import { q } from '@/lib/db'
import { SEED_PRODUCTS } from '@/lib/seed'
import { syncBuiltInAction } from '@/lib/admin-actions'

export const metadata = { title: 'Built-in articles' }

type SP = { done?: string; added?: string; updated?: string; unchanged?: string; skipped?: string; retired?: string }
type Edited = { id: number; title: string; product: string; slug: string; product_slug: string }

export default async function BuiltInPage({ searchParams }: { searchParams: Promise<SP> }) {
  await requireUser('admin')
  const sp = await searchParams
  const n = (v?: string) => Number(v || 0)

  const pairs = SEED_PRODUCTS.flatMap((p) => p.categories.flatMap((c) => c.articles.map((a) => [p.slug, a.slug])))
  const edited = pairs.length
    ? await q<Edited>(
        `SELECT a.id, a.title, a.slug, p.name AS product, p.slug AS product_slug FROM articles a JOIN products p ON p.id = a.product_id
         WHERE a.edited_in_admin = 1 AND (p.slug, a.slug) IN (${pairs.map(() => '(?,?)').join(',')}) ORDER BY p.sort, a.title`,
        pairs.flat(),
      )
    : []

  return (
    <>
      <div className="admin-head">
        <div>
          <h1>Built-in articles</h1>
          <p className="muted" style={{ margin: '4px 0 0' }}>The help articles that ship with the help centre, written from each plugin’s readme.</p>
        </div>
      </div>

      {sp.done && (
        <div className="alert alert-ok" role="status">
          Done. {n(sp.added)} added, {n(sp.updated)} updated, {n(sp.unchanged)} already up to date
          {n(sp.retired) > 0 && <>, {n(sp.retired)} outdated moved to drafts</>}
          {n(sp.skipped) > 0 && <>, {n(sp.skipped)} skipped because they were edited here</>}.
        </div>
      )}

      <div className="panel panel-pad" style={{ marginBottom: 20 }}>
        <h2 style={{ marginTop: 0 }}>Update built-in articles</h2>
        <p>This happens by itself after the help centre is updated. Press the button if you want to do it again. It:</p>
        <ul>
          <li>adds new articles and categories,</li>
          <li>updates built-in articles whose text has changed,</li>
          <li>moves articles that no longer match the plugin to drafts, and</li>
          <li>leaves alone any article, category or product you have edited here.</li>
        </ul>
        <table className="table" style={{ margin: '12px 0 16px' }}>
          <thead><tr><th>Product</th><th>Status</th><th>Built-in articles</th></tr></thead>
          <tbody>
            {SEED_PRODUCTS.map((p) => (
              <tr key={p.slug}>
                <td><b>{p.name}</b></td>
                <td>{p.status === 'live' ? 'Live' : 'Coming soon'}</td>
                <td>{p.categories.reduce((s, c) => s + c.articles.length, 0)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <form action={syncBuiltInAction}>
          <label className="check" style={{ marginBottom: 12 }}>
            <input type="checkbox" name="force" /> Also overwrite built-in articles I edited here
          </label>
          <button className="btn btn-primary">Update built-in articles</button>
        </form>
      </div>

      <div className="panel panel-pad">
        <h2 style={{ marginTop: 0 }}>Edited here ({edited.length})</h2>
        {edited.length === 0 ? (
          <p className="muted" style={{ margin: 0 }}>No built-in article has been edited here, so every one will be updated.</p>
        ) : (
          <>
            <p className="muted">These are skipped by the update unless you tick the overwrite box.</p>
            <ul>
              {edited.map((a) => (
                <li key={a.id}><Link href={`/admin/articles/${a.id}`}>{a.title}</Link> <span className="muted">· {a.product}</span></li>
              ))}
            </ul>
          </>
        )}
      </div>
    </>
  )
}
