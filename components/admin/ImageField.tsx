'use client'

import { useRef, useState } from 'react'

/** An image picked by upload or by address, with a 1200×630 preview. Stores the address in a hidden input. */
export function ImageField({ name, defaultValue = '', label, hint, fallback }: { name: string; defaultValue?: string; label: string; hint?: string; fallback?: string }) {
  const [url, setUrl] = useState(defaultValue)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const file = useRef<HTMLInputElement>(null)

  async function upload(f: File) {
    setBusy(true)
    setError('')
    const body = new FormData()
    body.append('file', f)
    const res = await fetch('/api/admin/upload', { method: 'POST', body }).catch(() => null)
    const data = res ? await res.json().catch(() => ({})) : { error: 'Upload failed. Check your connection.' }
    setBusy(false)
    if (data.url) setUrl(data.url)
    else setError(data.error || 'Upload failed.')
  }

  const shown = url || fallback
  return (
    <div className="field image-field">
      <span className="label">{label}</span>
      <input type="hidden" name={name} value={url} />
      <div className="image-field-preview">
        {shown ? <img src={shown} alt="" /> : <span className="muted small">No image</span>}
        {!url && fallback && <span className="image-field-tag">Automatic</span>}
      </div>
      <div className="image-field-actions">
        <button type="button" className="btn btn-sm" onClick={() => file.current?.click()} disabled={busy}>{busy ? 'Uploading…' : url ? 'Replace' : 'Upload image'}</button>
        {url && <button type="button" className="btn btn-sm" onClick={() => setUrl('')}>Use automatic</button>}
        <input ref={file} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
      </div>
      <input className="input input-sm" value={url} onChange={(e) => setUrl(e.target.value.trim())} placeholder="…or paste an https:// image address" aria-label={`${label} address`} />
      {error && <span className="hint error-text">{error}</span>}
      {hint && <span className="hint">{hint}</span>}
    </div>
  )
}
