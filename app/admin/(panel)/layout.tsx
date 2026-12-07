import Link from 'next/link'
import { LogoMark } from '@/components/Logo'
import { AdminNav } from '@/components/admin/AdminNav'
import { requireUser } from '@/lib/auth'
import { logoutAction } from '@/lib/admin-actions'

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser()
  return (
    <div className="admin">
      <aside className="admin-side">
        <Link href="/admin" className="brand">
          <LogoMark size={28} />
          <span className="brand-name">Help admin</span>
        </Link>
        <AdminNav isAdmin={user.role === 'admin'} />
        <div className="admin-side-foot">
          <a href="/" target="_blank" rel="noreferrer">View help centre ↗</a>
          <span>{user.name} · {user.role}</span>
          <form action={logoutAction}><button>Sign out</button></form>
        </div>
      </aside>
      <div className="admin-main">{children}</div>
    </div>
  )
}
