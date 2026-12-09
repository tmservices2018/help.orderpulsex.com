'use client'

import { useRef, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { addProductImagesAction, saveProductImageAction } from '@/lib/admin-actions'

type Img = { id: number; url: string; alt: string; caption: string }

/** Screenshots for the product page slider. The slider is hidden when there are none. */
export function ProductImages({ productId, images }: { productId: number; images: Img[] }) {
  const router = useRouter()
  const file = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [, start] = useTransition()

  async function upload(files: FileList) {
    setBusy(true)
    setError('')
    const urls: string[] = []
    for (const f of Array.from(files)) {
      const body = new FormData()
      body.append('file', f)
      const res = await fetch('/api/admin/upload', { method: 'POST', body }).catch(() => null)
      const data = res ? await res.json().catch(() => ({})) : {}
      if (data.url) urls.push(data.url)
      else setError(`${f.name}: ${data.error || 'upload failed'}`)
    }
    if (urls.length) await addProductImagesAction(productId, urls)
    setBusy(false)
    if (file.current) file.current.value = ''
    start(() => router.refresh())
  }

  return (
    <div className="panel" id="images" style={{ marginTop: 18 }}>
      <div className="panel-pad" style={{ paddingBottom: 0 }}>
        <div className="admin-head" style={{ marginBottom: 8 }}>
          <div>
            <h2 style={{ margin: 0 }}>Product images</h2>
            <p className="muted small" style={{ margin: '4px 0 0' }}>Shown as a slider on the product’s help page. With no images, the slider is hidden. Best at 1600 × 900 pixels (16:9).</p>
          </div>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => file.current?.click()} disabled={busy}>{busy ? 'Uploading…' : 'Add images'}</button>
          <input ref={file} type="file" accept="image/png,image/jpeg,image/webp" multiple hidden onChange={(e) => e.target.files?.length && upload(e.target.files)} />
        </div>
        {error && <div className="alert alert-error">{error}</div>}
      </div>
      {images.length === 0 ? (
        <p className="panel-pad muted small" style={{ margin: 0 }}>No images yet.</p>
      ) : (
        <ul className="image-admin-list">
          {images.map((img, i) => (
            <li key={img.id}>
              <img src={img.url} alt="" />
              <form action={saveProductImageAction} className="image-admin-form">
                <input type="hidden" name="id" value={img.id} />
                <input type="hidden" name="product_id" value={productId} />
                <input className="input input-sm" name="alt" defaultValue={img.alt} placeholder="Describe the image (for screen readers and SEO)" aria-label="Alt text" />
                <input className="input input-sm" name="caption" defaultValue={img.caption} placeholder="Caption (optional)" aria-label="Caption" />
                <div className="image-admin-actions">
                  <button className="btn btn-sm" name="intent" value="save">Save</button>
                  <button className="btn btn-sm" name="intent" value="up" disabled={i === 0} aria-label="Move earlier">↑</button>
                  <button className="btn btn-sm" name="intent" value="down" disabled={i === images.length - 1} aria-label="Move later">↓</button>
                  <button className="btn btn-sm btn-danger" name="intent" value="delete">Remove</button>
                </div>
              </form>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
