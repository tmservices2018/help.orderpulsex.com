import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ArticleFeedback } from '@/components/ArticleFeedback'
import { Toc } from '@/components/Toc'
import { Icon } from '@/components/Icon'
import { articlesInCategory, getArticle, getProduct, listCategories, relatedArticles } from '@/lib/content'
import { readingMinutes, withHeadingIds } from '@/lib/html'
import { formatDate, SITE } from '@/lib/site'

type Props = { params: Promise<{ product: string; slug: string }> }

async function load(params: Props['params']) {
  const { product: ps, slug } = await params
  const product = await getProduct(ps)
  const article = product && (await getArticle(product.id, slug))
  return { product, article }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { product, article } = await load(params)
  if (!product || !article) return {}
  return {
    title: `${article.title} · ${product.name}`,
    description: article.excerpt,
    alternates: { canonical: `/${product.slug}/${article.slug}` },
    openGraph: { title: article.title, description: article.excerpt, type: 'article' },
  }
}

export default async function ArticlePage({ params }: Props) {
  const { product, article } = await load(params)
  if (!product || !article) notFound()
  const categories = (await listCategories(product.id)).filter((c) => c.article_count)
  const category = categories.find((c) => c.id === article.category_id)
  const [siblings, related] = await Promise.all([category ? articlesInCategory(category.id) : [], relatedArticles(article)])
  const { html, toc } = withHeadingIds(article.body_html)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: article.title,
    description: article.excerpt,
    dateModified: article.updated_at.replace(' ', 'T') + 'Z',
    datePublished: (article.published_at || article.created_at).replace(' ', 'T') + 'Z',
    publisher: { '@type': 'Organization', name: SITE.company },
    about: product.name,
  }

  return (
    <div className="wrap doc-layout with-toc">
      <aside className="doc-nav">
        <p className="doc-nav-title"><Link href={`/${product.slug}`}>{product.name}</Link></p>
        <ul>
          {categories.map((c) => (
            <li key={c.id}>
              <Link href={`/${product.slug}/category/${c.slug}`} className={c.id === category?.id ? 'active-parent' : ''}>{c.name}</Link>
              {c.id === category?.id && (
                <ul>
                  {siblings.map((s) => (
                    <li key={s.id}>
                      <Link href={`/${product.slug}/${s.slug}`} className={s.id === article.id ? 'active' : ''} aria-current={s.id === article.id ? 'page' : undefined}>
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </aside>

      <article className="doc-main">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Help Centre</Link>
          <span>/</span>
          <Link href={`/${product.slug}`}>{product.name}</Link>
          {category && (
            <>
              <span>/</span>
              <Link href={`/${product.slug}/category/${category.slug}`}>{category.name}</Link>
            </>
          )}
        </nav>
        <h1 className="article-title">{article.title}</h1>
        {article.excerpt && <p className="article-lead">{article.excerpt}</p>}
        <p className="article-meta">
          <span>Updated {formatDate(article.updated_at)}</span>
          <span aria-hidden="true">·</span>
          <span>{readingMinutes(article.body_text)} min read</span>
        </p>
        <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
        <ArticleFeedback id={article.id} />
        {related.length > 0 && (
          <section className="related">
            <h2>Related articles</h2>
            <ul>
              {related.map((r) => (
                <li key={r.id}>
                  <Link href={`/${r.product_slug}/${r.slug}`}>
                    <Icon name="file" size={16} /> {r.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      </article>

      <aside className="doc-toc">
        <Toc items={toc} />
      </aside>
    </div>
  )
}
