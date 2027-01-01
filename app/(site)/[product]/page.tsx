import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { SearchBox } from '@/components/SearchBox'
import { Icon } from '@/components/Icon'
import { ArticleList } from '@/components/ArticleList'
import { ContactCard } from '@/components/ContactCard'
import { articlesInCategory, featuredArticles, getProduct, listCategories, productImages } from '@/lib/content'
import { ProductSlider } from '@/components/ProductSlider'
import { DownloadButton } from '@/components/DownloadButton'
import { breadcrumbs, ldJson, ORGANIZATION, pageMeta } from '@/lib/seo'
import { relFor } from '@/lib/links'
import { SITE } from '@/lib/site'

type Props = { params: Promise<{ product: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProduct((await params).product)
  if (!p) return {}
  return pageMeta({
    seoTitle: p.meta_title,
    title: `${p.name} help`,
    description: p.meta_description || p.description || p.tagline,
    keywords: p.keywords,
    path: `/${p.slug}`,
    image: p.og_image,
    autoImage: `p=${p.slug}`,
  })
}

export default async function ProductPage({ params }: Props) {
  const product = await getProduct((await params).product)
  if (!product) notFound()
  const categories = (await listCategories(product.id)).filter((c) => c.article_count)
  const featured = await featuredArticles(product.id, 6)
  const [lists, images] = await Promise.all([Promise.all(categories.map((c) => articlesInCategory(c.id, 5))), productImages(product.id)])

  return (
    <>
      <section className="product-hero" style={{ '--accent': product.accent } as React.CSSProperties}>
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Help Centre</Link>
            <span>/</span>
            <span aria-current="page">{product.name}</span>
          </nav>
          <div className="product-hero-row">
            <span className="product-badge lg" aria-hidden="true">{product.name.slice(0, 1)}</span>
            <div>
              <h1>
                {product.name} help
                {product.status === 'coming_soon' && <span className="pill">Coming soon</span>}
              </h1>
              <p className="lead">{product.description || product.tagline}</p>
              {product.download_url && (
                <p className="hero-actions">
                  <a className="btn btn-primary" href={product.download_url} {...(product.download_url.startsWith('/uploads/') ? { download: '' } : { target: '_blank', rel: relFor(product.download_url, 'noopener') })}>
                    <Icon name="download" size={16} /> {product.download_label || `Download ${product.name}`}
                  </a>
                  {product.website_url && <a className="btn" href={product.website_url} rel={relFor(product.website_url)}>About {product.name} <Icon name="external" size={14} /></a>}
                </p>
              )}
            </div>
          </div>
          <SearchBox variant="page" product={product.slug} productName={product.name} />
        </div>
      </section>

      {images.length > 0 && (
        <div className="wrap slider-wrap">
          <ProductSlider images={images} name={product.name} />
        </div>
      )}

      <div className="wrap section">
        {categories.length === 0 ? (
          <div className="empty-state">
            <Icon name="book" size={32} />
            <h2>Guides for {product.name} are on the way</h2>
            <p className="muted">We are writing the documentation now. In the meantime, our support team is happy to help.</p>
            {product.website_url && (
              <a className="btn" href={product.website_url} rel={relFor(product.website_url)}>About {product.name} <Icon name="external" size={14} /></a>
            )}
          </div>
        ) : (
          <>
            {featured.length > 0 && (
              <section className="section-tight">
                <h2 className="h-sm">Start here</h2>
                <div className="featured-grid">
                  {featured.slice(0, 3).map((a) => (
                    <Link key={a.id} href={`/${a.product_slug}/${a.slug}`} className="featured-card">
                      <span className="featured-cat">{a.category_name}</span>
                      <strong>{a.title}</strong>
                      <span className="muted">{a.excerpt}</span>
                    </Link>
                  ))}
                </div>
              </section>
            )}
            <div className="category-grid">
              {categories.map((c, ci) => {
                const items = lists[ci]
                return (
                  <section key={c.id} className="category-card">
                    <div className="category-card-head">
                      <span className="category-icon"><Icon name={c.icon} size={20} /></span>
                      <div>
                        <h2><Link href={`/${product.slug}/category/${c.slug}`}>{c.name}</Link></h2>
                        <p className="muted">{c.description}</p>
                      </div>
                    </div>
                    <ArticleList articles={items} />
                    {(c.article_count ?? 0) > items.length && (
                      <Link className="see-all" href={`/${product.slug}/category/${c.slug}`}>
                        See all {c.article_count} articles <Icon name="arrow" size={14} />
                      </Link>
                    )}
                  </section>
                )
              })}
            </div>
          </>
        )}
        <div className="section">
          <ContactCard />
        </div>
      </div>
      {product.download_url && <DownloadButton href={product.download_url} label={product.download_label} product={product.name} />}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: ldJson({
            '@context': 'https://schema.org',
            '@graph': [
              breadcrumbs([{ name: 'Help Centre', path: '/' }, { name: product.name, path: `/${product.slug}` }]),
              {
                '@type': 'CollectionPage',
                name: `${product.name} help`,
                url: `${SITE.url}/${product.slug}`,
                description: product.meta_description || product.description,
                about: { '@type': 'SoftwareApplication', name: product.name, applicationCategory: 'BusinessApplication', operatingSystem: product.platform || 'WordPress', ...(product.website_url ? { url: product.website_url } : {}) },
                publisher: { '@id': ORGANIZATION['@id'] },
              },
              ORGANIZATION,
            ],
          }),
        }}
      />
    </>
  )
}
