import Link from 'next/link'
import { LogoMark } from './Logo'
import { HeaderSearch } from './HeaderSearch'
import { SITE } from '@/lib/site'
import type { Product } from '@/lib/content'

export function SiteHeader({ products, showSearch = true }: { products: Product[]; showSearch?: boolean }) {
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link href="/" className="brand" aria-label={`${SITE.name} home`}>
          <LogoMark size={30} />
          <span className="brand-name">
            OrderPulseX <span className="brand-sub">Help Centre</span>
          </span>
        </Link>
        {showSearch ? <HeaderSearch /> : <div className="header-search header-search-empty" />}
        <nav className="header-nav" aria-label="Main">
          <details className="products-menu">
            <summary>Products</summary>
            <div className="products-menu-panel">
              {products.map((p) => (
                <Link key={p.id} href={`/${p.slug}`} className="products-menu-item">
                  <span className="dot" style={{ background: p.accent }} />
                  <span>
                    <strong>{p.name}</strong>
                    <small>{p.tagline}</small>
                  </span>
                </Link>
              ))}
            </div>
          </details>
          <a href={`mailto:${SITE.supportEmail}`} className="header-link">Contact support</a>
          <a href={SITE.mainSite} className="header-cta">orderpulsex.com</a>
        </nav>
      </div>
    </header>
  )
}
