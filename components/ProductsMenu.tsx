'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

type Item = { id: number; slug: string; name: string; tagline: string; accent: string }

/**
 * Header "Products" dropdown. Opens on hover (mouse) or click/tap, and closes on
 * outside click, Escape, leaving it with the mouse, or picking a product.
 */
export function ProductsMenu({ products }: { products: Item[] }) {
  const [open, setOpen] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  // A mouse click right after hover-open would otherwise toggle the menu shut again.
  const hoverOpened = useRef(false)
  const path = usePathname()

  useEffect(() => setOpen(false), [path])

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        button.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const cancelClose = () => {
    if (timer.current) clearTimeout(timer.current)
    timer.current = null
  }
  const closeSoon = () => {
    cancelClose()
    timer.current = setTimeout(() => setOpen(false), 250)
  }
  // Hover only applies to a real mouse, so touch screens use tap to open and close.
  const isMouse = (e: React.PointerEvent) => e.pointerType === 'mouse'

  return (
    <div
      ref={wrap}
      className={`products-menu${open ? ' open' : ''}`}
      onPointerEnter={(e) => {
        if (!isMouse(e)) return
        cancelClose()
        if (!open) hoverOpened.current = true
        setOpen(true)
      }}
      onPointerLeave={(e) => {
        if (!isMouse(e)) return
        hoverOpened.current = false
        closeSoon()
      }}
      onBlur={(e) => {
        if (!wrap.current?.contains(e.relatedTarget as Node)) setOpen(false)
      }}
    >
      <button
        ref={button}
        type="button"
        className="products-menu-button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => {
          if (hoverOpened.current) {
            hoverOpened.current = false
            return
          }
          setOpen((o) => !o)
        }}
      >
        Products
      </button>
      {open && (
        <div className="products-menu-panel">
          {products.map((p) => (
            <Link key={p.id} href={`/${p.slug}`} className="products-menu-item" onClick={() => setOpen(false)}>
              <span className="dot" style={{ background: p.accent }} />
              <span>
                <strong>{p.name}</strong>
                <small>{p.tagline}</small>
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
