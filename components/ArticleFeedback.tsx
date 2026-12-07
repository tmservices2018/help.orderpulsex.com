'use client'

import { useEffect, useState } from 'react'
import { Icon } from './Icon'

export function ArticleFeedback({ id }: { id: number }) {
  const [sent, setSent] = useState<null | boolean>(null)

  useEffect(() => {
    // Count one view per article per browser session.
    const key = `viewed:${id}`
    if (sessionStorage.getItem(key)) return
    sessionStorage.setItem(key, '1')
    fetch('/api/track', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id, event: 'view' }) }).catch(() => {})
  }, [id])

  function vote(helpful: boolean) {
    setSent(helpful)
    fetch('/api/track', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id, event: helpful ? 'helpful' : 'not_helpful' }),
    }).catch(() => {})
  }

  return (
    <div className="feedback" aria-live="polite">
      {sent === null ? (
        <>
          <span>Was this article helpful?</span>
          <div className="feedback-buttons">
            <button type="button" className="btn btn-sm" onClick={() => vote(true)}><Icon name="thumbUp" size={16} /> Yes</button>
            <button type="button" className="btn btn-sm" onClick={() => vote(false)}><Icon name="thumbDown" size={16} /> No</button>
          </div>
        </>
      ) : sent ? (
        <span><Icon name="check" size={16} /> Thanks for letting us know.</span>
      ) : (
        <span>Thanks. Sorry this didn’t help. <a href="mailto:support@orderpulsex.com">Email support</a> and we’ll sort it out.</span>
      )}
    </div>
  )
}
