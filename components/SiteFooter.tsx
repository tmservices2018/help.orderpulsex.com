import Link from 'next/link'
import { LogoMark } from './Logo'
import { SITE } from '@/lib/site'
import type { Product } from '@/lib/content'

export function SiteFooter({ products }: { products: Product[] }) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <div className="brand footer-brand">
            <LogoMark size={26} />
            <span className="brand-name">OrderPulseX</span>
          </div>
          <p className="muted">Plugins that protect your sales. Guides and answers for every product.</p>
        </div>
        <div>
          <h4>Products</h4>
          <ul>
            {products.map((p) => (
              <li key={p.id}>
                <Link href={`/${p.slug}`}>{p.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><a href={SITE.mainSite}>orderpulsex.com</a></li>
            <li><a href={`${SITE.mainSite}/pricing`}>Pricing</a></li>
            <li><a href={`${SITE.mainSite}/privacy`}>Privacy</a></li>
            <li><a href={`${SITE.mainSite}/terms`}>Terms</a></li>
          </ul>
        </div>
        <div>
          <h4>Support</h4>
          <ul>
            <li><a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-bottom">© {new Date().getFullYear()} {SITE.company}. All rights reserved.</div>
    </footer>
  )
}
