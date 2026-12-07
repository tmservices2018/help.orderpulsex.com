import Link from 'next/link'
import { SearchBox } from '@/components/SearchBox'
import { Icon } from '@/components/Icon'
import { ArticleList } from '@/components/ArticleList'
import { ContactCard } from '@/components/ContactCard'
import { featuredArticles, listProducts } from '@/lib/content'

export default async function Home() {
  const [products, popular] = await Promise.all([listProducts(), featuredArticles(undefined, 8)])
  return (
    <>
      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="wrap hero-inner">
          <p className="eyebrow">OrderPulseX Help Centre</p>
          <h1>How can we help?</h1>
          <p className="hero-lead">Setup guides, how-tos and answers for every OrderPulseX product.</p>
          <SearchBox variant="hero" />
          {popular.length > 0 && (
            <p className="hero-popular">
              <span>Popular:</span>
              {popular.slice(0, 4).map((a) => (
                <Link key={a.id} href={`/${a.product_slug}/${a.slug}`}>{a.title}</Link>
              ))}
            </p>
          )}
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>Choose a product</h2>
          <p className="muted">Each product has its own guides, from first install to advanced settings.</p>
        </div>
        <div className="product-grid">
          {products.map((p) => (
            <Link key={p.id} href={`/${p.slug}`} className="product-card" style={{ '--accent': p.accent } as React.CSSProperties}>
              <div className="product-card-top">
                <span className="product-badge" aria-hidden="true">{p.name.slice(0, 1)}</span>
                {p.status === 'coming_soon' && <span className="pill">Coming soon</span>}
              </div>
              <h3>{p.name}</h3>
              <p className="product-card-tagline">{p.tagline}</p>
              <p className="product-card-foot">
                <span>{p.platform}</span>
                <span>
                  {p.article_count ? `${p.article_count} article${p.article_count === 1 ? '' : 's'}` : 'Preview'}
                  <Icon name="arrow" size={14} />
                </span>
              </p>
            </Link>
          ))}
        </div>
      </section>

      {popular.length > 0 && (
        <section className="wrap section">
          <div className="section-head">
            <h2>Popular articles</h2>
          </div>
          <div className="card">
            <ArticleList articles={popular} showProduct />
          </div>
        </section>
      )}

      <div className="wrap section">
        <ContactCard />
      </div>
    </>
  )
}
