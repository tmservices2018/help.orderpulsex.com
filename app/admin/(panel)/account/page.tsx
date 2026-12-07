import { ChangePasswordForm } from '@/components/admin/UserForms'
import { requireUser } from '@/lib/auth'

export const metadata = { title: 'My account' }

export default async function AccountPage() {
  const me = await requireUser()
  return (
    <>
      <div className="admin-head"><div><h1>My account</h1><p className="muted" style={{ margin: 0 }}>{me.name} · {me.email}</p></div></div>
      <ChangePasswordForm />
    </>
  )
}
