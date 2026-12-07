import Link from 'next/link'
import { LogoMark } from './Logo'
import { HeaderSearch } from './HeaderSearch'
import { ProductsMenu } from './ProductsMenu'
import { ThemeToggle } from './ThemeToggle'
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
          <ProductsMenu products={products.map(({ id, slug, name, tagline, accent }) => ({ id, slug, name, tagline, accent }))} />
          <a href={`mailto:${SITE.supportEmail}`} className="header-link">Contact support</a>
          <ThemeToggle />
          <a href={SITE.mainSite} className="header-cta">orderpulsex.com</a>
        </nav>
      </div>
    </header>
  )
}
