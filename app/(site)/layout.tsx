import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { listProducts } from '@/lib/content'

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const products = await listProducts()
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <SiteHeader products={products} />
      <main id="main">{children}</main>
      <SiteFooter products={products} />
    </>
  )
}
