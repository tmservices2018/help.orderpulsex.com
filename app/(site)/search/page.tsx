import Link from 'next/link'
import type { Metadata } from 'next'
import { SearchBox } from '@/components/SearchBox'
import { Icon } from '@/components/Icon'
import { getProduct, listProducts, logSearch, search } from '@/lib/content'
import { SITE } from '@/lib/site'

export const metadata: Metadata = { title: 'Search', robots: { index: false } }

type Props = { searchParams: Promise<{ q?: string; product?: string }> }

export default async function SearchPage({ searchParams }: Props) {
  const sp = await searchParams
  const q = (sp.q || '').slice(0, 200)
  const product = sp.product ? await getProduct(sp.product) : undefined
  const all = q ? await search(q, { limit: 50 }) : []
  const results = product ? all.filter((r) => r.product_slug === product.slug) : all
  if (q && !product) await logSearch(q, all.length)
  const products = await listProducts()
  const counts = new Map<string, number>()
  for (const r of all) counts.set(r.product_slug, (counts.get(r.product_slug) || 0) + 1)
  const qp = (p?: string) => `/search?${new URLSearchParams(p ? { q, product: p } : { q })}`

  return (
    <div className="wrap search-results-page">
      <h1>{q ? <>Results for “{q}”</> : 'Search the help centre'}</h1>
      <SearchBox variant="page" initial={q} product={product?.slug} key={q + (product?.slug || '')} />
      {q && (
        <div className="search-layout">
          <aside className="search-filters" aria-label="Filter by product">
            <p className="doc-nav-title">Product</p>
            <ul>
              <li><Link href={qp()} className={!product ? 'active' : ''}>All products <span className="count">{all.length}</span></Link></li>
              {products.filter((p) => counts.get(p.slug)).map((p) => (
                <li key={p.id}>
                  <Link href={qp(p.slug)} className={product?.slug === p.slug ? 'active' : ''}>
                    {p.name} <span className="count">{counts.get(p.slug)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
          <div>
            <p className="muted small">{results.length} result{results.length === 1 ? '' : 's'}{product ? ` in ${product.name}` : ''}</p>
            {results.length === 0 ? (
              <div className="empty-state">
                <Icon name="search" size={32} />
                <h2>No articles found</h2>
                <p className="muted">Try fewer or different words, or check the spelling. You can also <a href={`mailto:${SITE.supportEmail}`}>email our support team</a>.</p>
              </div>
            ) : (
              <ol className="results">
                {results.map((r) => (
                  <li key={r.id}>
                    <Link href={`/${r.product_slug}/${r.slug}`}>
                      <span className="result-meta">
                        <span className="dot" style={{ background: r.product_accent }} />
                        {r.product_name}{r.category_name ? ` › ${r.category_name}` : ''}
                      </span>
                      <strong className="result-title">{r.title}</strong>
                      <span className="result-snippet" dangerouslySetInnerHTML={{ __html: r.snippet }} />
                    </Link>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
