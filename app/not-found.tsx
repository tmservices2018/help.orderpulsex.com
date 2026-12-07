import Link from 'next/link'
import { SearchBox } from '@/components/SearchBox'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { listProducts } from '@/lib/content'

export default async function NotFound() {
  const products = await listProducts()
  return (
    <>
      <SiteHeader products={products} showSearch={false} />
      <main id="main" className="wrap not-found">
        <p className="eyebrow">404</p>
        <h1>We couldn’t find that page</h1>
        <p className="muted">The link may be old, or the article may have moved. Try searching instead.</p>
        <SearchBox variant="page" />
        <p><Link href="/">Back to the Help Centre</Link></p>
      </main>
      <SiteFooter products={products} />
    </>
  )
}
