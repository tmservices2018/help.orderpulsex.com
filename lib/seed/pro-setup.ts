import type { SeedProduct } from '../seed'
import { GUIDES, type Guide, type Link } from './pro-setup-guides'

type Category = SeedProduct['categories'][number]
type Article = Category['articles'][number]

const P = '/orderpulsex-pro'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
/** Plain text → HTML: “a button or menu name” becomes bold, and "Message templates" a link. */
const rich = (s: string) =>
  esc(s)
    .replace(/, see “Message templates”/g, `, see <a href="${P}/message-templates">Message templates</a>`)
    .replace(/“([^”]+)”/g, '<strong>$1</strong>')
const link = ([name, url]: Link) => `<a href="${esc(url)}">${esc(name)}</a>`

function article(g: Guide): Article {
  const sample = g.channel !== 'email' && g.provider !== 'webhook'
  const template = sample && !['vonage'].includes(g.provider) && !(g.channel === 'sms' && g.provider === 'twilio')
  const india = ['msg91', 'fast2sms'].includes(g.provider)
  return {
    slug: g.slug,
    title: g.title,
    excerpt: g.excerpt,
    html: `
<p>${rich(g.intro)}</p>
<table><tbody>
<tr><th>Time</th><td>${rich(g.time)}</td></tr>
<tr><th>Cost</th><td>${rich(g.cost)}</td></tr>
</tbody></table>
<h2>What you need</h2>
<ul>
${g.needs.map((n) => `<li>${rich(n)}</li>`).join('\n')}
</ul>
<h2>Step by step</h2>
<ol>
${g.steps.map(([title, text, ...links]) => `<li><p><strong>${esc(title)}</strong></p><p>${rich(text)}</p>${links.length ? `<p>Go to: ${links.map(link).join(' · ')}</p>` : ''}</li>`).join('\n')}
</ol>
${template ? `<aside data-callout="tip"><p>Ready-made texts to copy are in <a href="${P}/${india ? 'sms-dlt-india' : 'message-templates'}">${india ? 'SMS in India: DLT registration' : 'Message templates: texts to copy'}</a>.</p></aside>` : ''}
<h2>What goes where in OrderPulseX</h2>
<table><thead><tr><th>Field in OrderPulseX</th><th>What to enter</th></tr></thead><tbody>
${g.paste.map(([f, v]) => `<tr><td><strong>${esc(f)}</strong></td><td>${rich(v)}</td></tr>`).join('\n')}
</tbody></table>
<p>Keys and passwords are stored encrypted on your own store and are never shown again.</p>
${g.provider === 'webhook' ? WEBHOOK : ''}
<h2>Check that it works</h2>
<p>${rich(g.test)}</p>
${g.channel === 'email' ? '' : `<aside data-callout="note"><p>Do you want to message customers too? Tick <strong>Customer</strong> under <strong>Who receives it, and when</strong>. By default only customers who agreed at checkout get a message. See <a href="${P}/customer-consent">Customer consent</a>.</p></aside>`}
<h2>If something goes wrong</h2>
<table><thead><tr><th>Problem</th><th>What to do</th></tr></thead><tbody>
${g.fix.map(([p, a]) => `<tr><td>${rich(p)}</td><td>${rich(a)}</td></tr>`).join('\n')}
</tbody></table>
<h2>Official pages</h2>
<ul>
${g.links.map((l) => `<li>${link(l)}</li>`).join('\n')}
</ul>
<p>We checked these steps on 31 December 2026. Services change their menus from time to time. If a name looks different, the official page is right. Stuck? <a href="${P}/get-support">Write to us</a> and name the step you are on.</p>
`,
  }
}

