import { NextResponse, type NextRequest } from 'next/server'
import { recordFeedback, recordView } from '@/lib/content'

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as { id?: unknown; event?: unknown } | null
  const id = Number(body?.id)
  if (!Number.isInteger(id) || id <= 0) return NextResponse.json({ ok: false }, { status: 400 })
  if (body?.event === 'view') await recordView(id)
  else if (body?.event === 'helpful') await recordFeedback(id, true)
  else if (body?.event === 'not_helpful') await recordFeedback(id, false)
  else return NextResponse.json({ ok: false }, { status: 400 })
  return NextResponse.json({ ok: true })
}
