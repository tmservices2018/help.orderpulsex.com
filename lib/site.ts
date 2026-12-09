export const SITE = {
  name: 'OrderPulseX Help Centre',
  shortName: 'Help Centre',
  url: (process.env.SITE_URL || 'https://help.orderpulsex.com').replace(/\/$/, ''),
  mainSite: 'https://orderpulsex.com',
  supportEmail: 'support@orderpulsex.com',
  company: 'Kelvora Enterprises',
}

/** Product slugs that would clash with the site's own routes. */
export const RESERVED_SLUGS = ['admin', 'api', 'search', 'uploads', 'sitemap.xml', 'robots.txt', 'llms.txt', 'llms-full.txt', 'og', '_next', 'favicon.ico', 'icon.svg']

export function formatDate(sqlDate: string | null | undefined): string {
  if (!sqlDate) return ''
  const d = new Date(sqlDate.replace(' ', 'T') + (sqlDate.includes('Z') ? '' : 'Z'))
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}