const WEBHOOK = `
<h2>What your tool receives</h2>
<pre><code>{
&nbsp;&nbsp;"event": "orderpulsex.notification",
&nbsp;&nbsp;"channel": "whatsapp",
&nbsp;&nbsp;"to": "+919876543210",
&nbsp;&nbsp;"for": "customer",
&nbsp;&nbsp;"message": "Hi Asha, your payment for order #1001 …",
&nbsp;&nbsp;"values": {
&nbsp;&nbsp;&nbsp;&nbsp;"{first_name}": "Asha",
&nbsp;&nbsp;&nbsp;&nbsp;"{order_number}": "1001",
&nbsp;&nbsp;&nbsp;&nbsp;"{order_total}": "₹499.00",
&nbsp;&nbsp;&nbsp;&nbsp;"{pay_link}": "https://yourstore.com/?…"
&nbsp;&nbsp;}
}</code></pre>
<ul>
<li><code>channel</code> is <code>whatsapp</code> or <code>sms</code>. <code>for</code> is <code>customer</code> or <code>owner</code>.</li>
<li>A message for you has other values: <code>{order_number}</code>, <code>{order_total}</code>, <code>{gateway}</code> and <code>{customer_name}</code>.</li>
<li>If you set a signing secret, each request has the header <code>X-OrderPulseX-Signature</code>. It is the HMAC-SHA256 of the request body with your secret, in hexadecimal. Compare it to be sure the request came from your store.</li>
<li>Answer with a status from 200 to 299. Anything else counts as failed.</li>
</ul>
<aside data-callout="note"><p>The phone number and order details go to the tool you connect. Mention it in your store’s privacy policy.</p></aside>
`

const of = (channel: Guide['channel']) => GUIDES.filter((g) => g.channel === channel).map(article)

const templates: Article = {
  slug: 'message-templates',
  title: 'Message templates: texts to copy',
  excerpt: 'Ready-made WhatsApp templates for your customer and for you, with the four variables in the right order.',
  featured: true,
  html: `
<p>WhatsApp only lets a store start a conversation with a text it has approved. This text is called a <strong>template</strong>. You create it once at your WhatsApp service and enter its name or ID in OrderPulseX.</p>
<h2>You need two templates</h2>
<p>One goes to your customer and one goes to you. OrderPulseX always sends <strong>four values in a fixed order</strong>, so each template needs exactly four variables.</p>
<table><thead><tr><th>Variable</th><th>Customer template</th><th>Your owner template</th></tr></thead><tbody>
<tr><td><code>{{1}}</code></td><td>First name</td><td>Order number</td></tr>
<tr><td><code>{{2}}</code></td><td>Order number</td><td>Amount</td></tr>
<tr><td><code>{{3}}</code></td><td>Amount with currency</td><td>Payment method</td></tr>
<tr><td><code>{{4}}</code></td><td>Payment link</td><td>Customer name</td></tr>
</tbody></table>
<aside data-callout="warning"><p>With fewer or more than four variables, the service refuses the message. If you don’t need a value, still keep its variable in the text.</p></aside>
<h2>Customer template</h2>
<ul>
<li><strong>Name:</strong> <code>payment_failed</code></li>
<li><strong>Category:</strong> Utility</li>
<li><strong>Text:</strong></li>
</ul>
<pre><code>Hi {{1}}, your payment for order {{2}} ({{3}}) did not go through. Your items are saved. You can finish your order here: {{4}} If you need help, please contact our store.</code></pre>
<p>Examples to enter when you are asked for samples: <code>Asha</code>, <code>1001</code>, <code>₹499.00</code> and the address of your store.</p>
<h2>Owner template</h2>
<ul>
<li><strong>Name:</strong> <code>payment_failed_owner</code></li>
<li><strong>Category:</strong> Utility</li>
<li><strong>Text:</strong></li>
</ul>
<pre><code>A payment failed on your store. Order {{1}}, amount {{2}}, payment method {{3}}, customer {{4}}. Open OrderPulseX to see what you can do.</code></pre>
<p>Examples: <code>1001</code>, <code>₹499.00</code>, <code>Razorpay</code>, <code>Asha Verma</code>.</p>
<h2>Rules that get a template approved</h2>
<ul>
<li>Use only small letters, numbers and underscores in the name.</li>
<li>Don’t start or end the text with a variable.</li>
<li>Don’t put two variables directly next to each other.</li>
<li>No discounts or advertising. With an offer in it, WhatsApp treats the template as Marketing, which costs more.</li>
<li>Write it in the language of your customers and choose that language in the form.</li>
</ul>
<h2>Which name or ID goes into OrderPulseX?</h2>
<table><thead><tr><th>Service</th><th>Enter under Message / template</th></tr></thead><tbody>
<tr><td><a href="${P}/setup-whatsapp-meta">WhatsApp Cloud API (Meta)</a></td><td>Template name</td></tr>
<tr><td><a href="${P}/setup-whatsapp-twilio">Twilio</a></td><td>Content SID, starts with HX</td></tr>
<tr><td><a href="${P}/setup-whatsapp-gupshup">Gupshup</a></td><td>Template ID</td></tr>
<tr><td><a href="${P}/setup-whatsapp-interakt">Interakt</a></td><td>Code name from the browser address</td></tr>
<tr><td><a href="${P}/setup-whatsapp-aisensy">AiSensy</a></td><td>Name of the API campaign</td></tr>
<tr><td><a href="${P}/setup-whatsapp-wati">WATI</a></td><td>Template name</td></tr>
</tbody></table>
<p>For SMS in India, see <a href="${P}/sms-dlt-india">SMS in India: DLT registration</a>.</p>
`,
}

