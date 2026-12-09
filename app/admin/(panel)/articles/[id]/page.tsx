import { notFound } from 'next/navigation'
import { ArticleForm, type ArticleInput } from '@/components/admin/ArticleForm'
import { categoryOptions, productOptions } from '@/lib/admin-data'
import { one } from '@/lib/db'

export const metadata = { title: 'Edit article' }

export default async function EditArticle({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string }> }) {
  const { id } = await params
  const { saved } = await searchParams
  if (!/^\d+$/.test(id)) notFound()
  const article = await one<ArticleInput>(
    'SELECT id, title, slug, product_id, category_id, excerpt, body_html, status, featured, sort, updated_at, views, helpful_yes, helpful_no, meta_title, meta_description, keywords, og_image FROM articles WHERE id = ?',
    [Number(id)],
  )
  if (!article) notFound()
  const fb = await one<{ total: number; open: number }>(
    "SELECT COUNT(*) AS total, COALESCE(SUM(status = 'new'), 0) AS open FROM feedback WHERE article_id = ?",
    [article.id!],
  )
  const msg = saved === 'votes-reset' ? 'Helpful votes reset to zero.' : saved === 'published' ? 'Saved. The article is live.' : saved === 'draft' ? 'Saved as a draft. It is not visible to readers.' : undefined
  return <ArticleForm key={article.updated_at} article={article} products={await productOptions()} categories={await categoryOptions()} savedMsg={msg} feedback={{ views: article.views ?? 0, yes: article.helpful_yes ?? 0, no: article.helpful_no ?? 0, comments: fb?.total ?? 0, open: fb?.open ?? 0 }} />
}
