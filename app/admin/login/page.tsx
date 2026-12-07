import { redirect } from 'next/navigation'
import { LogoMark } from '@/components/Logo'
import { LoginForm } from '@/components/admin/LoginForm'
import { currentUser } from '@/lib/auth'
import { one } from '@/lib/db'

export const metadata = { title: 'Sign in' }

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  if (await currentUser()) redirect('/admin')
  const noUsers = (await one<{ n: number }>('SELECT COUNT(*) AS n FROM users'))?.n === 0
  const { next } = await searchParams
  return (
    <div className="login">
      <div className="login-card">
        <div className="brand">
          <LogoMark size={30} />
          <span className="brand-name">OrderPulseX <span className="brand-sub" style={{ color: 'var(--muted)' }}>Help admin</span></span>
        </div>
        <h1>Sign in</h1>
        <p className="muted" style={{ marginTop: 0 }}>Manage help articles, products and categories.</p>
        {noUsers && (
          <div className="alert alert-error">
            No admin account exists yet. Set <code>ADMIN_EMAIL</code> and <code>ADMIN_PASSWORD</code> in the server’s <code>.env</code> and restart, or run <code>npm run create-admin</code>.
          </div>
        )}
        <LoginForm next={next} />
      </div>
    </div>
  )
}