const dlt: Article = {
  slug: 'sms-dlt-india',
  title: 'SMS in India: DLT registration',
  excerpt: 'Register your business, sender ID, SMS texts and store link on a DLT portal before you send SMS in India.',
  featured: true,
  html: `
<p>In India a business may only send SMS after it has registered on a <strong>DLT portal</strong>. This is a rule of the telecom regulator TRAI and applies to every SMS service. Without it, the phone companies block your messages.</p>
<p>Do you want to start faster? <a href="${P}/message-templates">WhatsApp</a> needs no DLT registration.</p>
<h2>What you need</h2>
<ul>
<li>The PAN of your business</li>
<li>A business document, such as a GST or Udyam (MSME) certificate</li>
<li>An ID of the person who registers, and a signed letter of authorization in the portal’s format</li>
<li>A payment method. In December 2026 the usual fee was ₹5,900 a year including GST. Check the portal before you pay.</li>
</ul>
<h2>Step by step</h2>
<ol>
<li><p><strong>Choose one portal</strong></p><p>One registration works for all phone companies. Any of these will do: <a href="https://www.vilpower.in/">Vi (Vilpower)</a>, <a href="https://trueconnect.jio.com/">Jio TrueConnect</a>, <a href="https://www.airtel.in/business/commercial-communication">Airtel</a>, <a href="https://www.ucc-bsnl.co.in/">BSNL</a>.</p></li>
<li><p><strong>Register your business</strong></p><p>Choose <strong>Principal Entity</strong> or <strong>Enterprise</strong>, not Telemarketer. Upload the documents and pay. After the approval, which often takes a few working days, you get your <strong>Entity ID</strong> (also called PE ID).</p></li>
<li><p><strong>Register your sender ID</strong></p><p>The portal calls it a <strong>Header</strong>. It is usually six letters that match your store’s name, for example MYSHOP.</p></li>
<li><p><strong>Allow your store’s link</strong></p><p>Add your store’s address, for example <code>https://yourstore.com/?</code>, to the allowed links. Portals call this <strong>URL whitelisting</strong> or <strong>CTA</strong>. Without it, SMS with a link are blocked.</p></li>
<li><p><strong>Register the two SMS texts</strong></p><p>Use the texts below. As the category choose a <strong>Service</strong> message, not Promotional. You get a DLT Template ID for each.</p></li>
<li><p><strong>Allow your SMS service to send for you</strong></p><p>This is called <strong>PE-TM binding</strong>. Your SMS service tells you which telemarketer to add on the portal.</p></li>
<li><p><strong>Enter everything at your SMS service</strong></p><p>Continue with <a href="${P}/setup-sms-msg91">MSG91</a> or <a href="${P}/setup-sms-fast2sms">Fast2SMS</a>.</p></li>
</ol>
<h2>Texts to register</h2>
<p>Replace <strong>MyShop</strong> with your store’s name. The name must be in the text.</p>
<p><strong>For your customer</strong></p>
<pre><code>Hi {#alphanumeric#}, payment for your MyShop order {#alphanumeric#} of {#alphanumeric#} did not go through. Finish your order: {#url#} - MyShop</code></pre>
<p>The values are: first name, order number, amount, payment link.</p>
<p><strong>For you</strong></p>
<pre><code>MyShop: payment failed for order {#alphanumeric#}, amount {#alphanumeric#}, method {#alphanumeric#}, customer {#alphanumeric#}. Open OrderPulseX for details.</code></pre>
<p>The values are: order number, amount, payment method, customer name.</p>
<ul>
<li>Since 2026 the general <code>{#var#}</code> is no longer accepted for new texts. Each variable needs its type. If your portal names the types differently, pick the matching one from its list.</li>
<li>Choose <strong>alphanumeric</strong> for the amount, because it includes the currency sign.</li>
<li>Portals prefer up to three variables. If you are asked why you need four, explain that the customer needs the name, order, amount and link to recognize the payment.</li>
</ul>
<aside data-callout="warning"><p>Portals limit a link to about 120 characters. The payment link uses about 90 characters plus your store’s address. If your store’s address is longer than about 25 characters, send yourself a test first. If the SMS is blocked, use WhatsApp for customers and SMS only for your own alerts.</p></aside>
<h2>Good to know</h2>
<ul>
<li>A text with a link and the ₹ sign is longer than one SMS, so the service counts it as several.</li>
<li>The approved text can’t be changed later. Register a new one instead.</li>
<li>More help: <a href="https://www.fast2sms.com/dlt-registration">Fast2SMS: DLT registration</a>, <a href="https://msg91.com/guide/steps-for-dlt-process-registration">MSG91: DLT registration</a>.</li>
</ul>
`,
}

