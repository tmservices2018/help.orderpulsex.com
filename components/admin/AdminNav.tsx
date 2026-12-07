'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Icon } from '../Icon'

const ITEMS = [
  { href: '/admin', label: 'Dashboard', icon: 'chart', exact: true },
  { href: '/admin/articles', label: 'Articles', icon: 'file' },
  { href: '/admin/feedback', label: 'Feedback', icon: 'chat' },
  { href: '/admin/products', label: 'Products & categories', icon: 'book' },
  { href: '/admin/built-in', label: 'Built-in articles', icon: 'rocket', admin: true },
  { href: '/admin/settings', label: 'SEO & scripts', icon: 'globe', admin: true },
  { href: '/admin/users', label: 'Team', icon: 'users', admin: true },
  { href: '/admin/account', label: 'My account', icon: 'settings' },
]

export function AdminNav({ isAdmin, newFeedback = 0 }: { isAdmin: boolean; newFeedback?: number }) {
  const path = usePathname()
  return (
    <nav aria-label="Admin">
      {ITEMS.filter((i) => !i.admin || isAdmin).map((i) => {
        const active = i.exact ? path === i.href : path.startsWith(i.href)
        return (
          <Link key={i.href} href={i.href} className={active ? 'active' : ''}>
            <Icon name={i.icon} size={18} /> {i.label}
            {i.href === '/admin/feedback' && newFeedback > 0 && <span className="badge" aria-label={`${newFeedback} new`}>{newFeedback}</span>}
          </Link>
        )
      })}
    </nav>
  )
}
