/** Our own websites. Their subdomains count as ours too. Every other website is a third party. */
export const OWN_DOMAINS = ['orderpulsex.com', 'kelvoraofficial.com', 'bidoutx.com', 'bidoutx.in']

/** True for a full web address on a website that isn't ours. Relative, mailto: and #links are not third party. */
export function isThirdParty(href: string): boolean {
  if (!/^(https?:)?\/\//i.test(href.trim())) return false
  try {
    const host = new URL(href.trim(), 'https://help.orderpulsex.com').hostname.toLowerCase().replace(/\.$/, '')
    return !OWN_DOMAINS.some((d) => host === d || host.endsWith(`.${d}`))
  } catch {
    return true
  }
}

/** The rel value for a link, with nofollow added when it goes to a third party. */
export function relFor(href: string, rel = ''): string | undefined {
  const parts = rel.split(/\s+/).filter((r) => r && r.toLowerCase() !== 'nofollow')
  if (isThirdParty(href)) parts.push('nofollow')
  return parts.join(' ') || undefined
}

/**
 * Put rel="nofollow" on every third-party link in an article.
 * Done when the page is shown, so it covers saved articles and new ones alike.
 */
export function withNofollow(html: string): string {
  return html.replace(/<a\s[^>]*>/gi, (tag) => {
    const href = /\shref="([^"]*)"/i.exec(tag)?.[1]
    if (!href || !isThirdParty(href)) return tag
    const rel = /\srel="([^"]*)"/i.exec(tag)
    const value = `rel="${relFor(href, rel?.[1])}"`
    return rel ? tag.replace(/\srel="[^"]*"/i, ` ${value}`) : tag.replace(/>$/, ` ${value}>`)
  })
}
