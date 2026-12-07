import type { SeedProduct } from '../seed'

export const codshieldx: SeedProduct = {
  slug: 'cod-shieldx',
  name: 'COD ShieldX',
  tagline: 'Spot risky Cash-on-Delivery orders before you ship',
  description: 'Risk scores with reasons, duplicate order radar and customer confirmation for WooCommerce COD orders.',
  platform: 'WooCommerce plugin',
  accent: '#d97706',
  status: 'coming_soon',
  website_url: 'https://orderpulsex.com/plugins/orderpulsex-cod-shield',
  categories: [
    {
      slug: 'getting-started',
      name: 'Getting started',
      description: 'An overview of COD ShieldX.',
      icon: 'rocket',
      articles: [
        {
          slug: 'what-is-cod-shieldx',
          title: 'What is COD ShieldX?',
          excerpt: 'A premium WooCommerce plugin that flags risky Cash-on-Delivery orders before you ship them.',
          featured: true,
          html: `
<p>Cash-on-Delivery orders that are refused at the door cost you shipping both ways and tie up stock. COD ShieldX helps you spot risky COD orders before you ship.</p>
<h2>Key features</h2>
<ul>
<li><strong>Risk score with reasons</strong>: each COD order gets a score, and you see why.</li>
<li><strong>Duplicate order radar</strong>: catches repeated or near-identical orders.</li>
<li><strong>Customer confirmation</strong>: ask the customer to confirm the order before you ship.</li>
</ul>
<aside data-callout="note"><p>COD ShieldX is a premium plugin with a paid licence, coming soon. Full setup guides will appear here at launch.</p></aside>
`,
        },
      ],
    },
  ],
}