const textlocal: Article = {
  slug: 'textlocal-closed',
  title: 'Textlocal has closed: what to use instead',
  excerpt: 'Textlocal ended its service in India on 31 October 2025 and in the UK on 30 November 2025. Switch to another service.',
  html: `
<p>Textlocal has ended its SMS service, including its API. In India it stopped on 31 October 2025 and in the UK on 30 November 2025. An old Textlocal key no longer sends anything.</p>
<h2>Switch to another service</h2>
<table><thead><tr><th>Your customers are in</th><th>Use</th></tr></thead><tbody>
<tr><td>India</td><td><a href="${P}/setup-sms-msg91">MSG91</a> or <a href="${P}/setup-sms-fast2sms">Fast2SMS</a></td></tr>
<tr><td>The UK and other countries</td><td><a href="${P}/setup-sms-twilio">Twilio</a> or <a href="${P}/setup-sms-vonage">Vonage</a></td></tr>
<tr><td>Anywhere, with a service that is not in the list</td><td><a href="${P}/setup-sms-webhook">A webhook</a></td></tr>
</tbody></table>
<ol>
<li>Set up the new account with the guide above.</li>
<li>Go to <strong>OrderPulseX → Settings → Notifications → SMS</strong> and choose the new service.</li>
<li>Paste the new details, click <strong>Save and turn on</strong> and then <strong>Send a test to me</strong>.</li>
</ol>
<p>In India you keep your DLT registration. You only add the new service as your telemarketer on the DLT portal. See <a href="${P}/sms-dlt-india">SMS in India: DLT registration</a>.</p>
`,
}

const smtp: Article = {
  slug: 'setup-email-smtp',
  title: 'Set up any other email server (Zoho, your host)',
  excerpt: 'Use Zoho Mail, your hosting company’s mailbox or any other SMTP server for OrderPulseX emails.',
  html: `
<p>Every mailbox that offers <strong>SMTP</strong> works with OrderPulseX, for example Zoho Mail or the mailbox from your hosting company.</p>
<h2>What you need</h2>
<ul>
<li>A mailbox on your own domain, for example orders@yourstore.com</li>
<li>Its SMTP details: server, port, encryption, user name and password. Your email company lists them in its help pages under “SMTP” or “outgoing mail”.</li>
</ul>
<h2>Step by step</h2>
<ol>
<li>Go to <strong>OrderPulseX → Settings → Notifications → Email delivery</strong>.</li>
<li>Choose <strong>An SMTP server</strong> and then <strong>Other SMTP server</strong>.</li>
<li>Enter the details from the table below.</li>
<li>Under <strong>From email</strong> enter the address of the same mailbox and click <strong>Save</strong>.</li>
<li>Click <strong>Send test email</strong>.</li>
</ol>
<table><thead><tr><th>Field in OrderPulseX</th><th>Zoho Mail</th><th>Your hosting company</th></tr></thead><tbody>
<tr><td><strong>SMTP server</strong></td><td><code>smtppro.zoho.com</code> for a paid account with your own domain, <code>smtp.zoho.com</code> for a free one</td><td>Often <code>mail.yourstore.com</code></td></tr>
<tr><td><strong>Port</strong> and <strong>Encryption</strong></td><td>587 with TLS, or 465 with SSL</td><td>587 with TLS, or 465 with SSL</td></tr>
<tr><td><strong>Username</strong></td><td>Your full email address</td><td>Usually your full email address</td></tr>
<tr><td><strong>Password</strong></td><td>The mailbox password, or an app password if you use two-factor sign-in</td><td>The mailbox password</td></tr>
</tbody></table>
<aside data-callout="note"><p>The Zoho server depends on where your account was opened. For example, accounts from India can use another ending. Zoho shows the exact server in your mail settings. See <a href="https://www.zoho.com/mail/help/zoho-smtp.html">Zoho: SMTP settings</a>.</p></aside>
<h2>If something goes wrong</h2>
<table><thead><tr><th>Problem</th><th>What to do</th></tr></thead><tbody>
<tr><td>The login is refused</td><td>Check the user name and password. With two-factor sign-in you need an app password.</td></tr>
<tr><td>No connection, or a timeout</td><td>Your hosting company may block outgoing mail ports. Ask them to open port 587, or use <a href="${P}/email-delivery">a service with an API key</a>.</td></tr>
<tr><td>The From address is refused</td><td>Use the address of the mailbox you log in with.</td></tr>
<tr><td>Emails arrive in spam</td><td>Ask your email company for the SPF and DKIM records and add them to your domain.</td></tr>
</tbody></table>
`,
}

