import fs from 'node:fs/promises'
import path from 'node:path'
import { MIME, resolveUpload } from '@/lib/uploads'

export async function GET(_req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const file = resolveUpload((await params).path)
  const type = file && MIME[path.extname(file).slice(1)]
  if (!file || !type) return new Response('Not found', { status: 404 })
  try {
    const data = await fs.readFile(file)
    return new Response(new Uint8Array(data), {
      headers: {
        'Content-Type': type,
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  } catch {
    return new Response('Not found', { status: 404 })
  }
}
