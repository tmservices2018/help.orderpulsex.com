import 'server-only'
import { q } from './db'
import { withPrices } from './prices'
import { SITE } from './site'
import { HOME_DESCRIPTION } from './seo'

type Row = { product: string; product_slug: string; tagline: string; category: string | null; title: string; slug: string; excerpt: string; body_text: string }

async function rows() {
  const list = await q<Row>(
    `SELECT p.name AS product, p.slug AS product_slug, p.tagline, c.name AS category, a.title, a.slug, a.excerpt, a.body_text
     FROM articles a JOIN products p ON p.id = a.product_id LEFT JOIN categories c ON c.id = a.category_id
     WHERE a.status = 'published' AND p.status != 'hidden' ORDER BY p.sort, c.sort, a.sort, a.title`,
  )
  return withPrices(list, 'USD')
}

/** llms.txt (llmstxt.org): a short map of the help centre for AI assistants, built from the published articles. */
export async function defaultLlmsTxt() {
  const out = [`# ${SITE.name}`, '', `> ${HOME_DESCRIPTION}`, '', `Full text of every article: ${SITE.url}/llms-full.txt`, '']
  let product = ''
  for (const r of await rows()) {
    if (r.product !== product) {
      product = r.product
      out.push(`## ${r.product}`, '', r.tagline ? `${r.tagline}.` : '', '')
    }
    out.push(`- [${r.title}](${SITE.url}/${r.product_slug}/${r.slug}): ${r.excerpt}`)
  }
  out.push('', '## Contact', '', `- Support: ${SITE.supportEmail}`, `- Website: ${SITE.mainSite}`, '')
  return out.filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n')
}

export async function llmsFullTxt() {
  const out = [`# ${SITE.name}`, '', `> ${HOME_DESCRIPTION}`, '']
  for (const r of await rows()) {
    out.push(`## ${r.product}${r.category ? ` › ${r.category}` : ''} › ${r.title}`, '', `Source: ${SITE.url}/${r.product_slug}/${r.slug}`, '', r.body_text.trim(), '')
  }
  return out.join('\n')
}
