import Link from 'next/link'
import { LogoMark } from '@/components/Logo'
import { AdminNav } from '@/components/admin/AdminNav'
import { ThemeToggle } from '@/components/ThemeToggle'
import { requireUser } from '@/lib/auth'
import { logoutAction } from '@/lib/admin-actions'
import { one } from '@/lib/db'

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser()
  const fb = await one<{ n: number }>("SELECT COUNT(*) AS n FROM feedback WHERE status = 'new'")
  return (
    <div className="admin">
      <aside className="admin-side">
        <Link href="/admin" className="brand">
          <LogoMark size={28} />
          <span className="brand-name">Help admin</span>
        </Link>
        <AdminNav isAdmin={user.role === 'admin'} newFeedback={fb?.n ?? 0} />
        <div className="admin-side-foot">
          <a href="/" target="_blank" rel="noreferrer">View help centre ↗</a>
          <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>{user.name} · {user.role} <ThemeToggle /></span>
          <form action={logoutAction}><button>Sign out</button></form>
        </div>
      </aside>
      <div className="admin-main">{children}</div>
    </div>
  )
}