export const proSetup: Category[] = [
  { slug: 'whatsapp-setup', name: 'WhatsApp setup', description: 'Step-by-step guides for each WhatsApp service: what you need, where to get each key and where to paste it.', icon: 'chat', articles: [templates, ...of('whatsapp')] },
  { slug: 'sms-setup', name: 'SMS setup', description: 'Step-by-step guides for each SMS service, and the DLT registration that India asks for.', icon: 'send', articles: [dlt, ...of('sms'), textlocal] },
  { slug: 'email-setup', name: 'Email setup', description: 'Step-by-step guides for each email service, so recovery emails and alerts reach the inbox.', icon: 'mail', articles: [...of('email'), smtp] },
]

const CATEGORY_SEO: Record<string, [string, string, string]> = {
  'whatsapp-setup': ['WhatsApp Setup Guides for WooCommerce', 'Set up WhatsApp in OrderPulseX Pro with Meta, Twilio, Gupshup, Interakt, AiSensy, WATI or a webhook. Every step, link and key, with texts to copy.', 'whatsapp woocommerce setup, whatsapp api key, whatsapp templates'],
  'sms-setup': ['SMS Setup Guides for WooCommerce', 'Set up SMS in OrderPulseX Pro with Twilio, MSG91, Vonage, Fast2SMS or a webhook. Every step, link and key, plus the DLT registration for India.', 'sms woocommerce setup, sms api key, dlt registration'],
  'email-setup': ['Email Setup Guides for WooCommerce', 'Set up email delivery in OrderPulseX Pro with SendGrid, Brevo, Postmark, Mailgun, Amazon SES, Gmail, Microsoft 365, Zoho or your own mail server.', 'woocommerce smtp setup, email api key, transactional email'],
}
const EXTRA_SEO: Record<string, [string, string, string]> = {
  'message-templates': ['WhatsApp Templates for Failed Payments', 'Copy ready-made WhatsApp templates for failed WooCommerce payments, with the four variables in the right order and the rules that get them approved.', 'whatsapp template payment failed, utility template, whatsapp template variables'],
  'sms-dlt-india': ['DLT Registration for WooCommerce SMS in India', 'Register for DLT before sending SMS in India: documents, portals, sender ID, allowed links and two ready-made SMS texts for failed WooCommerce payments.', 'dlt registration, dlt template url whitelisting, sms india woocommerce'],
  'textlocal-closed': ['Textlocal Has Closed: What to Use Instead', 'Textlocal ended its SMS service in India and the UK in 2025. See which SMS service to use in OrderPulseX Pro instead and how to switch in a few steps.', 'textlocal closed, textlocal alternative, textlocal shutdown'],
  'setup-email-smtp': ['Set Up Zoho or Any SMTP Server for WooCommerce', 'Send OrderPulseX Pro emails through Zoho Mail, your hosting company’s mailbox or any SMTP server: server, port, encryption, login and common errors.', 'zoho smtp woocommerce, smtp settings, hosting mailbox smtp'],
}
/** Merged into lib/seed/seo.ts. */
export const proSetupSeo: Record<string, [string, string, string]> = Object.fromEntries([
  ...Object.entries(CATEGORY_SEO).map(([k, v]) => [`orderpulsex-pro/category/${k}`, v]),
  ...Object.entries(EXTRA_SEO).map(([k, v]) => [`orderpulsex-pro/${k}`, v]),
  ...GUIDES.map((g) => [`orderpulsex-pro/${g.slug}`, g.seo]),
])
