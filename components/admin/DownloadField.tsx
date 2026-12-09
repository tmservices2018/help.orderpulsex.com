'use client'

import { useRef, useState } from 'react'

/** The plugin download behind the sticky "Download" button: an uploaded .zip or a link such as the WordPress.org page. */
export function DownloadField({ url: initial, label }: { url: string; label: string }) {
  const [url, setUrl] = useState(initial)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const file = useRef<HTMLInputElement>(null)

  async function upload(f: File) {
    setBusy(true)
    setError('')
    const body = new FormData()
    body.append('file', f)
    body.append('kind', 'zip')
    const res = await fetch('/api/admin/upload', { method: 'POST', body }).catch(() => null)
    const data = res ? await res.json().catch(() => ({ error: res.status === 413 ? 'The file is too large for the server.' : 'Upload failed.' })) : { error: 'Upload failed. Check your connection.' }
    setBusy(false)
    if (data.url) setUrl(data.url)
    else setError(data.error || 'Upload failed.')
  }

  return (
    <fieldset className="download-field">
      <legend>Plugin download</legend>
      <p className="muted small">Shows a “Download” button that stays on screen on this product’s help pages. Leave it empty to hide the button.</p>
      <div className="grid-2">
        <div className="field">
          <label htmlFor="download_url">File or link</label>
          <div className="input-row">
            <input className="input" id="download_url" name="download_url" value={url} onChange={(e) => setUrl(e.target.value.trim())} placeholder="https://wordpress.org/plugins/… or upload a .zip" />
            <button type="button" className="btn btn-sm" onClick={() => file.current?.click()} disabled={busy}>{busy ? 'Uploading…' : 'Upload .zip'}</button>
            <input ref={file} type="file" accept=".zip,application/zip" hidden onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
          </div>
          {error && <span className="hint error-text">{error}</span>}
          {url.startsWith('/uploads/') && <span className="hint">Uploaded: <a href={url}>{url.split('/').pop()}</a></span>}
        </div>
        <div className="field">
          <label htmlFor="download_label">Button text</label>
          <input className="input" id="download_label" name="download_label" defaultValue={label} maxLength={80} placeholder="Download free plugin" />
        </div>
      </div>
    </fieldset>
  )
}
