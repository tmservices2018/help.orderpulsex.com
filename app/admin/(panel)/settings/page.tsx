import Link from 'next/link'
import { requireUser } from '@/lib/auth'
import { defaultRobots, getSettings } from '@/lib/settings'
import { saveSettingsAction } from '@/lib/admin-actions'
import { HOME_DESCRIPTION, HOME_TITLE } from '@/lib/seo'
import { defaultLlmsTxt } from '@/lib/llms'
import { ImageField } from '@/components/admin/ImageField'

export const metadata = { title: 'SEO & scripts' }

const SECTIONS = [
  ['search', 'Search appearance'],
  ['code', 'Header and footer code'],
  ['crawlers', 'robots.txt and AI'],
  ['policy', 'Policy acceptance'],
  ['features', 'Reader features'],
] as const

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requireUser('admin')
  const sp = await searchParams
  const s = await getSettings()
  const llmsDefault = await defaultLlmsTxt()

  return (
    <>
      <div className="admin-head">
        <div>
          <h1>SEO &amp; scripts</h1>
          <p className="muted" style={{ margin: '4px 0 0' }}>How the help centre appears in search, on social media and to AI assistants.</p>
        </div>
        <div className="actions">
          <a className="btn btn-sm" href="/sitemap.xml" target="_blank" rel="noreferrer">sitemap.xml ↗</a>
          <a className="btn btn-sm" href="/robots.txt" target="_blank" rel="noreferrer">robots.txt ↗</a>
          <a className="btn btn-sm" href="/llms.txt" target="_blank" rel="noreferrer">llms.txt ↗</a>
        </div>
      </div>
      {sp.saved && <div className="alert alert-ok" role="status">Settings saved. They are live now.</div>}

      <nav className="settings-jump" aria-label="Sections">
        {SECTIONS.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav>

      <form action={saveSettingsAction} className="settings-form">
        <section className="panel panel-pad" id="search">
          <h2>Search appearance</h2>
          <p className="muted small">The home page’s title and description in Google. Product, category and article pages each have their own, set on their edit pages.</p>
          <div className="field">
            <label htmlFor="home_title">Home page SEO title</label>
            <input className="input" id="home_title" name="home_title" defaultValue={s.home_title} maxLength={200} placeholder={HOME_TITLE} />
          </div>
          <div className="field">
            <label htmlFor="home_description">Home page meta description</label>
            <textarea className="textarea" id="home_description" name="home_description" defaultValue={s.home_description} maxLength={300} rows={2} placeholder={HOME_DESCRIPTION} />
          </div>
          <div className="field">
            <label htmlFor="home_keywords">Home page focus keywords</label>
            <input className="input" id="home_keywords" name="home_keywords" defaultValue={s.home_keywords} maxLength={300} placeholder="OrderPulseX help, NexoraX help, WooCommerce plugin help" />
          </div>
          <ImageField
            name="default_og_image"
            defaultValue={s.default_og_image}
            label="Default share image"
            fallback="/og?home"
            hint="Used for any page without its own share image. Leave it automatic and every page gets a branded 1200 × 630 image with its own title, which usually works best."
          />
        </section>

        <section className="panel panel-pad" id="code">
          <h2>Header and footer code</h2>
          <p className="muted small">Paste the code from Google Analytics, Google Tag Manager, Cloudflare Web Analytics, Search Console or Bing verification. Only <code>&lt;script&gt;</code>, <code>&lt;meta&gt;</code>, <code>&lt;link&gt;</code>, <code>&lt;noscript&gt;</code> and <code>&lt;style&gt;</code> tags are used. It runs on the public help pages only, never in the admin.</p>
          <div className="field">
            <label htmlFor="head_html">Header code</label>
            <textarea className="textarea code-input" id="head_html" name="head_html" defaultValue={s.head_html} rows={8} spellCheck={false} placeholder={'<!-- Google Analytics -->\n<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX"></script>\n<script>\n  window.dataLayer = window.dataLayer || [];\n  function gtag(){dataLayer.push(arguments);}\n  gtag(\'js\', new Date());\n  gtag(\'config\', \'G-XXXXXXX\');\n</script>\n<meta name="google-site-verification" content="…">'} />
          </div>
          <div className="field">
            <label htmlFor="body_html">Footer code</label>
            <textarea className="textarea code-input" id="body_html" name="body_html" defaultValue={s.body_html} rows={5} spellCheck={false} placeholder={'<!-- Cloudflare Web Analytics -->\n<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon=\'{"token": "…"}\'></script>'} />
          </div>
          <aside className="callout-admin">With policy acceptance switched on, scripts wait until the visitor accepts. Verification tags are always included, so Search Console and Bing can still verify the site.</aside>
        </section>

        <section className="panel panel-pad" id="crawlers">
          <h2>robots.txt and AI assistants</h2>
          <fieldset className="field radio-cards">
            <legend className="label">AI crawlers (ChatGPT, Claude, Perplexity, Gemini and others)</legend>
            <label className="radio-card">
              <input type="radio" name="ai_bots" value="allow" defaultChecked={s.ai_bots !== 'block'} />
              <span><b>Allow</b> (recommended)<small>AI assistants can read and cite your help articles, so people who ask them about your plugins get correct answers.</small></span>
            </label>
            <label className="radio-card">
              <input type="radio" name="ai_bots" value="block" defaultChecked={s.ai_bots === 'block'} />
              <span><b>Block</b><small>Asks AI crawlers to stay away. Google and Bing search are not affected.</small></span>
            </label>
          </fieldset>
          <div className="field">
            <label htmlFor="robots_txt">Custom robots.txt</label>
            <textarea className="textarea code-input" id="robots_txt" name="robots_txt" defaultValue={s.robots_txt} rows={8} spellCheck={false} placeholder={defaultRobots(s.ai_bots)} />
            <span className="hint">Leave empty to use the one shown, which follows the AI setting above. The sitemap line is added for you.</span>
          </div>
          <div className="field">
            <label htmlFor="llms_txt">Custom llms.txt</label>
            <textarea className="textarea code-input" id="llms_txt" name="llms_txt" defaultValue={s.llms_txt} rows={8} spellCheck={false} placeholder={llmsDefault.slice(0, 1500) + (llmsDefault.length > 1500 ? '\n…' : '')} />
            <span className="hint">A guide to the help centre for AI assistants. Leave empty and it is built from your published articles and kept up to date. <a href="/llms-full.txt" target="_blank" rel="noreferrer">llms-full.txt</a> holds the full text of every article.</span>
          </div>
        </section>

        <section className="panel panel-pad" id="policy">
          <h2>Policy acceptance</h2>
          <label className="check"><input type="checkbox" name="policy_enabled" defaultChecked={s.policy_enabled === '1'} /> Ask visitors to accept the site policies before using the help centre</label>
          <p className="muted small">Visitors see a short notice over the page and continue once they accept. Their answer is remembered in their browser. Search engines and AI crawlers still read every page.</p>
          <div className="field">
            <label htmlFor="policy_title">Heading</label>
            <input className="input" id="policy_title" name="policy_title" defaultValue={s.policy_title} maxLength={120} />
          </div>
          <div className="field">
            <label htmlFor="policy_text">Message</label>
            <textarea className="textarea" id="policy_text" name="policy_text" defaultValue={s.policy_text} rows={3} maxLength={1000} />
          </div>
          <div className="field">
            <label htmlFor="policy_links">Links</label>
            <textarea className="textarea code-input" id="policy_links" name="policy_links" defaultValue={s.policy_links} rows={3} spellCheck={false} />
            <span className="hint">One per line: <code>Label | https://address</code></span>
          </div>
          <div className="grid-2">
            <div className="field">
              <label htmlFor="policy_button">Button text</label>
              <input className="input" id="policy_button" name="policy_button" defaultValue={s.policy_button} maxLength={60} />
            </div>
            <div className="field">
              <label htmlFor="policy_version">Policy version</label>
              <input className="input" id="policy_version" name="policy_version" defaultValue={s.policy_version} maxLength={20} />
              <span className="hint">Change it (for example to 2) to ask everyone to accept again.</span>
            </div>
          </div>
        </section>

        <section className="panel panel-pad" id="features">
          <h2>Reader features</h2>
          <label className="check"><input type="checkbox" name="listen_enabled" defaultChecked={s.listen_enabled === '1'} /> “Listen to this article” on every article</label>
          <label className="check"><input type="checkbox" name="voice_search_enabled" defaultChecked={s.voice_search_enabled === '1'} /> Voice search (mic button in search boxes)</label>
          <p className="muted small" style={{ marginBottom: 0 }}>Both use the visitor’s own browser and cost nothing. They only appear in browsers that support them, such as Chrome, Edge and Safari.</p>
        </section>

        <div className="save-bar">
          <button className="btn btn-primary">Save settings</button>
          <Link className="btn" href="/" target="_blank">View site ↗</Link>
        </div>
      </form>
    </>
  )
}
