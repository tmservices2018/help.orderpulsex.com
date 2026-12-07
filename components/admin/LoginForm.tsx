'use client'

import { useActionState } from 'react'
import { submitKeepingValues } from './useKeepValues'
import { loginAction } from '@/lib/admin-actions'

export function LoginForm({ next }: { next?: string }) {
  const [state, action, pending] = useActionState(loginAction, undefined)
  return (
    <form onSubmit={submitKeepingValues(action)}>
      {state?.error && <div className="alert alert-error" role="alert">{state.error}</div>}
      <input type="hidden" name="next" value={next || ''} />
      <div className="field">
        <label htmlFor="email">Email</label>
        <input className="input" id="email" name="email" type="email" autoComplete="username" required autoFocus />
      </div>
      <div className="field">
        <label htmlFor="password">Password</label>
        <input className="input" id="password" name="password" type="password" autoComplete="current-password" required />
      </div>
      <button className="btn btn-primary" disabled={pending}>{pending ? 'Signing in…' : 'Sign in'}</button>
    </form>
  )
}
