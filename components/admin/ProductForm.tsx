'use client'

import { useActionState } from 'react'
import { submitKeepingValues } from './useKeepValues'
import { saveProductAction } from '@/lib/admin-actions'

export type ProductInput = {
  id?: number; name: string; slug: string; tagline: string; description: string; platform: string; accent: string
  status: string; website_url: string; sort: number
}

export function ProductForm({ product, saved }: { product: ProductInput; saved?: boolean }) {
  const [state, action, pending] = useActionState(saveProductAction, undefined)
  return (
    <form onSubmit={submitKeepingValues(action)} className="panel panel-pad">
      {state?.error && <div className="alert alert-error" role="alert">{state.error}</div>}
      {!state?.error && saved && <div className="alert alert-ok">Product saved.</div>}
      <input type="hidden" name="id" value={product.id ?? ''} />
      <div className="grid-2">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input className="input" id="name" name="name" defaultValue={product.name} required placeholder="e.g. ReachX" />
        </div>
        <div className="field">
          <label htmlFor="slug">URL</label>
          <input className="input" id="slug" name="slug" defaultValue={product.slug} placeholder="Made from the name if left empty" />
          <span className="hint">help.orderpulsex.com/<b>{product.slug || 'url'}</b>. Changing it breaks existing links.</span>
        </div>
      </div>
      <div className="field">
        <label htmlFor="tagline">Tagline</label>
        <input className="input" id="tagline" name="tagline" defaultValue={product.tagline} maxLength={160} placeholder="One line, shown on the product card" />
      </div>
      <div className="field">
        <label htmlFor="description">Description</label>
        <textarea className="textarea" id="description" name="description" defaultValue={product.description} maxLength={400} placeholder="Shown at the top of the product’s help page" />
      </div>
      <div className="grid-2">
        <div className="field">
          <label htmlFor="platform">Platform label</label>
          <input className="input" id="platform" name="platform" defaultValue={product.platform} placeholder="e.g. WooCommerce plugin" />
        </div>
        <div className="field">
          <label htmlFor="website_url">Product page on orderpulsex.com</label>
          <input className="input" id="website_url" name="website_url" type="url" defaultValue={product.website_url} placeholder="https://orderpulsex.com/plugins/…" />
        </div>
      </div>
      <div className="grid-2">
        <div className="field">
          <label htmlFor="status">Visibility</label>
          <select className="select" id="status" name="status" defaultValue={product.status}>
            <option value="live">Live</option>
            <option value="coming_soon">Coming soon (shown with a badge)</option>
            <option value="hidden">Hidden from the help centre</option>
          </select>
        </div>
        <div className="grid-2">
          <div className="field">
            <label htmlFor="accent">Colour</label>
            <input className="input" id="accent" name="accent" type="color" defaultValue={product.accent} style={{ height: 42, padding: 4 }} />
          </div>
          <div className="field">
            <label htmlFor="sort">Order</label>
            <input className="input" id="sort" name="sort" type="number" defaultValue={product.sort} />
          </div>
        </div>
      </div>
      <button className="btn btn-primary" disabled={pending}>{pending ? 'Saving…' : product.id ? 'Save product' : 'Create product'}</button>
    </form>
  )
}
