import 'server-only'
import crypto from 'node:crypto'
import bcrypt from 'bcryptjs'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { exec, one } from './db'

export const SESSION_COOKIE = 'help_admin'
const SESSION_DAYS = 14

export type User = { id: number; email: string; name: string; role: 'admin' | 'editor' }

let dummy: string | undefined
const dummyHash = () => (dummy ??= bcrypt.hashSync('not-a-real-password', 12))

const hashToken = (t: string) => crypto.createHash('sha256').update(t).digest('hex')

export async function verifyLogin(email: string, password: string): Promise<User | null> {
  const row = await one<User & { password_hash: string }>('SELECT * FROM users WHERE email = ?', [email.trim().toLowerCase()])
  // Compare against a dummy hash when the user does not exist, so timing does not reveal valid emails.
  const ok = await bcrypt.compare(password, row?.password_hash ?? dummyHash())
  if (!row || !ok) return null
  await exec('UPDATE users SET last_login_at = UTC_TIMESTAMP() WHERE id = ?', [row.id])
  return { id: row.id, email: row.email, name: row.name, role: row.role }
}

export async function startSession(userId: number) {
  const token = crypto.randomBytes(32).toString('base64url')
  const expires = new Date(Date.now() + SESSION_DAYS * 864e5)
  await exec('DELETE FROM sessions WHERE expires_at < UTC_TIMESTAMP()')
  await exec(`INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, UTC_TIMESTAMP() + INTERVAL ${SESSION_DAYS} DAY)`, [hashToken(token), userId])
  const jar = await cookies()
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production' && process.env.INSECURE_COOKIES !== 'true',
    path: '/',
    expires,
  })
}

export async function endSession() {
  const jar = await cookies()
  const token = jar.get(SESSION_COOKIE)?.value
  if (token) await exec('DELETE FROM sessions WHERE token_hash = ?', [hashToken(token)])
  jar.delete(SESSION_COOKIE)
}

export async function currentTokenHash(): Promise<string> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value
  return token ? hashToken(token) : ''
}

export async function currentUser(): Promise<User | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value
  if (!token) return null
  const row = await one<User>(
    `SELECT u.id, u.email, u.name, u.role FROM sessions s JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = ? AND s.expires_at > UTC_TIMESTAMP()`,
    [hashToken(token)],
  )
  return row ?? null
}

/** Use at the top of every admin page and server action. */
export async function requireUser(role?: 'admin'): Promise<User> {
  const user = await currentUser()
  if (!user) redirect('/admin/login')
  if (role === 'admin' && user.role !== 'admin') redirect('/admin?error=forbidden')
  return user
}

export function hashPassword(pw: string) {
  return bcrypt.hash(pw, 12)
}

// Basic in-memory brake on password guessing: 8 failed tries per 15 minutes per IP.
const attempts = new Map<string, { n: number; until: number }>()
export function loginAllowed(ip: string): boolean {
  const a = attempts.get(ip)
  return !a || a.until < Date.now() || a.n < 8
}
export function noteFailedLogin(ip: string) {
  const a = attempts.get(ip)
  if (!a || a.until < Date.now()) attempts.set(ip, { n: 1, until: Date.now() + 15 * 60e3 })
  else a.n++
}
export function clearFailedLogins(ip: string) {
  attempts.delete(ip)
}
