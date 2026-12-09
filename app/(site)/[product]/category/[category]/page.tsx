import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Icon } from '@/components/Icon'
import { DownloadButton } from '@/components/DownloadButton'
import { articlesInCategory, getCategory, getProduct, listCategories } from '@/lib/content'
import { breadcrumbs, ldJson, pageMeta } from '@/lib/seo'
import { SITE } from '@/lib/site'

type Props = { params: Promise<{ product: string; category: string }> }

async function load(params: Props['params']) {
  const { product: ps, category: cs } = await params
  const product = await getProduct(ps)
  const category = product && (await getCategory(product.id, cs))
  return { product, category }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { product, category } = await load(params)
  if (!product || !category) return {}
  return pageMeta({
    seoTitle: category.meta_title,
    title: `${category.name} · ${product.name}`,
    description: category.meta_description || category.description,
    keywords: category.keywords,
    path: `/${product.slug}/category/${category.slug}`,
    image: product.og_image,
    autoImage: `c=${category.id}`,
  })
}

export default async function CategoryPage({ params }: Props) {
  const { product, category } = await load(params)
  if (!product || !category) notFound()
  const articles = await articlesInCategory(category.id)
  const others = (await listCategories(product.id)).filter((c) => c.article_count)

  return (
    <div className="wrap doc-layout">
      <aside className="doc-nav">
        <p className="doc-nav-title">{product.name}</p>
        <ul>
          {others.map((c) => (
            <li key={c.id}>
              <Link href={`/${product.slug}/category/${c.slug}`} className={c.id === category.id ? 'active' : ''}>
                {c.name} <span className="count">{c.article_count}</span>
              </Link>
            </li>
          ))}
        </ul>
      </aside>
      <div className="doc-main">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Help Centre</Link>
          <span>/</span>
          <Link href={`/${product.slug}`}>{product.name}</Link>
          <span>/</span>
          <span aria-current="page">{category.name}</span>
        </nav>
        <header className="category-header">
          <span className="category-icon lg"><Icon name={category.icon} size={24} /></span>
          <div>
            <h1>{category.name}</h1>
            <p className="lead">{category.description}</p>
            <p className="muted small">{articles.length} article{articles.length === 1 ? '' : 's'}</p>
          </div>
        </header>
        <ul className="article-cards">
          {articles.map((a) => (
            <li key={a.id}>
              <Link href={`/${product.slug}/${a.slug}`}>
                <strong>{a.title}</strong>
                <span className="muted">{a.excerpt}</span>
                <Icon name="arrow" size={16} className="article-cards-arrow" />
              </Link>
            </li>
          ))}
        </ul>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: ldJson({
              '@context': 'https://schema.org',
              '@graph': [
                breadcrumbs([
                  { name: 'Help Centre', path: '/' },
                  { name: product.name, path: `/${product.slug}` },
                  { name: category.name, path: `/${product.slug}/category/${category.slug}` },
                ]),
                {
                  '@type': 'ItemList',
                  name: `${product.name}: ${category.name}`,
                  itemListElement: articles.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}/${product.slug}/${a.slug}`, name: a.title })),
                },
              ],
            }),
          }}
        />
      </div>
      {product.download_url && <DownloadButton href={product.download_url} label={product.download_label} product={product.name} />}
    </div>
  )
}
