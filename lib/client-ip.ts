import 'server-only'
import crypto from 'node:crypto'

/** The visitor's IP, as passed on by Cloudflare or Nginx. */
export function clientIp(h: Headers): string {
  return h.get('cf-connecting-ip') || h.get('x-real-ip') || (h.get('x-forwarded-for') || '').split(',')[0].trim() || 'local'
}

/** A one-way fingerprint of the IP, so we can limit spam without storing addresses. */
export function ipHash(h: Headers): string {
  return crypto.createHash('sha256').update('help-feedback:' + clientIp(h)).digest('hex')
}
