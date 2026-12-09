import 'server-only'
import { cache } from 'react'
import { exec, q } from './db'

/** Site-wide settings edited under Admin → SEO & scripts. Empty means "use the built-in default". */
export const SETTING_DEFAULTS = {
  home_title: '',
  home_description: '',
  home_keywords: '',
  default_og_image: '',
  head_html: '',
  body_html: '',
  robots_txt: '',
  ai_bots: 'allow' as 'allow' | 'block',
  llms_txt: '',
  listen_enabled: '1',
  voice_search_enabled: '1',
  policy_enabled: '0',
  policy_title: 'Before you continue',
  policy_text:
    'We use cookies and similar tools to keep this help centre working and to understand how it is used. By continuing, you agree to our Terms of Service, Privacy Policy and Cookie Policy.',
  policy_links: 'Privacy Policy | https://orderpulsex.com/privacy\nTerms of Service | https://orderpulsex.com/terms',
  policy_button: 'Accept and continue',
  /** Bump to ask everyone again, for example after the policy changes. */
  policy_version: '1',
}
export type Settings = typeof SETTING_DEFAULTS
export type SettingName = keyof Settings

export const getSettings = cache(async (): Promise<Settings> => {
  const rows = await q<{ name: string; value: string }>('SELECT name, value FROM settings')
  const out = { ...SETTING_DEFAULTS }
  for (const r of rows) if (r.name in out) (out as Record<string, string>)[r.name] = r.value
  return out
})

export async function saveSettings(values: Partial<Record<SettingName, string>>) {
  for (const [name, value] of Object.entries(values)) {
    if (!(name in SETTING_DEFAULTS)) continue
    await exec('INSERT INTO settings (name, value) VALUES (?, ?) ON DUPLICATE KEY UPDATE value = VALUES(value)', [name, value ?? ''])
  }
}

/** Crawlers that collect pages for AI products. Blocking them does not affect Google or Bing search. */
export const AI_BOTS = [
  'GPTBot', 'ChatGPT-User', 'OAI-SearchBot', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'anthropic-ai', 'Google-Extended',
  'PerplexityBot', 'Perplexity-User', 'CCBot', 'Applebot-Extended', 'Meta-ExternalAgent', 'Bytespider', 'Amazonbot', 'cohere-ai',
]

export function defaultRobots(aiBots: 'allow' | 'block') {
  const lines = ['User-agent: *', 'Allow: /', 'Disallow: /admin', 'Disallow: /api/', 'Disallow: /search', '']
  if (aiBots === 'block') for (const bot of AI_BOTS) lines.push(`User-agent: ${bot}`, 'Disallow: /', '')
  return lines.join('\n')
}
