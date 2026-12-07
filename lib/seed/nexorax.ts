import type { SeedProduct } from '../seed'

const P = '/nexorax'

/**
 * Written from the NexoraX plugin readme (version 0.2.175), which is the source of truth.
 * Where the changelog says a later version replaced older behaviour, the current behaviour is described.
 */
export const nexorax: SeedProduct = {
  slug: 'nexorax',
  name: 'NexoraX',
  tagline: 'AI chat assistant with human handoff for WordPress',
  description:
    'An AI chat assistant for your website, with human handoff, offline messages and your own content as its knowledge base.',
  platform: 'WordPress plugin',
  accent: '#5b5bd6',
  status: 'live',
  website_url: 'https://orderpulsex.com/plugins/nexorax',
  retired: ['languages-ratings-transcripts'],
  categories: [
    {
      slug: 'getting-started',
      name: 'Getting started',
      description: 'What NexoraX does, what it needs and how to set it up.',
      icon: 'rocket',
      articles: [
        {
          slug: 'what-is-nexorax',
          title: 'What is NexoraX?',
          excerpt: 'An AI chat assistant for your website, with human handoff, offline messages and your own content as its knowledge base.',
          featured: true,
          html: `
<p>NexoraX gives your site a responsive chat widget powered by an AI provider you already pay for, connected through WordPress Connectors.</p>
<h2>Key features</h2>
<ul>
<li><strong>Chat widget</strong>: a floating widget, or an inline chat on any page with the <code>[nexorax_chat]</code> shortcode, with accessible keyboard controls. See <a href="${P}/chat-widget-settings">Chat widget settings</a>.</li>
<li><strong>Answers from your own content</strong>: manual entries, approved answers and the pages you select, never unpublished or password-protected content. See <a href="${P}/what-the-assistant-answers-from">What the assistant answers from</a>.</li>
<li><strong>Human handoff</strong>: a Support Inbox where your team accepts chats, replies and returns a chat to the AI. See <a href="${P}/support-inbox">The Support Inbox</a>.</li>
<li><strong>Offline messages</strong> when your team is away. See <a href="${P}/offline-messages">Offline messages</a>.</li>
<li><strong>Verified order help</strong>: guests verify with an email one-time code before order details are shown, with an optional WooCommerce recent-order picker. See <a href="${P}/woocommerce-help">WooCommerce orders in chat</a>.</li>
<li><strong>Ratings and transcripts</strong> after a chat ends.</li>
<li><strong>Bring your own AI provider</strong>: connect it in WordPress under <strong>Settings &gt; Connectors</strong>. NexoraX never stores the key.</li>
</ul>
<aside data-callout="note"><p>AI provider charges are billed by your provider, not by NexoraX. The Free edition needs no NexoraX account.</p></aside>
<p>Ready? Follow <a href="${P}/install-and-set-up">Install and set up NexoraX</a>.</p>
`,
        },
        {
          slug: 'system-requirements',
          title: 'System requirements',
          excerpt: 'NexoraX needs WordPress 7.0 or newer, for WordPress Connectors, and PHP 8.1 or newer.',
          html: `
<table><thead><tr><th>Software</th><th>Requirement</th></tr></thead><tbody>
<tr><td>WordPress</td><td>7.0 or newer (tested up to 7.1). WordPress 7.0 added <strong>Settings &gt; Connectors</strong>, where you connect your AI provider.</td></tr>
<tr><td>PHP</td><td>8.1 or newer</td></tr>
<tr><td>An AI provider account</td><td>With an API key, connected in WordPress Connectors.</td></tr>
<tr><td>WooCommerce</td><td>Optional. Needed only for order help in chat. HPOS is supported.</td></tr>
</tbody></table>
<h2>Also helpful</h2>
<ul>
<li><strong>An SMTP mail plugin</strong>, for emailed transcripts. See <a href="${P}/ratings-and-transcripts">Ratings and transcripts</a>.</li>
<li><strong>A working WordPress cron</strong>, for background jobs. See <a href="${P}/background-jobs">Background jobs</a>.</li>
</ul>
`,
        },
        {
          slug: 'install-and-set-up',
          title: 'Install and set up NexoraX',
          excerpt: 'Install the plugin, connect your AI provider, run the connection test, add knowledge and review the widget.',
          featured: true,
          html: `
<ol>
<li><strong>Install.</strong> Install the ZIP from <strong>Plugins → Add New</strong>, or upload the <code>nexorax</code> folder to <code>/wp-content/plugins/</code>.</li>
<li><strong>Activate</strong> NexoraX.</li>
<li><strong>Connect your AI provider.</strong> In WordPress, go to <strong>Settings &gt; Connectors</strong> and connect your AI provider with its API key. Then go to <strong>NexoraX → Settings</strong> and run the connection test. See <a href="${P}/connect-your-ai-provider">Connect your AI provider</a>.</li>
<li><strong>Add knowledge</strong> under <strong>NexoraX → Knowledge Base</strong>. See <a href="${P}/knowledge-base">The Knowledge Base</a>.</li>
<li><strong>Review the widget options.</strong> See <a href="${P}/chat-widget-settings">Chat widget settings</a>. To place an inline chat on a page, use the <code>[nexorax_chat]</code> shortcode.</li>
</ol>
<aside data-callout="note"><p>Until the AI is set up, the public chat is hidden from customers. Only logged-in administrators see it, with the setup steps.</p></aside>
<p>The <a href="${P}/dashboard">Dashboard</a> setup checklist shows what is left to do.</p>
`,
        },
        {
          slug: 'connect-your-ai-provider',
          title: 'Connect your AI provider',
          excerpt: 'Connect your provider and API key in WordPress Settings > Connectors, then test it in NexoraX → Settings.',
          featured: true,
          html: `
<p>NexoraX uses the WordPress AI Client. Your AI provider and its API key are set in WordPress itself, not in NexoraX.</p>
<h2>Connect</h2>
<ol>
<li>In WordPress, go to <strong>Settings &gt; Connectors</strong> (WordPress 7.0 or later).</li>
<li>Connect your AI provider and enter its API key.</li>
<li>Go to <strong>NexoraX → Settings</strong> and run the <strong>Test connection</strong>. The Test connection page shows the status, provider, model, endpoint and last test.</li>
</ol>
<h2>Where to change what</h2>
<p>The <strong>AI provider</strong> page in NexoraX settings has a <strong>Where to change what</strong> guide. It shows which setting lives in WordPress Connectors and which lives in NexoraX, and what each one does. A button opens WordPress Settings, where Connectors is listed, and info icons beside each AI setting explain it in plain words.</p>
<h2>Where is my API key stored?</h2>
<p>WordPress stores it. NexoraX never stores the key, never sends it to the browser and does not write it to logs.</p>
<aside data-callout="note"><p>Earlier versions of NexoraX kept a copy of the key in NexoraX settings. Updating removes that copy, along with the old provider settings, so connect your provider in Connectors after you update.</p></aside>
<h2>Who pays for the AI?</h2>
<p>Your AI provider bills you directly. NexoraX adds no charge.</p>
`,
        },
        {
          slug: 'dashboard',
          title: 'A tour of the Dashboard',
          excerpt: 'Quick actions, Needs attention, status cards, the setup checklist and customer questions.',
          html: `
<p>Open <strong>NexoraX</strong> in the admin menu to see the Dashboard. From the top:</p>
<ul>
<li><strong>Quick actions</strong>, under the header.</li>
<li><strong>Needs attention</strong>: anything that needs you now.</li>
<li><strong>Status cards</strong>, including the summary of chat ratings.</li>
<li><strong>Setup checklist</strong>, with a count of what is done.</li>
<li><strong>Customer questions</strong>, beside the checklist (stacked on phones). Use them to add <a href="${P}/answers">answers</a>.</li>
</ul>
<aside data-callout="tip"><p>When a customer asks for a person, a message appears on every NexoraX page until someone accepts the chat. Its button goes straight to the <a href="${P}/support-inbox">Support Inbox</a>.</p></aside>
`,
        },
      ],
    },
    {
      slug: 'chat-widget',
      name: 'Chat widget',
      description: 'How the chat looks, where it appears and how a conversation works.',
      icon: 'chat',
      articles: [
        {
          slug: 'chat-widget-settings',
          title: 'Chat widget settings',
          excerpt: 'Agent name, store name, avatar, chat button size and look and feel under Settings → Chat widget.',
          html: `
<p>Go to <strong>NexoraX → Settings → Chat widget</strong>. A live preview shows your changes, and <strong>Ctrl/Cmd + S</strong> saves.</p>
<h2>Assistant identity</h2>
<ul>
<li><strong>Agent name</strong>: the name the assistant uses.</li>
<li><strong>Store name</strong>: used in the greeting and welcome message. Leave it empty to use your site title.</li>
<li><strong>Agent gender</strong>: female, male or neutral.</li>
</ul>
<h2>Avatar</h2>
<p>Choose the agent icon, a person avatar, or <strong>Uploaded picture</strong>: a JPG, PNG or WebP photo up to 1 MB, used in the chat header and replies. Remove it at any time.</p>
<h2>Chat button size</h2>
<p>Set the size of the floating chat button.</p>
<h2>Look and feel</h2>
<p>Your logo and brand colours. The layout is RTL-ready.</p>
<h2>Welcome message</h2>
<p>The default welcome message is branded and explains what the assistant can do. Your site name and the assistant’s name are filled in automatically. When a customer says hello, the reply is “Hi! I am {site} AI Assistant. What is going on today?”</p>
`,
        },
        {
          slug: 'add-chat-to-a-page',
          title: 'Floating widget or inline chat',
          excerpt: 'Use the floating widget on every page, or place an inline chat with the [nexorax_chat] shortcode.',
          html: `
<h2>Floating widget</h2>
<p>A small teaser pops up. Clicking it opens a resizable chat window. Visitors can:</p>
<ul>
<li>Drag the edges or corner to resize, or use the arrow keys.</li>
<li>Switch between <strong>Half</strong> and <strong>Full</strong> width. The choice is remembered in their browser. On phones the chat is full screen.</li>
<li><strong>Minimize</strong> the chat, which keeps the conversation.</li>
<li><strong>Close</strong> it with × or the Escape key. Focus returns to the chat button.</li>
</ul>
<p>The size, minimize and close controls are at the top right. The header shows the agent icon or avatar, the agent name and “We are online”.</p>
<h2>Inline chat</h2>
<p>Add the <code>[nexorax_chat]</code> shortcode to any page to place the chat inside the page content.</p>
`,
        },
        {
          slug: 'how-a-chat-works',
          title: 'How a chat works',
          excerpt: 'Every chat starts fresh, ends after 90 seconds of inactivity by default, and can be handed to a person.',
          html: `
<h2>Every chat starts fresh</h2>
<p>Each new chat starts with a clear window and no earlier context. The visitor sees only the current chat’s messages. Your team still sees the full history in the <a href="${P}/support-inbox">Support Inbox</a>.</p>
<h2>Inactivity expiry</h2>
<p>A chat expires after <strong>90 seconds</strong> of inactivity by default, with a clear notice. You can set the timeout from 30 to 600 seconds, and turn the expiry notice off, in <strong>NexoraX → Settings</strong>. An expired or ended chat clears its messages and shows <strong>Start a new chat</strong>. In the Support Inbox it stays as <strong>Visitor left</strong>.</p>
<h2>The bottom bar</h2>
<ul>
<li><strong>Talk to a person</strong> is the main action. It hands the chat to your team. See <a href="${P}/team-availability">Team availability</a>.</li>
<li>Other options appear as pill buttons, including <strong>New chat</strong>.</li>
<li><strong>End chat</strong> closes the conversation and offers a <a href="${P}/ratings-and-transcripts">rating</a>.</li>
</ul>
<h2>Sensitive details are protected</h2>
<p>Passwords, one-time codes and card numbers are withheld from the conversation and never sent to the AI. If a visitor asks for someone else’s contact details, the assistant asks why and offers a team member instead.</p>
`,
        },
      ],
    },
    {
      slug: 'knowledge',
      name: 'Knowledge and answers',
      description: 'Teach the assistant from your content, exact answers and instructions.',
      icon: 'book',
      articles: [
        {
          slug: 'what-the-assistant-answers-from',
          title: 'What the assistant answers from',
          excerpt: 'Your site content first, ranked by relevance with source links, then general knowledge labelled as general.',
          html: `
<h2>The order it looks in</h2>
<ol>
<li><strong>Your site’s content</strong>: pages, posts, WooCommerce products, policy pages, documents, your <a href="${P}/knowledge-base">Knowledge Base</a> entries and <a href="${P}/answers">answers</a>, ranked by relevance, with links to the source page.</li>
<li><strong>General knowledge</strong>, which the assistant labels as general.</li>
</ol>
<p>The assistant doesn’t state site-specific facts that aren’t in your content or the customer’s order details.</p>
<h2>What it never uses</h2>
<p>Drafts, private content and password-protected content are never indexed or used.</p>
<h2>The site content index</h2>
<p>Pages, posts, WooCommerce products and policy pages are indexed from your site’s own database. The index refreshes daily, or on demand. Scripts and styles are stripped.</p>
`,
        },
        {
          slug: 'knowledge-base',
          title: 'The Knowledge Base',
          excerpt: 'Add manual entries, select pages and attach .docx, .pdf, .txt or .md documents under NexoraX → Knowledge Base.',
          html: `
<p>Go to <strong>NexoraX → Knowledge Base</strong>.</p>
<ul>
<li><strong>Manual entries</strong>: write information the assistant should know.</li>
<li><strong>Selected pages</strong>: choose which of your pages it can use.</li>
<li><strong>Documents</strong>: attach <code>.docx</code>, <code>.pdf</code>, <code>.txt</code> or <code>.md</code> files.</li>
</ul>
<aside data-callout="tip"><p>For questions that need one exact reply every time, add an <a href="${P}/answers">answer</a> instead.</p></aside>
`,
        },
        {
          slug: 'answers',
          title: 'Add exact answers',
          excerpt: 'Give the assistant one exact reply to a question, with keywords filled in automatically.',
          html: `
<p>Answers let you decide exactly what the assistant says to a question.</p>
<ol>
<li>Open <strong>Answers</strong> in NexoraX. The <strong>Add a new answer</strong> form is at the top.</li>
<li>Enter the <strong>question</strong> and the <strong>exact answer</strong>.</li>
<li><strong>Keywords</strong> are filled in from the question automatically. You can edit them.</li>
<li>Save. The answer is approved straight away.</li>
</ol>
<p>Keywords show under each answer in the list.</p>
<aside data-callout="tip"><p>The <strong>customer questions</strong> section of the <a href="${P}/dashboard">Dashboard</a> shows what visitors are asking. It is a good place to find answers worth adding.</p></aside>
`,
        },
        {
          slug: 'assistant-instructions',
          title: 'Assistant instructions',
          excerpt: 'Tell the assistant how to behave with the rich text editor under Settings → Assistant instructions.',
          html: `
<p>Go to <strong>NexoraX → Settings → Assistant instructions</strong>. Use the rich text editor to tell the assistant how to behave, for example its tone, what to focus on and what to avoid.</p>
<p>Unsaved changes are tracked, and <strong>Ctrl/Cmd + S</strong> saves.</p>
<aside data-callout="note"><p>Instructions shape how the assistant answers. Facts belong in the <a href="${P}/knowledge-base">Knowledge Base</a> or in <a href="${P}/answers">answers</a>.</p></aside>
`,
        },
      ],
    },
    {
      slug: 'team-inbox',
      name: 'Team and Support Inbox',
      description: 'Human handoff, availability, offline messages, ratings and transcripts.',
      icon: 'users',
      articles: [
        {
          slug: 'support-inbox',
          title: 'The Support Inbox',
          excerpt: 'Accept chats, reply, return a chat to the AI and close it. Every chat has its own status.',
          featured: true,
          html: `
<h2>When a visitor asks for a person</h2>
<ul>
<li>Your team is told by email and in the Support Inbox. A message appears on every NexoraX page until someone accepts.</li>
<li>The Support Inbox opens on <strong>Needs a person</strong>. A <strong>Waiting for a person</strong> panel at the top lists each waiting visitor with an <strong>Accept chat</strong> button.</li>
<li>The <strong>first team member to accept takes the chat</strong>. It leaves the list for everyone else, and others are refused.</li>
<li>Until someone accepts, the assistant keeps helping.</li>
</ul>
<h2>Working a chat</h2>
<p>Accept (claim), reply, <strong>return to AI</strong> or close. One team member holds each chat, and only that person’s replies are accepted. The visitor sees who joined and is told when the chat is closed. Closing offers the <a href="${P}/ratings-and-transcripts">rating</a>.</p>
<h2>Chat statuses</h2>
<p>Every chat is its own conversation: <strong>All chats</strong>, <strong>Needs a person</strong>, <strong>Saved for follow-up</strong>, <strong>Visitor left</strong>, <strong>Closed</strong> and <strong>Mine</strong>.</p>
<h2>A live list</h2>
<p>The inbox refreshes itself. New requests are flagged in the browser tab title, with optional desktop alerts. Staff see the full conversation history.</p>
<h2>Visitor location</h2>
<p>With <a href="${P}/visitor-country-flags">Visitor country lookup</a> on, the inbox shows the city or state with the country, for example Delhi, IN or NJ, US.</p>
`,
        },
        {
          slug: 'team-availability',
          title: 'Team availability and the Online / Offline switch',
          excerpt: 'Team members are available while a NexoraX admin page is open and they are switched on.',
          html: `
<h2>Who counts as available</h2>
<p>A team member is <strong>available</strong> while a NexoraX admin page is open (for example the Support Inbox) <strong>and</strong> they are switched on. No time setup is needed.</p>
<p>The chat status shows how many team members are online now.</p>
<h2>Online / Offline switch</h2>
<p>Use the <strong>Online / Offline</strong> switch on the Support Inbox.</p>
<ul>
<li><strong>Online</strong>: the assistant answers first. A request for a person hands the chat to the team.</li>
<li><strong>Offline</strong>: the assistant tries first. If it can’t solve the question, it asks for the visitor’s details and saves an <a href="${P}/offline-messages">offline message</a>.</li>
</ul>
<h2>Working hours</h2>
<p>Each team member can set working hours per day in <strong>Team</strong>. Global business hours no longer make the chat say it is away.</p>
`,
        },
        {
          slug: 'offline-messages',
          title: 'Offline messages',
          excerpt: 'When your team is away, the assistant collects the visitor’s details and saves an offline message.',
          html: `
<p>When your team is away, the assistant still tries to help first. If it can’t solve the question, it asks for the visitor’s <strong>name</strong>, <strong>email</strong>, <strong>mobile</strong> and <strong>purpose</strong>, and saves them as a separate offline message.</p>
<p>The offline message form can also collect a topic, an order number, the message and consent.</p>
<h2>Working with offline messages</h2>
<ul>
<li>Messages are shown newest first.</li>
<li>Mark each one <strong>attended</strong> or <strong>not attended</strong>.</li>
<li>Delete messages you no longer need.</li>
</ul>
<p>Your site’s email service sends offline-message alerts.</p>
`,
        },
        {
          slug: 'ratings-and-transcripts',
          title: 'Ratings and emailed transcripts',
          excerpt: 'Visitors rate a chat from 1 to 5 stars and can email themselves a transcript.',
          html: `
<h2>Satisfaction rating</h2>
<p>After a chat ends, the visitor can rate it from <strong>1 to 5 stars</strong> and add an optional comment. A summary appears on the <a href="${P}/dashboard">Dashboard</a>.</p>
<h2>Email me a transcript</h2>
<p>The visitor types an email address and receives a copy of the chat.</p>
<aside data-callout="note"><p>Transcripts are offered only when an <strong>SMTP mail plugin is active</strong> and a <strong>test email has arrived</strong>. Use the test button in NexoraX Settings. A failed send is reported to the visitor, not shown as sent.</p></aside>
`,
        },
      ],
    },
    {
      slug: 'customers-orders',
      name: 'Customers and orders',
      description: 'Verify customers and help with WooCommerce orders.',
      icon: 'cart',
      articles: [
        {
          slug: 'customer-verification',
          title: 'Customer identity and verification',
          excerpt: 'Guests verify with an email one-time code before any order details are shown.',
          html: `
<p>Set this under <strong>NexoraX → Settings → Customer identity &amp; orders</strong>.</p>
<h2>Logged-in customers</h2>
<p>Customers who are logged in are recognised by their WordPress account.</p>
<h2>Guests</h2>
<p>Guests verify by an <strong>email one-time code</strong>. Codes are hashed, single-use and rate-limited. Order details are only shown after a verified code.</p>
<aside data-callout="note"><p>One-time codes are withheld from the conversation and never sent to the AI.</p></aside>
`,
        },
        {
          slug: 'woocommerce-help',
          title: 'WooCommerce orders in chat',
          excerpt: 'An optional recent-order picker with server-side ownership checks, compatible with HPOS.',
          html: `
<p>With WooCommerce active, customers can pick one of their <strong>recent orders</strong> in the chat and get help with it.</p>
<ul>
<li><strong>Ownership checks</strong> run on the server, so a customer only sees their own orders.</li>
<li>Guests must <a href="${P}/customer-verification">verify with a one-time code</a> first.</li>
<li>HPOS (WooCommerce order storage) is supported.</li>
</ul>
<p>Turn it on under <strong>NexoraX → Settings → Customer identity &amp; orders</strong>. When WooCommerce isn’t active, the order section is shown but disabled.</p>
`,
        },
      ],
    },
    {
      slug: 'privacy-security',
      name: 'Privacy and security',
      description: 'What is sent where, how data is protected and what happens on removal.',
      icon: 'shield',
      articles: [
        {
          slug: 'external-services',
          title: 'External services NexoraX uses',
          excerpt: 'Your AI provider, the optional ipbase.com country lookup and your site’s email service.',
          html: `
<p>Nothing is sent to these services unless the feature is turned on or you choose the provider.</p>
<table><thead><tr><th>Service</th><th>When</th><th>What is sent</th></tr></thead><tbody>
<tr><td>Your AI provider, connected in WordPress <strong>Settings &gt; Connectors</strong></td><td>Every time the assistant answers.</td><td>The visitor’s chat messages and the knowledge snippets needed for the answer. Governed by your provider’s terms.</td></tr>
<tr><td>ipbase.com (off by default)</td><td>Only after an administrator turns on <a href="${P}/visitor-country-flags">Visitor country flags</a>.</td><td>The visitor’s IP address and your ipbase.com API key.</td></tr>
<tr><td>Your site’s email service</td><td>Offline-message alerts and emailed transcripts.</td><td>The alert or transcript.</td></tr>
</tbody></table>
<p>ipbase.com: <a href="https://ipbase.com/terms-of-service/">Terms of service</a> · <a href="https://ipbase.com/privacy-policy/">Privacy policy</a></p>
`,
        },
        {
          slug: 'visitor-country-flags',
          title: 'Visitor country flags',
          excerpt: 'Optional, off by default: show each visitor’s country and city in the Support Inbox using ipbase.com.',
          html: `
<p>Turn it on under <strong>NexoraX → Settings → Visitors &amp; availability → Visitor country flags</strong>, and add your ipbase.com API key.</p>
<p>A background task looks up each visitor’s country from their IP address, for the country flag. The Support Inbox then shows the city or state with the country, for example Delhi, IN or NJ, US.</p>
<ul>
<li>The IP address is kept for up to 10 minutes, only until the lookup runs.</li>
<li>Your ipbase.com key is encrypted (AES-256-GCM).</li>
</ul>
<p>The same settings page has an External services table. See <a href="${P}/external-services">External services NexoraX uses</a>.</p>
`,
        },
        {
          slug: 'security',
          title: 'How NexoraX keeps chats secure',
          excerpt: 'Hashed visitor tokens, rate limits, escaped output and sensitive details kept away from the AI.',
          html: `
<ul>
<li>Staff actions require the support capability and a WordPress security check. Visitors reach only their own chat through a secret token.</li>
<li>Visitor tokens are stored as hashes, and sessions expire after inactivity.</li>
<li>All input is sanitised and all output escaped. Database queries use prepared statements.</li>
<li>The ipbase.com key is encrypted (AES-256-GCM). Your AI key is stored by WordPress, never by NexoraX.</li>
<li>Rate limits apply to chat, offline messages, transcripts and identity checks.</li>
<li>Passwords, one-time codes and card numbers are withheld from the conversation and never sent to the AI.</li>
<li>The site content index excludes drafts, private and password-protected content.</li>
</ul>
`,
        },
        {
          slug: 'data-removal',
          title: 'What happens to data on deactivation or deletion',
          excerpt: 'Deactivating never deletes data. Deleting the Free edition removes all NexoraX tables and settings.',
          html: `
<ul>
<li><strong>Deactivation</strong> never deletes data.</li>
<li><strong>Deleting the plugin</strong> in the Free edition removes all NexoraX tables and settings. This option is locked on.</li>
</ul>
<aside data-callout="warning"><p>Before you delete NexoraX, save anything you need from the Support Inbox and offline messages.</p></aside>
`,
        },
      ],
    },
    {
      slug: 'troubleshooting',
      name: 'Troubleshooting',
      description: 'Fix common problems and find answers.',
      icon: 'wrench',
      articles: [
        {
          slug: 'chat-not-showing',
          title: 'Customers can’t see the chat',
          excerpt: 'The public chat appears only after the AI is set up. Until then only administrators see it.',
          html: `
<p>The public chat is shown to customers only <strong>after the AI is set up</strong>. Until then, only logged-in administrators see it, with the setup steps.</p>
<ol>
<li>Connect your provider in WordPress <strong>Settings &gt; Connectors</strong>.</li>
<li>Run the <strong>Test connection</strong> in <strong>NexoraX → Settings</strong>.</li>
<li>Check the setup checklist on the <a href="${P}/dashboard">Dashboard</a>.</li>
</ol>
<p>See <a href="${P}/connect-your-ai-provider">Connect your AI provider</a>.</p>
`,
        },
        {
          slug: 'debug-and-self-test',
          title: 'Debug log and self-test',
          excerpt: 'Record errors with steps to fix, run a self-test that uses no AI tokens, and copy a log for developers.',
          html: `
<p>Go to <strong>NexoraX → Settings → Debug</strong>.</p>
<ul>
<li><strong>Error recording</strong> (optional), with steps to fix each error. Connection failures in the visitor’s browser are also recorded when debug logging is on.</li>
<li><strong>Self-test</strong>: checks NexoraX without using any AI tokens.</li>
<li><strong>Copy for developers</strong>: copies the log so you can share it with support.</li>
</ul>
`,
        },
        {
          slug: 'background-jobs',
          title: 'Background jobs',
          excerpt: 'NexoraX background jobs run on WordPress cron. On quiet sites, add a real cron job every minute.',
          html: `
<p>Background jobs, such as refreshing the site content index and the visitor country lookup, run on WordPress cron.</p>
<p>On sites where cron is turned off or the site is rarely visited, add a real cron job that loads <code>wp-cron.php</code> <strong>every minute</strong>. Your host can help.</p>
`,
        },
        {
          slug: 'faq',
          title: 'Frequently asked questions',
          excerpt: 'Accounts, API keys, costs and data removal.',
          html: `
<h2>Does it need a NexoraX account?</h2>
<p>No. The Free edition is standalone.</p>
<h2>Where is my API key stored?</h2>
<p>WordPress stores it. You enter it under <strong>Settings &gt; Connectors</strong>, which is part of WordPress 7.0 and later. NexoraX never stores the key or sends it to the browser, and does not write it to logs. Earlier versions kept a copy of the key in NexoraX settings; updating removes that copy.</p>
<h2>Who pays for the AI?</h2>
<p>AI provider charges are billed by your provider, not by NexoraX.</p>
<h2>What happens to data on deactivation or deletion?</h2>
<p>Deactivation never deletes data. In the Free edition, deleting the plugin removes all NexoraX tables and settings (this option is locked on).</p>
`,
        },
      ],
    },
  ],
}
