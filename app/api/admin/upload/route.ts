import { NextResponse, type NextRequest } from 'next/server'
import { currentUser } from '@/lib/auth'
import { MAX_UPLOAD_BYTES, MAX_ZIP_BYTES, saveUpload } from '@/lib/uploads'

export async function POST(req: NextRequest) {
  const user = await currentUser()
  if (!user) return NextResponse.json({ error: 'Please log in again.' }, { status: 401 })
  // Same-origin check: only the admin page itself may upload.
  const origin = req.headers.get('origin')
  if (origin && new URL(origin).host !== req.headers.get('host')) {
    return NextResponse.json({ error: 'Bad origin' }, { status: 403 })
  }
  const form = await req.formData().catch(() => null)
  const file = form?.get('file')
  if (!(file instanceof File)) return NextResponse.json({ error: 'No file received.' }, { status: 400 })
  const kind = form?.get('kind') === 'zip' ? 'zip' : 'image'
  if (kind === 'zip' && user.role !== 'admin') return NextResponse.json({ error: 'Only admins can upload plugin files.' }, { status: 403 })
  if (kind === 'image' && file.size > MAX_UPLOAD_BYTES) return NextResponse.json({ error: 'Images must be 5 MB or smaller.' }, { status: 413 })
  if (kind === 'zip' && file.size > MAX_ZIP_BYTES) return NextResponse.json({ error: 'Plugin files must be 50 MB or smaller.' }, { status: 413 })
  try {
    const url = await saveUpload(Buffer.from(await file.arrayBuffer()), kind, file.name)
    return NextResponse.json({ url })
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 415 })
  }
}
