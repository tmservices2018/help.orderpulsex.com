'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Icon } from '../Icon'

const ITEMS = [
  { href: '/admin', label: 'Dashboard', icon: 'chart', exact: true },
  { href: '/admin/articles', label: 'Articles', icon: 'file' },
  { href: '/admin/products', label: 'Products & categories', icon: 'book' },
  { href: '/admin/users', label: 'Team', icon: 'users', admin: true },
  { href: '/admin/account', label: 'My account', icon: 'settings' },
]

export function AdminNav({ isAdmin }: { isAdmin: boolean }) {
  const path = usePathname()
  return (
    <nav aria-label="Admin">
      {ITEMS.filter((i) => !i.admin || isAdmin).map((i) => {
        const active = i.exact ? path === i.href : path.startsWith(i.href)
        return (
          <Link key={i.href} href={i.href} className={active ? 'active' : ''}>
            <Icon name={i.icon} size={18} /> {i.label}
          </Link>
        )
      })}
    </nav>
  )
}
