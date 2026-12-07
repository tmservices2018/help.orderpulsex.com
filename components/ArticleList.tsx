import Link from 'next/link'
import { Icon } from './Icon'
import type { ArticleLink } from '@/lib/content'

export function ArticleList({ articles, showProduct = false }: { articles: ArticleLink[]; showProduct?: boolean }) {
  return (
    <ul className="article-list">
      {articles.map((a) => (
        <li key={a.id}>
          <Link href={`/${a.product_slug}/${a.slug}`}>
            <Icon name="file" size={18} className="article-list-icon" />
            <span>
              <span className="article-list-title">{a.title}</span>
              {showProduct && <span className="article-list-meta">{a.product_name}</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
