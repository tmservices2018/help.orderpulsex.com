import { getSettings } from '@/lib/settings'
import { defaultLlmsTxt } from '@/lib/llms'

export const dynamic = 'force-dynamic'

export async function GET() {
  const s = await getSettings()
  const body = s.llms_txt.trim() || (await defaultLlmsTxt())
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } })
}
