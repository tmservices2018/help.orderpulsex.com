import { NextResponse, type NextRequest } from 'next/server'
import { exec, one } from '@/lib/db'
import { ipHash } from '@/lib/client-ip'
import { NOT_HELPFUL_REASONS } from '@/lib/feedback'


const MAX_PER_HOUR = 6
const MAX_COMMENT = 1000

/** A reader's optional comment after voting on an article. Only admins see these. */
export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null
  if (!body) return NextResponse.json({ error: 'Bad request' }, { status: 400 })

  // Honeypot: a hidden field people never see. Bots that fill it get a quiet "ok".
  if (typeof body.website === 'string' && body.website.trim()) return NextResponse.json({ ok: true })
  // Bots tend to submit instantly; people take at least a couple of seconds to type.
  const elapsed = Date.now() - Number(body.started || 0)
  if (!Number.isFinite(elapsed) || elapsed < 2000) return NextResponse.json({ ok: true })

  const id = Number(body.id)
  const helpful = body.helpful === true
  const reason = typeof body.reason === 'string' && NOT_HELPFUL_REASONS.includes(body.reason) ? body.reason : ''
  const comment = typeof body.comment === 'string' ? body.comment.trim().slice(0, MAX_COMMENT) : ''
  const emailRaw = typeof body.email === 'string' ? body.email.trim().slice(0, 191) : ''
  const email = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(emailRaw) ? emailRaw : ''

  if (!Number.isInteger(id) || id <= 0) return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  if (!comment && !reason) return NextResponse.json({ error: 'Write a comment or choose a reason.' }, { status: 400 })
  if ((comment.match(/https?:\/\//gi) || []).length > 2) {
    return NextResponse.json({ error: 'Please include no more than two links.' }, { status: 400 })
  }
  const article = await one(`SELECT id FROM articles WHERE id = ? AND status = 'published'`, [id])
  if (!article) return NextResponse.json({ error: 'Bad request' }, { status: 400 })

  const ip = ipHash(req.headers)
  const recent = await one<{ n: number }>(
    'SELECT COUNT(*) AS n FROM feedback WHERE ip_hash = ? AND created_at > UTC_TIMESTAMP() - INTERVAL 1 HOUR',
    [ip],
  )
  if ((recent?.n ?? 0) >= MAX_PER_HOUR) {
    return NextResponse.json({ error: 'Thanks, we’ve received several messages from you already. Please try again later.' }, { status: 429 })
  }

  await exec('INSERT INTO feedback (article_id, helpful, reason, comment, email, ip_hash) VALUES (?,?,?,?,?,?)', [
    id, helpful ? 1 : 0, reason, comment, email, ip,
  ])
  return NextResponse.json({ ok: true })
}
