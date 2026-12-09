import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ProductForm, type ProductInput } from '@/components/admin/ProductForm'
import { ProductImages } from '@/components/admin/ProductImages'
import { Icon, ICON_NAMES } from '@/components/Icon'
import { currentUser } from '@/lib/auth'
import { one, q } from '@/lib/db'
import { deleteCategoryAction, deleteProductAction, moveCategoryAction, saveCategoryAction } from '@/lib/admin-actions'

export const metadata = { title: 'Edit product' }

type Cat = { id: number; name: string; slug: string; description: string; icon: string; sort: number; n: number; meta_title: string; meta_description: string; keywords: string }

const ERRORS: Record<string, string> = {
  'has-articles': 'Move or delete this product’s articles before deleting the product.',
  'category-name': 'Give the category a name.',
  'category-slug': 'Another category in this product already uses that URL.',
}

function IconSelect({ value }: { value: string }) {
  return (
    <select className="select" name="icon" defaultValue={value} aria-label="Icon">
      {ICON_NAMES.map((n) => <option key={n} value={n}>{n}</option>)}
    </select>
  )
}

export default async function EditProduct({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string; error?: string }> }) {
  const id = Number((await params).id)
  if (!Number.isInteger(id)) notFound()
  const sp = await searchParams
  const user = await currentUser()
  const product = await one<ProductInput>('SELECT * FROM products WHERE id = ?', [id])
  if (!product) notFound()
  const cats = await q<Cat>(
    'SELECT c.*, (SELECT COUNT(*) FROM articles a WHERE a.category_id = c.id) AS n FROM categories c WHERE product_id = ? ORDER BY sort, name',
    [id],
  )
  const isAdmin = user?.role === 'admin'
  const images = await q<{ id: number; url: string; alt: string; caption: string }>('SELECT id, url, alt, caption FROM product_images WHERE product_id = ? ORDER BY sort, id', [id])

  return (
    <>
      <div className="admin-head">
        <div><Link href="/admin/products" className="small">← Products</Link><h1>{product.name}</h1></div>
        <div className="actions">
          <a className="btn" href={`/${product.slug}`} target="_blank" rel="noreferrer">View help page ↗</a>
          <Link className="btn btn-primary" href={`/admin/articles/new?product=${id}`}>New article</Link>
        </div>
      </div>
      {sp.error && <div className="alert alert-error">{ERRORS[sp.error] ?? 'Something went wrong.'}</div>}
      {sp.saved === 'images' && <div className="alert alert-ok">Images updated.</div>}
      {sp.saved?.startsWith('category') && <div className="alert alert-ok">{sp.saved === 'category-deleted' ? 'Category deleted. Its articles are now uncategorised.' : 'Category saved.'}</div>}

      {isAdmin ? <ProductForm product={product} saved={sp.saved === '1'} /> : null}
      {isAdmin && <ProductImages productId={id} images={images} />}

      <div className="panel" id="categories" style={{ marginTop: 18 }}>
        <div className="panel-pad" style={{ paddingBottom: 0 }}>
          <h2>Categories</h2>
          <p className="muted small" style={{ marginTop: -8 }}>Categories group articles on the product page. Use the arrows to change their order.</p>
        </div>
        <table className="table">
          <thead><tr><th style={{ width: 70 }}>Order</th><th>Name and description</th><th>Icon</th><th>Articles</th><th /></tr></thead>
          <tbody>
            {cats.map((c, i) => (
              <tr key={c.id}>
                <td>
                  <div style={{ display: 'flex', gap: 4 }}>
                    <form action={moveCategoryAction}><input type="hidden" name="id" value={c.id} /><input type="hidden" name="product_id" value={id} /><input type="hidden" name="dir" value="up" /><button className="btn btn-sm" disabled={i === 0} aria-label="Move up">↑</button></form>
                    <form action={moveCategoryAction}><input type="hidden" name="id" value={c.id} /><input type="hidden" name="product_id" value={id} /><input type="hidden" name="dir" value="down" /><button className="btn btn-sm" disabled={i === cats.length - 1} aria-label="Move down">↓</button></form>
                  </div>
                </td>
                <td colSpan={2}>
                  <form action={saveCategoryAction} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 140px auto', gap: 8, alignItems: 'center' }}>
                    <input type="hidden" name="id" value={c.id} />
                    <input type="hidden" name="product_id" value={id} />
                    <input type="hidden" name="sort" value={c.sort} />
                    <input className="input" name="name" defaultValue={c.name} aria-label="Name" required />
                    <input className="input" name="slug" defaultValue={c.slug} aria-label="URL" />
                    <IconSelect value={c.icon} />
                    <button className="btn btn-sm">Save</button>
                    <input className="input" name="description" defaultValue={c.description} aria-label="Description" placeholder="Short description" style={{ gridColumn: '1 / -1' }} />
                    <details className="seo-details" style={{ gridColumn: '1 / -1' }}>
                      <summary>SEO{c.meta_title ? ': ' + c.meta_title : ''}</summary>
                      <div className="seo-inline">
                        <input className="input" name="meta_title" defaultValue={c.meta_title} maxLength={200} placeholder={`SEO title (default: ${c.name} · ${product.name})`} aria-label="SEO title" />
                        <textarea className="textarea" name="meta_description" defaultValue={c.meta_description} maxLength={300} rows={2} placeholder="Meta description, 150 to 160 characters (default: the description)" aria-label="Meta description" />
                        <input className="input" name="keywords" defaultValue={c.keywords} maxLength={300} placeholder="Focus keywords, separated by commas" aria-label="Focus keywords" />
                      </div>
                    </details>
                  </form>
                </td>
                <td><Link href={`/admin/articles?product=${id}`}>{c.n}</Link></td>
                <td>
                  <form action={deleteCategoryAction}>
                    <input type="hidden" name="id" value={c.id} />
                    <input type="hidden" name="product_id" value={id} />
                    <button className="btn btn-sm btn-danger" aria-label={`Delete ${c.name}`}><Icon name="x" size={14} /></button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <form action={saveCategoryAction} className="panel-pad" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 140px auto', gap: 8, borderTop: '1px solid var(--line)' }}>
          <input type="hidden" name="product_id" value={id} />
          <input className="input" name="name" placeholder="New category name" required />
          <input className="input" name="description" placeholder="Short description" />
          <IconSelect value="book" />
          <button className="btn btn-primary">Add category</button>
        </form>
      </div>

      {isAdmin && (
        <div className="panel panel-pad" style={{ marginTop: 18 }}>
          <h2>Delete product</h2>
          <p className="muted small">Only possible once the product has no articles. To take it off the help centre without deleting, set its visibility to Hidden.</p>
          <form action={deleteProductAction}>
            <input type="hidden" name="id" value={id} />
            <button className="btn btn-danger btn-sm">Delete {product.name}</button>
          </form>
        </div>
      )}
    </>
  )
}
