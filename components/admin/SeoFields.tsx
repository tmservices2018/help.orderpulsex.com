'use client'

import { useEffect, useState } from 'react'
import { ImageField } from './ImageField'

type Props = {
  values: { meta_title?: string; meta_description?: string; keywords?: string; og_image?: string }
  /** What search engines see when a field is left empty. */
  fallbackTitle: string
  fallbackDescription: string
  path: string
  /** Automatic share image, shown when no image is chosen. Omit to hide the image picker. */
  autoImage?: string
}

function Count({ n, ok, max }: { n: number; ok: [number, number]; max: number }) {
  const cls = n === 0 ? 'muted' : n >= ok[0] && n <= ok[1] ? 'count-ok' : n > max ? 'count-bad' : 'count-warn'
  return <span className={`char-count ${cls}`}>{n} / {ok[1]}</span>
}

/** SEO title, meta description, keywords and share image, with a live search result preview. */
export function SeoFields({ values, fallbackTitle, fallbackDescription, path, autoImage }: Props) {
  const [title, setTitle] = useState(values.meta_title || '')
  const [desc, setDesc] = useState(values.meta_description || '')
  const shownTitle = title || fallbackTitle
  const shownDesc = desc || fallbackDescription
  const [host, setHost] = useState('help.orderpulsex.com')
  useEffect(() => setHost(window.location.host), [])

  return (
    <div className="seo-fields">
      <div className="serp" aria-label="Search result preview">
        <span className="serp-url">{host}{path.replace(/\//g, ' › ').replace(/^ › /, ' › ')}</span>
        <span className="serp-title">{shownTitle.length > 62 ? shownTitle.slice(0, 60) + '…' : shownTitle}</span>
        <span className="serp-desc">{shownDesc.length > 162 ? shownDesc.slice(0, 158) + '…' : shownDesc}</span>
      </div>
      <div className="field">
        <label htmlFor="meta_title">SEO title <Count n={title.length} ok={[30, 60]} max={65} /></label>
        <input className="input" id="meta_title" name="meta_title" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={200} placeholder={fallbackTitle} />
        <span className="hint">Shown in Google and browser tabs. Aim for 50 to 60 characters with the words people search for.</span>
      </div>
      <div className="field">
        <label htmlFor="meta_description">Meta description <Count n={desc.length} ok={[120, 160]} max={170} /></label>
        <textarea className="textarea" id="meta_description" name="meta_description" value={desc} onChange={(e) => setDesc(e.target.value)} maxLength={300} rows={3} placeholder={fallbackDescription} />
        <span className="hint">The snippet under the title in search results. Aim for 150 to 160 characters.</span>
      </div>
      <div className="field">
        <label htmlFor="keywords">Focus keywords</label>
        <input className="input" id="keywords" name="keywords" defaultValue={values.keywords} maxLength={300} placeholder="e.g. WooCommerce failed payment recovery, recovery email" />
        <span className="hint">Separate with commas.</span>
      </div>
      {autoImage !== undefined && (
        <ImageField name="og_image" defaultValue={values.og_image} label="Share image" fallback={autoImage} hint="Shown when the page is shared on Facebook, LinkedIn, WhatsApp or X. Best at 1200 × 630 pixels. Leave it automatic for a branded image made from the title." />
      )}
    </div>
  )
}
