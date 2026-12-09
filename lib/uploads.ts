import 'server-only'
import crypto from 'node:crypto'
import fs from 'node:fs/promises'
import path from 'node:path'

/** Uploaded images live outside the app folder (DATA_DIR) so deploys never touch them. */
export const UPLOAD_DIR = path.join(path.resolve(/*turbopackIgnore: true*/ process.env.DATA_DIR || 'data'), 'uploads')

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024
export const MAX_ZIP_BYTES = 50 * 1024 * 1024

export const MIME: Record<string, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  webp: 'image/webp',
  gif: 'image/gif',
  zip: 'application/zip',
}

/** Detect the real image type from its first bytes. SVG and anything else is refused. */
export function sniffImage(buf: Buffer): keyof typeof MIME | null {
  if (buf.length < 12) return null
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return 'png'
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpg'
  if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') return 'webp'
  if (buf.toString('ascii', 0, 4) === 'GIF8') return 'gif'
  return null
}

export async function saveUpload(buf: Buffer, kind: 'image' | 'zip' = 'image', baseName = ''): Promise<string> {
  const isZip = buf.length > 4 && buf[0] === 0x50 && buf[1] === 0x4b && buf[2] === 0x03 && buf[3] === 0x04
  const ext = kind === 'zip' ? (isZip ? 'zip' : null) : sniffImage(buf)
  if (!ext) throw new Error(kind === 'zip' ? 'Only .zip plugin files can be uploaded here.' : 'Only PNG, JPEG, WebP and GIF images can be uploaded.')
  const now = new Date()
  const dir = path.join(String(now.getUTCFullYear()), String(now.getUTCMonth() + 1).padStart(2, '0'))
  await fs.mkdir(path.join(UPLOAD_DIR, dir), { recursive: true })
  // Plugin zips keep a readable name (e.g. orderpulsex-1a2b3c.zip) because visitors see it when they download.
  const safe = baseName.toLowerCase().replace(/\.zip$/, '').replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40)
  const rand = crypto.randomBytes(kind === 'zip' ? 3 : 10).toString('hex')
  const name = kind === 'zip' && safe ? `${safe}-${rand}.zip` : `${rand}.${ext}`
  await fs.writeFile(path.join(UPLOAD_DIR, dir, name), buf)
  return `/uploads/${dir.split(path.sep).join('/')}/${name}`
}

/** Resolve a public /uploads path to a file on disk, refusing anything outside the upload folder. */
export function resolveUpload(parts: string[]): string | null {
  if (!parts.every((p) => /^[a-zA-Z0-9._-]+$/.test(p) && p !== '..' && p !== '.')) return null
  const full = path.resolve(UPLOAD_DIR, ...parts)
  if (!full.startsWith(path.resolve(UPLOAD_DIR) + path.sep)) return null
  return full
}
