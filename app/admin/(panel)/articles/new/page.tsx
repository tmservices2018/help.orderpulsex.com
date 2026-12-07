import { ArticleForm } from '@/components/admin/ArticleForm'
import { categoryOptions, productOptions } from '@/lib/admin-data'

export const metadata = { title: 'New article' }

export default async function NewArticle({ searchParams }: { searchParams: Promise<{ product?: string; category?: string }> }) {
  const sp = await searchParams
  const products = await productOptions()
  const productId = Number(sp.product) || products[0]?.id || 0
  return (
    <ArticleForm
      products={products}
      categories={await categoryOptions()}
      article={{ title: '', slug: '', product_id: productId, category_id: Number(sp.category) || null, excerpt: '', body_html: '', status: 'draft', featured: 0, sort: 0 }}
    />
  )
}
