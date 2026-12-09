import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { FeaturesProvider } from '@/components/Features'
import { InjectedHtml, scriptTags } from '@/components/InjectedHtml'
import { PolicyGate } from '@/components/PolicyGate'
import { listProducts } from '@/lib/content'
import { getSettings } from '@/lib/settings'

function policyLinks(raw: string) {
  return raw
    .split('\n')
    .map((l) => l.split('|').map((x) => x.trim()))
    .filter(([label, href]) => label && /^(https?:\/\/|\/)/.test(href || ''))
    .map(([label, href]) => ({ label, href }))
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [products, s] = await Promise.all([listProducts(), getSettings()])
  const gate = s.policy_enabled === '1'
  return (
    <FeaturesProvider voiceSearch={s.voice_search_enabled === '1'}>
      {/* With the policy notice on, only verification tags load now; scripts wait for acceptance. */}
      <InjectedHtml html={s.head_html} only={gate ? 'tags' : undefined} />
      <a href="#main" className="skip">Skip to content</a>
      <SiteHeader products={products} />
      <main id="main">{children}</main>
      <SiteFooter products={products} />
      {!gate && <InjectedHtml html={s.body_html} />}
      {gate && (
        <PolicyGate
          version={s.policy_version}
          title={s.policy_title}
          text={s.policy_text}
          links={policyLinks(s.policy_links)}
          button={s.policy_button}
          headScripts={scriptTags(s.head_html)}
          bodyScripts={scriptTags(s.body_html)}
        />
      )}
    </FeaturesProvider>
  )
}
