import { CreateUserForm } from '@/components/admin/UserForms'
import { requireUser } from '@/lib/auth'
import { q } from '@/lib/db'
import { deleteUserAction } from '@/lib/admin-actions'
import { formatDate } from '@/lib/site'

export const metadata = { title: 'Team' }

export default async function UsersPage({ searchParams }: { searchParams: Promise<{ msg?: string; error?: string }> }) {
  const me = await requireUser('admin')
  const sp = await searchParams
  const users = await q<{ id: number; name: string; email: string; role: string; last_login_at: string | null }>(
    'SELECT id, name, email, role, last_login_at FROM users ORDER BY role, name',
  )
  return (
    <>
      <div className="admin-head"><h1>Team</h1></div>
      {sp.msg === 'deleted' && <div className="alert alert-ok">Team member removed.</div>}
      {sp.error === 'self' && <div className="alert alert-error">You can’t remove your own account.</div>}
      <div className="panel">
        <table className="table">
          <thead><tr><th>Name</th><th>Role</th><th>Last sign-in</th><th /></tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td className="title-cell"><b>{u.name}</b><span className="sub">{u.email}</span></td>
                <td>{u.role === 'admin' ? 'Admin' : 'Editor'}</td>
                <td className="muted">{u.last_login_at ? formatDate(u.last_login_at) : 'Never'}</td>
                <td className="row-actions">
                  {u.id !== me.id && (
                    <form action={deleteUserAction}>
                      <input type="hidden" name="id" value={u.id} />
                      <button className="btn btn-sm btn-danger">Remove</button>
                    </form>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ marginTop: 18 }}><CreateUserForm /></div>
    </>
  )
}
