import type { SeedProduct } from '../seed'

const P = '/nexorax'

export const nexorax: SeedProduct = {
  slug: 'nexorax',
  name: 'NexoraX',
  tagline: 'AI chat assistant with human handoff for WordPress',
  description:
    'Connect your AI provider, teach the assistant from your own content, and hand chats to your team when customers ask for a person.',
  platform: 'WordPress plugin',
  accent: '#5b5bd6',
  status: 'coming_soon',
  website_url: 'https://orderpulsex.com/plugins/nexorax',
  categories: [
    {
      slug: 'getting-started',
      name: 'Getting started',
      description: 'What NexoraX does and how to connect your AI provider.',
      icon: 'rocket',
      articles: [
        {
          slug: 'what-is-nexorax',
          title: 'What is NexoraX?',
          excerpt: 'An AI chat assistant for your website that answers from your own content and hands over to a person when needed.',
          featured: true,
          html: `
<p>NexoraX adds an AI chat assistant to your WordPress site. It answers visitors’ questions straight away from your own pages, products and approved answers. When a visitor asks for a person, the chat moves to your team’s Support Inbox.</p>
<h2>Key features</h2>
<ul>
<li><strong>AI answers first</strong>, using the AI provider you already pay for: OpenAI, Anthropic or any compatible service.</li>
<li><strong>Answers only from your content</strong>: your pages, products and knowledge base, never drafts or private content.</li>
<li><strong>Human handoff</strong> to a Support Inbox, where your team accepts chats, replies and can pass the chat back to the AI.</li>
<li><strong>Offline messages</strong> when your team is away, with email replies from the inbox.</li>
<li><strong>WooCommerce help</strong> (optional): product questions and verified order lookups.</li>
<li><strong>Multilingual</strong>: replies in your customer’s language, with chat ratings and transcripts.</li>
</ul>
<aside data-callout="note"><p>NexoraX is free and coming soon. Follow <a href="https://orderpulsex.com/plugins/nexorax">the NexoraX page</a> for launch news.</p></aside>
`,
        },
        {
          slug: 'connect-your-ai-provider',
          title: 'Connect your AI provider',
          excerpt: 'NexoraX uses your own API key. Your provider bills you directly.',
          featured: true,
          html: `
<p>NexoraX doesn’t need a NexoraX account. It uses an API key from the AI provider you choose.</p>
<h2>Supported providers</h2>
<ul>
<li>OpenAI</li>
<li>Anthropic</li>
<li>Any service compatible with these APIs</li>
</ul>
<h2>Who pays for the AI?</h2>
<p>Your AI provider bills you directly for what the assistant uses. NexoraX adds no charge on top.</p>
<aside data-callout="tip"><p>Set a monthly spending limit in your AI provider’s dashboard so costs never surprise you.</p></aside>
`,
        },
      ],
    },
    {
      slug: 'conversations',
      name: 'Chats and handoff',
      description: 'How a chat moves from the AI to your team and back.',
      icon: 'chat',
      articles: [
        {
          slug: 'how-a-chat-works',
          title: 'How a NexoraX chat works',
          excerpt: 'From the first question to a solved problem, step by step.',
          featured: true,
          html: `
<p>The AI answers first. A person takes over only when the customer asks for one. Most chats end with the AI’s answer, with no person needed.</p>
<h2>Step by step</h2>
<ol>
<li><strong>Visitor starts</strong>: they open the chat and ask a question.</li>
<li><strong>AI answers</strong> from your pages, products and approved answers.</li>
<li><strong>Visitor asks for a person</strong> by saying “Talk to a person”, or asks something the AI can’t answer.</li>
<li><strong>Team member available</strong>: someone has the Support Inbox open and it is within working hours.</li>
<li><strong>They accept the chat</strong> with one click. The customer sees that they’ve joined.</li>
<li><strong>They reply</strong> in the same chat, with the full conversation so far. Messages are marked as read.</li>
<li><strong>Problem solved</strong>: the customer rates the chat. Ratings and transcripts are kept.</li>
<li><strong>Back to the AI</strong>, or the chat ends, with a transcript to follow up.</li>
</ol>
<p>If nobody is available at step 4, the visitor can leave an offline message. See <a href="${P}/offline-messages">Offline messages</a>.</p>
`,
        },
        {
          slug: 'support-inbox',
          title: 'Use the Support Inbox',
          excerpt: 'Accept chats, reply to customers and hand the chat back to the AI.',
          html: `
<p>The Support Inbox is where your team sees chats that need a person.</p>
<h2>Accept a chat</h2>
<p>Chats waiting for a person are marked <strong>Needs a person</strong>. Click <strong>Accept</strong> to take it. The customer sees that you have joined.</p>
<h2>Reply</h2>
<p>You reply in the same chat with the whole conversation in front of you, including what the AI already said.</p>
<h2>Finish</h2>
<p>Pass the chat back to the AI or end it. The customer can rate the chat, and the transcript is kept for follow-up.</p>
<aside data-callout="tip"><p>Set your team’s working hours so visitors outside them are offered an offline message instead of waiting.</p></aside>
`,
        },
        {
          slug: 'offline-messages',
          title: 'Offline messages',
          excerpt: 'Capture questions when your team is away and reply by email.',
          html: `
<p>When no one on your team is available, visitors can leave a message instead of waiting.</p>
<ul>
<li>The message is saved in <strong>Offline Messages</strong>.</li>
<li>You reply by email from your site, and the visitor gets your answer in their inbox.</li>
</ul>
`,
        },
      ],
    },
    {
      slug: 'knowledge',
      name: 'Knowledge and WooCommerce',
      description: 'What the assistant knows, and helping with products and orders.',
      icon: 'book',
      articles: [
        {
          slug: 'what-the-assistant-answers-from',
          title: 'What the assistant answers from',
          excerpt: 'Your published pages, products and approved answers. Never drafts or private content.',
          html: `
<p>NexoraX builds its knowledge base from your own site, so answers match what you actually sell and say.</p>
<h2>Included</h2>
<ul>
<li>Your published pages</li>
<li>Your products</li>
<li>Answers you approve in the knowledge base</li>
</ul>
<h2>Never included</h2>
<ul>
<li>Drafts</li>
<li>Private content</li>
</ul>
<aside data-callout="tip"><p>If the AI gets a common question wrong, add an approved answer for it. Approved answers are the most reliable way to shape replies.</p></aside>
`,
        },
        {
          slug: 'woocommerce-help',
          title: 'Product questions and order lookups with WooCommerce',
          excerpt: 'NexoraX works on any WordPress site, and with WooCommerce it can help with products and orders.',
          html: `
<p>NexoraX doesn’t need WooCommerce. If your store uses it, the assistant can also:</p>
<ul>
<li><strong>Answer product questions</strong> from your product catalogue.</li>
<li><strong>Look up orders</strong> for customers after verifying who they are, so order details are only shared with the right person.</li>
</ul>
`,
        },
        {
          slug: 'languages-ratings-transcripts',
          title: 'Languages, ratings and transcripts',
          excerpt: 'The assistant replies in the customer’s language and every chat can be rated and reviewed.',
          html: `
<p>The assistant replies in the language your customer writes in.</p>
<p>At the end of a chat, customers can rate it. Ratings and full transcripts are kept so you can review answers, coach your team and add approved answers where the AI fell short.</p>
`,
        },
      ],
    },
  ],
}
