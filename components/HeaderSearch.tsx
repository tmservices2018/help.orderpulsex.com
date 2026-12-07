'use client'

import { usePathname } from 'next/navigation'
import { SearchBox } from './SearchBox'

/** The header search, hidden on pages that already have a large search box. */
export function HeaderSearch() {
  const path = usePathname()
  if (path === '/' || path === '/search') return <div className="header-search header-search-empty" />
  return (
    <div className="header-search">
      <SearchBox variant="header" />
    </div>
  )
}
