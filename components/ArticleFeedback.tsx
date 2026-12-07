'use client'

import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon'
import { NOT_HELPFUL_REASONS } from '@/lib/feedback'

type Stage = 'ask' | 'comment' | 'sending' | 'done'

export function ArticleFeedback({ id }: { id: number }) {
  const [stage, setStage] = useState<Stage>('ask')
  const [helpful, setHelpful] = useState<boolean | null>(null)
  const [reason, setReason] = useState('')
  const [comment, setComment] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const started = useRef(0)
  const box = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    // Count one view per article per browser session.
    const key = `viewed:${id}`
    if (!sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, '1')
      track('view')
    }
    // Someone who already voted on this article sees the thank-you, not the question.
    if (localStorage.getItem(`voted:${id}`)) setStage('done')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  function track(event: string) {
    fetch('/api/track', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id, event }) }).catch(() => {})
  }

  function vote(yes: boolean) {
    setHelpful(yes)
    setStage('comment')
    started.current = Date.now()
    localStorage.setItem(`voted:${id}`, yes ? 'yes' : 'no')
    track(yes ? 'helpful' : 'not_helpful')
    setTimeout(() => box.current?.focus(), 50)
  }

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!comment.trim() && !reason) {
      setError(helpful ? 'Write a comment, or choose “No thanks”.' : 'Choose a reason or write a comment.')
      return
    }
    setError('')
    setStage('sending')
    const website = (new FormData(e.currentTarget).get('website') as string) || ''
    const res = await fetch('/api/feedback', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id, helpful, reason, comment, email, website, started: started.current }),
    }).catch(() => null)
    if (!res || !res.ok) {
      const data = (await res?.json().catch(() => null)) as { error?: string } | null
      setError(data?.error || 'Sorry, that didn’t send. Please try again.')
      setStage('comment')
      return
    }
    setStage('done')
  }

  if (stage === 'ask') {
    return (
      <div className="feedback" aria-live="polite">
        <span>Was this article helpful?</span>
        <div className="feedback-buttons">
          <button type="button" className="btn btn-sm" onClick={() => vote(true)}><Icon name="thumbUp" size={16} /> Yes</button>
          <button type="button" className="btn btn-sm" onClick={() => vote(false)}><Icon name="thumbDown" size={16} /> No</button>
        </div>
      </div>
    )
  }

  if (stage === 'done') {
    return (
      <div className="feedback feedback-done" aria-live="polite">
        <span><Icon name="check" size={18} /> Thanks for your feedback. It helps us improve these guides.</span>
      </div>
    )
  }

  return (
    <form className="feedback feedback-form" onSubmit={send} aria-live="polite">
      <div className="feedback-form-head">
        <strong>{helpful ? 'Glad it helped. Anything we could make clearer?' : 'Sorry about that. What went wrong?'}</strong>
        <span className="muted small">Optional. Your comment goes to our team and is not published.</span>
      </div>
      {!helpful && (
        <div className="feedback-reasons" role="radiogroup" aria-label="Reason">
          {NOT_HELPFUL_REASONS.map((r) => (
            <button
              type="button"
              key={r}
              role="radio"
              aria-checked={reason === r}
              className={`chip${reason === r ? ' on' : ''}`}
              onClick={() => setReason(reason === r ? '' : r)}
            >
              {r}
            </button>
          ))}
        </div>
      )}
      <textarea
        ref={box}
        className="textarea"
        rows={3}
        maxLength={1000}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder={helpful ? 'Your suggestion' : 'What were you trying to do? What was missing?'}
        aria-label="Comment"
      />
      <input
        className="input"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email, if you’d like a reply (optional)"
        aria-label="Email (optional)"
        autoComplete="email"
      />
      {/* Hidden from people; bots that fill it are ignored. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      {error && <p className="feedback-error" role="alert">{error}</p>}
      <div className="feedback-actions">
        <button type="button" className="btn btn-sm" onClick={() => setStage('done')}>No thanks</button>
        <button className="btn btn-sm btn-primary" disabled={stage === 'sending'}>{stage === 'sending' ? 'Sending…' : 'Send feedback'}</button>
      </div>
    </form>
  )
}
