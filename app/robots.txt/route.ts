import { getSettings, defaultRobots } from '@/lib/settings'
import { SITE } from '@/lib/site'

export const dynamic = 'force-dynamic'

export async function GET() {
  const s = await getSettings()
  let body = s.robots_txt.trim() ? s.robots_txt.trim() + '\n' : defaultRobots(s.ai_bots)
  if (!/^sitemap:/im.test(body)) body += `\nSitemap: ${SITE.url}/sitemap.xml\n`
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } })
}
