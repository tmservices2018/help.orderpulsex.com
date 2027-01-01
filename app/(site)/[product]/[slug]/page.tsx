import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ArticleFeedback } from '@/components/ArticleFeedback'
import { Toc } from '@/components/Toc'
import { Icon } from '@/components/Icon'
import { DownloadButton } from '@/components/DownloadButton'
import { articlesInCategory, getArticle, getProduct, listCategories, relatedArticles } from '@/lib/content'
import { readingMinutes, withHeadingIds } from '@/lib/html'
import { withNofollow } from '@/lib/links'
import { formatDate, SITE } from '@/lib/site'
import { breadcrumbs, faqFromHtml, iso, ldJson, ORGANIZATION, pageMeta } from '@/lib/seo'
import { getSettings } from '@/lib/settings'
import { ListenButton } from '@/components/ListenButton'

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
  return pageMeta({
    seoTitle: article.meta_title,
    title: `${article.title} · ${product.name}`,
    description: article.meta_description || article.excerpt,
    keywords: article.keywords,
    path: `/${product.slug}/${article.slug}`,
    image: article.og_image || product.og_image,
    autoImage: `a=${article.id}&v=${encodeURIComponent(article.updated_at.replace(/\D/g, ''))}`,
    type: 'article',
    published: article.published_at || article.created_at,
    modified: article.updated_at,
  })
}

export default async function ArticlePage({ params }: Props) {
  const { product, article } = await load(params)
  if (!product || !article) notFound()
  const categories = (await listCategories(product.id)).filter((c) => c.article_count)
  const category = categories.find((c) => c.id === article.category_id)
  const [siblings, related, settings] = await Promise.all([category ? articlesInCategory(category.id) : [], relatedArticles(article), getSettings()])
  const { html, toc } = withHeadingIds(withNofollow(article.body_html))
  const url = `${SITE.url}/${product.slug}/${article.slug}`

  // Previous and next article across the whole product, in the order the side menu shows them.
  const ordered = (await Promise.all(categories.map((c) => (c.id === category?.id ? siblings : articlesInCategory(c.id))))).flat()
  const at = ordered.findIndex((a) => a.id === article.id)
  const prev = at > 0 ? ordered[at - 1] : undefined
  const next = at >= 0 && at < ordered.length - 1 ? ordered[at + 1] : undefined

  const crumbs = [
    { name: 'Help Centre', path: '/' },
    { name: product.name, path: `/${product.slug}` },
    ...(category ? [{ name: category.name, path: `/${product.slug}/category/${category.slug}` }] : []),
    { name: article.title, path: `/${product.slug}/${article.slug}` },
  ]
  const faq = article.slug === 'faq' || /frequently asked/i.test(article.title) ? faqFromHtml(article.body_html) : []
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': `${url}#article`,
        headline: article.title,
        description: article.meta_description || article.excerpt,
        url,
        mainEntityOfPage: url,
        inLanguage: 'en',
        image: `${SITE.url}${article.og_image || product.og_image || settings.default_og_image || `/og?a=${article.id}`}`.replace(`${SITE.url}https`, 'https'),
        keywords: article.keywords || undefined,
        articleSection: category?.name,
        dateModified: iso(article.updated_at),
        datePublished: iso(article.published_at || article.created_at),
        author: { '@id': ORGANIZATION['@id'] },
        publisher: { '@id': ORGANIZATION['@id'] },
        about: { '@type': 'SoftwareApplication', name: product.name, applicationCategory: 'BusinessApplication', operatingSystem: product.platform || 'WordPress' },
      },
      breadcrumbs(crumbs),
      ORGANIZATION,
      ...(faq.length
        ? [{ '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }]
        : []),
    ],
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
        {settings.listen_enabled === '1' && <ListenButton />}
        <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
        {(prev || next) && (
          <nav className="pager" aria-label="More articles">
            {prev ? (
              <Link href={`/${product.slug}/${prev.slug}`} className="pager-link" rel="prev">
                <span className="pager-dir"><Icon name="arrow" size={14} className="flip" /> Previous</span>
                <span className="pager-title">{prev.title}</span>
              </Link>
            ) : <span />}
            {next && (
              <Link href={`/${product.slug}/${next.slug}`} className="pager-link pager-next" rel="next">
                <span className="pager-dir">Next <Icon name="arrow" size={14} /></span>
                <span className="pager-title">{next.title}</span>
              </Link>
            )}
          </nav>
        )}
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }} />
      </article>

      <aside className="doc-toc">
        <Toc items={toc} />
      </aside>
      {product.download_url && <DownloadButton href={product.download_url} label={product.download_label} product={product.name} />}
    </div>
  )
}
