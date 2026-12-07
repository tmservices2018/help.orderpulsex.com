import Link from 'next/link'
import { ProductForm } from '@/components/admin/ProductForm'
import { requireUser } from '@/lib/auth'

export const metadata = { title: 'Add product' }

export default async function NewProduct() {
  await requireUser('admin')
  return (
    <>
      <div className="admin-head"><div><Link href="/admin/products" className="small">← Products</Link><h1>Add product</h1></div></div>
      <ProductForm product={{ name: '', slug: '', tagline: '', description: '', platform: 'WordPress plugin', accent: '#0a9b83', status: 'coming_soon', website_url: '', sort: 10 }} />
    </>
  )
}
