'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Icon } from './Icon'
import { useFeatures } from './Features'
import { useVoiceInput } from './useVoiceInput'

type Hit = { id: number; title: string; slug: string; product_slug: string; product_name: string; category_name: string | null; snippet: string }

export function SearchBox({
  variant = 'header',
  product,
  productName,
  initial = '',
  autoFocus = false,
}: {
  variant?: 'hero' | 'header' | 'page'
  product?: string
  productName?: string
  initial?: string
  autoFocus?: boolean
}) {
  const router = useRouter()
  const [q, setQ] = useState(initial)
  const [hits, setHits] = useState<Hit[]>([])
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const [loading, setLoading] = useState(false)
  const listId = useId()
  const wrap = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const { voiceSearch } = useFeatures()
  const voice = useVoiceInput((text, final) => {
    setQ(text)
    setOpen(true)
    if (final && text) {
      setOpen(false)
      const params = new URLSearchParams({ q: text })
      if (product) params.set('product', product)
      router.push(`/search?${params}`)
    }
  })
  const showMic = voiceSearch && voice.supported

  useEffect(() => {
    const term = q.trim()
    if (term.length < 2) {
      setHits([])
      return
    }
    const ctrl = new AbortController()
    setLoading(true)
    const t = setTimeout(() => {
      const params = new URLSearchParams({ q: term, limit: '6' })
      if (product) params.set('product', product)
      fetch(`/api/search?${params}`, { signal: ctrl.signal })
        .then((r) => r.json())
        .then((d: { results: Hit[] }) => {
          setHits(d.results)
          setActive(-1)
          setLoading(false)
        })
        .catch(() => {})
    }, 140)
    return () => {
      clearTimeout(t)
      ctrl.abort()
    }
  }, [q, product])

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      // "/" focuses search from anywhere, like most knowledge bases.
      if (e.key === '/' && variant !== 'page' && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
        if (variant === 'hero' || !document.querySelector('.search-hero')) {
          e.preventDefault()
          input.current?.focus()
        }
      }
    }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [variant])

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (active >= 0 && hits[active]) {
      go(hits[active])
      return
    }
    seeAll()
  }

  function seeAll() {
    const term = q.trim()
    if (!term) return
    setOpen(false)
    const params = new URLSearchParams({ q: term })
    if (product) params.set('product', product)
    router.push(`/search?${params}`)
  }

  function go(h: Hit) {
    setOpen(false)
    router.push(`/${h.product_slug}/${h.slug}`)
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (!open || !hits.length) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((a) => (a + 1) % hits.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => (a <= 0 ? hits.length - 1 : a - 1))
    } else if (e.key === 'Escape') {
      setOpen(false)
    }
  }

  const showPanel = open && variant !== 'page' && q.trim().length >= 2
  const placeholder = productName ? `Search ${productName} help` : variant === 'hero' ? 'Search for articles, e.g. “recovery email”' : 'Search help articles'

  return (
    <div ref={wrap} className={`search search-${variant}`}>
      <form role="search" onSubmit={submit}>
        <Icon name="search" size={variant === 'hero' ? 22 : 18} className="search-icon" />
        <input
          ref={input}
          type="search"
          value={q}
          autoFocus={autoFocus}
          onChange={(e) => {
            setQ(e.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          aria-label="Search the help centre"
          role="combobox"
          aria-expanded={showPanel}
          aria-controls={listId}
          aria-autocomplete="list"
          autoComplete="off"
        />
        {showMic && (
          <button
            type="button"
            className={`search-mic${voice.listening ? ' listening' : ''}`}
            onClick={() => (voice.listening ? voice.stop() : voice.start())}
            aria-label={voice.listening ? 'Stop listening' : 'Search by voice'}
            title={voice.listening ? 'Listening… click to stop' : 'Search by voice'}
            aria-pressed={voice.listening}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="9" y="3" width="6" height="11" rx="3" />
              <path d="M5 11a7 7 0 0 0 14 0M12 18v3M8.5 21h7" />
            </svg>
          </button>
        )}
        {variant !== 'header' && <button type="submit" className="search-submit">Search</button>}
        {variant === 'header' && <kbd className="search-kbd" aria-hidden="true">/</kbd>}
      </form>
      {(voice.listening || voice.error) && (
        <p className="search-voice-status" role="status">{voice.listening ? 'Listening… say what you’re looking for' : voice.error}</p>
      )}
      {showPanel && !voice.listening && (
        <div className="search-panel" id={listId} role="listbox">
          {hits.length === 0 && !loading && <div className="search-empty">No articles match “{q.trim()}”. Press Enter to search everything.</div>}
          {hits.map((h, i) => (
            <a
              key={h.id}
              role="option"
              aria-selected={i === active}
              className={`search-hit${i === active ? ' active' : ''}`}
              href={`/${h.product_slug}/${h.slug}`}
              onMouseEnter={() => setActive(i)}
              onClick={(e) => {
                e.preventDefault()
                go(h)
              }}
            >
              <span className="search-hit-title">{h.title}</span>
              <span className="search-hit-meta">
                {h.product_name}
                {h.category_name ? ` · ${h.category_name}` : ''}
              </span>
              <span className="search-hit-snippet" dangerouslySetInnerHTML={{ __html: h.snippet }} />
            </a>
          ))}
          {hits.length > 0 && (
            <button type="button" className="search-all" onClick={seeAll}>
              See all results for “{q.trim()}” <Icon name="arrow" size={14} />
            </button>
          )}
        </div>
      )}
    </div>
  )
}
