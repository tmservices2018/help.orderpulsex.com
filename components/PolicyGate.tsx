'use client'

import { useEffect, useRef, useState } from 'react'
import { relFor } from '@/lib/links'

type Props = {
  version: string
  title: string
  text: string
  links: { label: string; href: string }[]
  button: string
  /** Analytics and other scripts from the admin, loaded only after acceptance. */
  headScripts: string
  bodyScripts: string
}

const BOT = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|whatsapp|telegram|lighthouse|headless|preview/i

/** Run script tags given as HTML. Scripts added through innerHTML don't run, so each is rebuilt. */
function run(html: string, target: HTMLElement) {
  if (!html.trim()) return
  const tpl = document.createElement('template')
  tpl.innerHTML = html
  for (const node of Array.from(tpl.content.childNodes)) {
    if (node instanceof HTMLScriptElement) {
      const s = document.createElement('script')
      for (const a of Array.from(node.attributes)) s.setAttribute(a.name, a.value)
      s.text = node.text
      target.appendChild(s)
    } else if (node instanceof Element) {
      target.appendChild(node.cloneNode(true))
    }
  }
}

/** A first-visit notice asking visitors to accept the site policies. Remembered per policy version. */
export function PolicyGate({ version, title, text, links, button, headScripts, bodyScripts }: Props) {
  const [open, setOpen] = useState(false)
  const loaded = useRef(false)
  const btn = useRef<HTMLButtonElement>(null)
  const key = `policy-accepted:${version}`

  function load() {
    if (loaded.current) return
    loaded.current = true
    run(headScripts, document.head)
    run(bodyScripts, document.body)
  }

  useEffect(() => {
    let accepted = false
    try {
      accepted = localStorage.getItem(key) === '1'
    } catch {}
    if (accepted) load()
    else if (!BOT.test(navigator.userAgent)) setOpen(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  useEffect(() => {
    if (!open) return
    document.documentElement.classList.add('gate-open')
    btn.current?.focus()
    const trap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return
      const items = Array.from(document.querySelectorAll<HTMLElement>('.gate a, .gate button'))
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) (e.preventDefault(), last.focus())
      else if (!e.shiftKey && document.activeElement === last) (e.preventDefault(), first.focus())
    }
    document.addEventListener('keydown', trap)
    return () => {
      document.documentElement.classList.remove('gate-open')
      document.removeEventListener('keydown', trap)
    }
  }, [open])

  function accept() {
    try {
      localStorage.setItem(key, '1')
    } catch {}
    setOpen(false)
    load()
  }

  if (!open) return null
  return (
    <div className="gate" role="dialog" aria-modal="true" aria-labelledby="gate-title" aria-describedby="gate-text">
      <div className="gate-card">
        <span className="gate-icon" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" /><path d="M9 12l2 2 4-4" /></svg>
        </span>
        <h2 id="gate-title">{title}</h2>
        <p id="gate-text">{text}</p>
        {links.length > 0 && (
          <ul className="gate-links">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} target="_blank" rel={relFor(l.href, 'noreferrer')}>{l.label} ↗</a></li>
            ))}
          </ul>
        )}
        <button ref={btn} type="button" className="btn btn-primary gate-accept" onClick={accept}>{button}</button>
      </div>
    </div>
  )
}
