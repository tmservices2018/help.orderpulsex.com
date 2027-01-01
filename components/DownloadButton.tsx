'use client'

import { useEffect, useState } from 'react'
import { relFor } from '@/lib/links'

/** A "Download" button that stays in the corner once the reader scrolls, on every page of a product. */
export function DownloadButton({ href, label, product }: { href: string; label: string; product: string }) {
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const on = () => setShown(window.scrollY > 240)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const file = href.startsWith('/uploads/')
  return (
    <a
      href={href}
      className={`download-fab${shown ? ' shown' : ''}`}
      {...(file ? { download: '' } : { target: '_blank', rel: relFor(href, 'noopener') })}
      aria-label={`${label || 'Download'}: ${product}`}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
      </svg>
      <span>{label || `Download ${product}`}</span>
    </a>
  )
}
