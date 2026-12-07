'use client'

import { useActionState } from 'react'
import { submitKeepingValues } from './useKeepValues'
import { changePasswordAction, createUserAction } from '@/lib/admin-actions'

export function CreateUserForm() {
  const [state, action, pending] = useActionState(createUserAction, undefined)
  return (
    <form onSubmit={submitKeepingValues(action)} className="panel panel-pad">
      <h2>Add a team member</h2>
      {state?.error && <div className="alert alert-error" role="alert">{state.error}</div>}
      {state?.ok && <div className="alert alert-ok">{state.ok}</div>}
      <div className="grid-2">
        <div className="field"><label htmlFor="u-name">Name</label><input className="input" id="u-name" name="name" required /></div>
        <div className="field"><label htmlFor="u-email">Email</label><input className="input" id="u-email" name="email" type="email" required /></div>
      </div>
      <div className="grid-2">
        <div className="field">
          <label htmlFor="u-role">Role</label>
          <select className="select" id="u-role" name="role" defaultValue="editor">
            <option value="editor">Editor: writes and organises articles</option>
            <option value="admin">Admin: also manages products and the team</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="u-pass">Temporary password</label>
          <input className="input" id="u-pass" name="password" type="text" minLength={10} required autoComplete="off" />
          <span className="hint">At least 10 characters. Ask them to change it after signing in.</span>
        </div>
      </div>
      <button className="btn btn-primary" disabled={pending}>Add member</button>
    </form>
  )
}

export function ChangePasswordForm() {
  const [state, action, pending] = useActionState(changePasswordAction, undefined)
  return (
    <form onSubmit={submitKeepingValues(action)} className="panel panel-pad" style={{ maxWidth: 520 }}>
      <h2>Change password</h2>
      {state?.error && <div className="alert alert-error" role="alert">{state.error}</div>}
      {state?.ok && <div className="alert alert-ok">{state.ok}</div>}
      <div className="field"><label htmlFor="cur">Current password</label><input className="input" id="cur" name="current" type="password" autoComplete="current-password" required /></div>
      <div className="field"><label htmlFor="new">New password</label><input className="input" id="new" name="next" type="password" minLength={10} autoComplete="new-password" required /></div>
      <div className="field"><label htmlFor="conf">Repeat new password</label><input className="input" id="conf" name="confirm" type="password" minLength={10} autoComplete="new-password" required /></div>
      <button className="btn btn-primary" disabled={pending}>Change password</button>
    </form>
  )
}
