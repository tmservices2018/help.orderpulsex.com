import type { SeedProduct } from '../seed'
import { allFeatures, checks, ordersExtra, recoverExtra, storeExtra } from './pro-features'
import { proSetup } from './pro-setup'

const P = '/orderpulsex-pro'
const FREE = '/orderpulsex'
const ACCOUNT = 'https://orderpulsex.com/customer'

/** A screenshot from the plugin, shown full width with an optional caption. Click opens the full-size image. */
const fig = (file: string, alt: string, w: number, h: number, caption = '') =>
  `<figure><a href="/guides/orderpulsex-pro/${file}"><img src="/guides/orderpulsex-pro/${file}" alt="${alt}" width="${w}" height="${h}"></a>${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`

/**
 * Written from the OrderPulseX Pro plugin (version 1.0.0, the first public release), which is the source of truth. Menu names match the plugin exactly.
 * Prices are placeholders filled by lib/prices.ts: never type one here. Pro is "coming soon" until the owner puts it on sale.
 */
export const orderpulsexPro: SeedProduct = {
  slug: 'orderpulsex-pro',
  name: 'OrderPulseX Pro',
  tagline: 'WhatsApp, SMS, reminders and longer reports for WooCommerce recovery',
  description:
    'Everything in the free OrderPulseX plugin, plus WhatsApp and SMS messages, automatic reminders in your own words, a help box for customers, Pay again, store holiday and reports you can export.',
  platform: 'WooCommerce plugin',
  accent: '#0b6e5f',
  status: 'coming_soon',
  website_url: 'https://orderpulsex.com/pricing',
  categories: [
    {
      slug: 'getting-started',
      name: 'Getting started',
      description: 'What Pro adds, how to install it and how to activate your license.',
      icon: 'rocket',
      articles: [
        {
          slug: 'what-is-orderpulsex-pro',
          title: 'What is OrderPulseX Pro?',
          excerpt: 'One plugin with everything in free OrderPulseX, plus WhatsApp, SMS, reminders, a customer help box and longer reports.',
          featured: true,
          html: `
<p>OrderPulseX Pro helps you win back orders whose payment failed or was never finished. It contains <strong>everything in the free OrderPulseX plugin</strong> and adds more ways to reach your customers and yourself.</p>
<aside data-callout="note"><p>OrderPulseX Pro is a paid plugin and is <strong>coming soon</strong>. You can see the plans on <a href="https://orderpulsex.com/pricing">orderpulsex.com/pricing</a>. The free plugin is ready to use today.</p></aside>
${fig('dashboard.webp', 'The OrderPulseX Pro Dashboard with the side menu, four figures for the last 30 days and a To do list', 1600, 778, 'The Pro Dashboard: what needs your attention, and what to do next.')}
<h2>What Pro adds</h2>
<table><thead><tr><th>Feature</th><th>What it does</th></tr></thead><tbody>
<tr><td><a href="${P}/recovery-emails">Recovery emails your way</a></td><td>Choose when they go out, write your own text, and send a 2nd and 3rd reminder.</td></tr>
<tr><td><a href="${P}/whatsapp-and-sms">WhatsApp and SMS</a></td><td>Message the customer, yourself or both, through your own provider account.</td></tr>
<tr><td><a href="${P}/customer-help-box">Customer help box</a></td><td>A friendly note with contact buttons the moment a payment fails.</td></tr>
<tr><td><a href="${P}/pay-again">Pay again button</a></td><td>Customers can pay again for a cancelled, unpaid order.</td></tr>
<tr><td><a href="${P}/stuck-orders">Stuck orders</a></td><td>Find and clear orders that were left “On hold”.</td></tr>
<tr><td><a href="${P}/reports-and-export">Reports and export</a></td><td>Monthly, quarterly and custom periods, with CSV and PDF.</td></tr>
<tr><td><a href="${P}/store-holiday">Store holiday</a></td><td>Pause orders for a few days while customers can still browse.</td></tr>
<tr><td><a href="${P}/get-support">Email support</a></td><td>Write to us from inside WordPress and follow the answer there.</td></tr>
</tbody></table>
<h2>Nothing is locked</h2>
<p>OrderPulseX Pro needs an active license. Every paid plan has every Pro feature. Plans differ only in how many websites they cover. See <a href="${P}/all-features">the full list of features</a> and <a href="${P}/plans-and-prices">Plans and prices</a>.</p>
<h2>Your data stays with you</h2>
<p>Customer names, emails, phone numbers and orders stay on your own store. See <a href="${P}/privacy">Privacy</a>.</p>
`,
        },
        {
          slug: 'install-and-connect',
          title: 'Install OrderPulseX Pro and activate your license',
          excerpt: 'Download the plugin from your account, install it and enter your license key. It takes about five minutes.',
          featured: true,
          html: `
<h2>What you need</h2>
<ul>
<li>WordPress 6.2 or newer, PHP 7.4 or newer and WooCommerce 8.0 or newer</li>
<li>An active OrderPulseX plan</li>
<li>A WordPress administrator account on the store</li>
</ul>
<h2>1. Download the plugin</h2>
<p>Sign in on orderpulsex.com, open <a href="${ACCOUNT}/plugins">Plugins</a> and download the <strong>OrderPulseX Pro</strong> ZIP file. Don’t unzip it.</p>
<h2>2. Install it</h2>
<ol>
<li>In WordPress, go to <strong>Plugins → Add New → Upload Plugin</strong>.</li>
<li>Choose the ZIP file, then click <strong>Install Now</strong> and <strong>Activate</strong>.</li>
</ol>
<p>Already using the free plugin? Keep it. See <a href="${P}/move-from-free">Move from free to Pro</a>.</p>
<h2>3. Activate your license</h2>
<p>Until a license is active, OrderPulseX Pro shows only this screen.</p>
${fig('connect-license.webp', 'The license screen: a field for the license key on the left, and the steps to get a license on the right', 1512, 749, 'OrderPulseX Pro in the WordPress menu, before a license is active.')}
<ol>
<li>Copy your license key from <a href="${ACCOUNT}/stores">Stores &amp; licenses</a> in your account. You also get it by email after payment.</li>
<li>In WordPress, open <strong>OrderPulseX Pro</strong> and paste it under <strong>I have a license key</strong>.</li>
<li>Click <strong>Activate license</strong>. The full plugin opens.</li>
</ol>
<p>No license yet? Click <strong>Get a license</strong>. The page <a href="${ACCOUNT}/get-license">Get your license</a> shows every step, from your account to the download, and where you are.</p>
<aside data-callout="tip"><p>Do you use several OrderPulseX plugins on one website? The <strong>OrderPulseX Activator</strong>, in the same list of downloads, activates them all at once. You sign in and don’t need to type a key.</p></aside>
<h2>4. First settings to check</h2>
<ol>
<li><a href="${P}/email-delivery">Email delivery</a>: choose how emails are sent, and send yourself a test.</li>
<li><a href="${P}/recovery-emails">Recovery emails</a>: tick <strong>Send automatically when a payment fails</strong>.</li>
<li><a href="${P}/owner-alerts">Your own alerts</a>: check that they go to an inbox you read.</li>
</ol>
`,
        },
        {
          slug: 'move-from-free',
          title: 'Move from the free plugin to Pro',
          excerpt: 'Pro takes over your free settings and history. The free plugin steps aside by itself, so don’t delete it.',
          html: `
<p>Install Pro while the free plugin is still there, then <a href="${P}/install-and-connect">activate your license</a>. You don’t need to export anything.</p>
<aside data-callout="note"><p>Until your license is active, the free plugin keeps looking after your store.</p></aside>
<h2>What happens when the license is active</h2>
<ul>
<li>Pro uses the <strong>same settings, reports and order history</strong>, so everything you set up is already there.</li>
<li>The free plugin is <strong>switched off and hidden</strong> from the Plugins list. This stops customers from getting the same email twice.</li>
<li>The OrderPulseX menu now opens Pro.</li>
</ul>
<h2>Going back to free</h2>
<p>Deactivate Pro in the Plugins list. If the free plugin is still installed, it switches on again by itself and looks after your store.</p>
<aside data-callout="warning"><p>Don’t delete the free plugin’s files to “clean up”. Both plugins share the same data, and deleting the free plugin can remove your OrderPulseX settings and reports.</p></aside>
`,
        },
        allFeatures,
      ],
    },
    {
      slug: 'recover-orders',
      name: 'Recovering orders',
      description: 'Reminders, the customer help box and the Pay again button.',
      icon: 'mail',
      articles: [
        {
          slug: 'recovery-emails',
          title: 'Recovery emails and reminders',
          excerpt: 'Send recovery emails automatically, choose the time, write your own text and add a 2nd and 3rd reminder.',
          featured: true,
          html: `
<p>Go to <strong>OrderPulseX → Settings → Failed-order recovery → Recovery emails</strong>.</p>
<h2>1. Send them automatically</h2>
${fig('recovery-emails.webp', 'The Recovery emails settings with Send automatically ticked and When to send set to 1 hour', 1484, 624)}
<ol>
<li>Tick <strong>Send automatically when a payment fails</strong>.</li>
<li>Under <strong>When to send</strong>, choose instantly, 15 or 30 minutes, or 1, 2, 4 or 12 hours after the payment fails.</li>
<li>Click <strong>Save</strong>.</li>
</ol>
<p>One hour is a good start, because many customers try again by themselves in the first hour. The email is skipped if the customer pays in the meantime.</p>
<aside data-callout="note"><p>Automatic emails are not sent at night. An email that is due between 22:00 and 08:00 (your store’s time) goes out at 08:00.</p></aside>
<h2>2. Add a 2nd and 3rd reminder</h2>
${fig('follow-up-reminders.webp', 'Follow-up reminders: the 2nd reminder after 1 day and the 3rd after 3 days', 1484, 578)}
<p>Tick <strong>Send a 2nd and 3rd reminder if the first email goes unanswered</strong>, then choose when each one goes out. The times are counted from the first email, from 12 hours up to 1 week. The wording gets a little more direct each time, and each reminder is skipped once the customer pays. Nothing is sent after the third.</p>
<h2>3. Write your own text</h2>
<p>Under <strong>Email text</strong> you can change the subject and the message. Words in curly brackets are replaced with the real order details:</p>
<table><thead><tr><th>Type this</th><th>The customer sees</th></tr></thead><tbody>
<tr><td><code>{first_name}</code></td><td>Their first name</td></tr>
<tr><td><code>{order_number}</code>, <code>{order_total}</code></td><td>The order number and amount</td></tr>
<tr><td><code>{items}</code> on its own line</td><td>The table of products</td></tr>
<tr><td><code>{pay_link}</code> on its own line</td><td>The <strong>Complete my order</strong> button</td></tr>
<tr><td><code>{failure_hint}</code></td><td>A short tip that fits the reason, for example to try another card</td></tr>
<tr><td><code>{store_name}</code>, <code>{store_url}</code></td><td>Your store’s name and address</td></tr>
</tbody></table>
<p>Click <strong>Preview</strong> to see the result, or <strong>Reset to default</strong> to bring back the built-in text. Your signature is set under <strong>Settings → Notifications → Email delivery</strong>.</p>
<h2>Send one by hand</h2>
<p>Open <strong>Orders → Failed orders</strong> or <strong>Not completed</strong> and click <strong>Send recovery email</strong> on the order. You can send another one after 12 hours.</p>
`,
        },
        {
          slug: 'customer-help-box',
          title: 'Customer help box',
          excerpt: 'Show customers a friendly note with WhatsApp, phone and email buttons as soon as their payment fails.',
          html: `
<p>When a payment fails, many customers don’t know whether they were charged and simply leave. The help box tells them their order is saved and gives them a way to try again or reach you.</p>
${fig('help-box.webp', 'The help box: Payment not completed, a reassuring message, and links to try again, chat on WhatsApp, call or email', 1600, 321, 'What the customer sees. It takes the style of your theme.')}
<h2>Turn it on</h2>
<ol>
<li>Go to <strong>OrderPulseX → Settings → Failed-order recovery → Customer help box</strong>.</li>
<li>Tick <strong>Show the help box to customers when their payment fails</strong>.</li>
<li>Fill in at least one contact: WhatsApp number, phone number or email. Start the WhatsApp number with your country code, for example +91.</li>
<li>Write your own message if you like, then click <strong>Save</strong>.</li>
</ol>
${fig('help-box-settings.webp', 'The Customer help box settings with WhatsApp number, phone number, email and an optional message', 1484, 1210)}
<p>Only the contacts you fill in are shown. WhatsApp opens with the order number already typed, so you know at once which order it is about.</p>
<h2>Where it appears</h2>
<p>Only on the order page and the payment page of an order whose payment failed. It is never shown anywhere else in your shop.</p>
<h2>Change how it looks</h2>
<p>It uses your theme’s colors by default. To change the colors, font or buttons, see <a href="${P}/colours-and-style">Colors and style</a>.</p>
`,
        },
        {
          slug: 'pay-again',
          title: 'Pay again for a cancelled order',
          excerpt: 'Customers can pay for a cancelled, unpaid order from My account → Orders. One click refills the cart and opens checkout.',
          featured: true,
          html: `
<p>WooCommerce shows a <strong>Pay</strong> button for pending and failed orders, but not for cancelled ones. With OrderPulseX Pro the customer gets a <strong>Pay again</strong> button there too. It is on from the start.</p>
${fig('pay-again.webp', 'A cancelled order in the customer’s account with a note and a Pay again button', 1360, 770, 'The customer opens the cancelled order in My account → Orders.')}
<h2>What happens when the customer clicks</h2>
<ol>
<li>The same items go back in the cart, at <strong>today’s prices</strong>.</li>
<li>Checkout opens and the customer pays.</li>
<li>The payment makes a <strong>new order</strong>. The cancelled order stays as it is.</li>
<li>The sale is counted as recovered. You find it under <strong>Orders → Recovered</strong>, with <strong>Pay again in order history</strong> as its source.</li>
</ol>
<h2>When the button is not shown</h2>
<ul>
<li>The order has a payment or a refund, so nobody can pay twice.</li>
<li>A newer order for the same items is already paid or on hold.</li>
<li>Nothing in the order can be bought any more, for example because it is out of stock.</li>
<li>The order is a subscription order.</li>
<li>The order is older than the number of days you chose.</li>
<li>Your store is on <a href="${P}/store-holiday">holiday</a>.</li>
<li>The order was placed without an account. Guests have no order history.</li>
</ul>
<h2>Settings</h2>
<p>Go to <strong>OrderPulseX → Settings → Failed-order recovery → Pay again button</strong>.</p>
${fig('pay-again-settings.webp', 'The Pay again settings: which cancelled orders, how long the button shows, button text and message', 1484, 1230)}
<ul>
<li><strong>Which cancelled orders</strong>: all unpaid ones, or not the ones your store cancelled.</li>
<li><strong>Show the button for</strong>: 7, 15, 30, 60 or 90 days after the order was placed, or always.</li>
<li><strong>Button text</strong> and <strong>Message on the order page</strong>: use your own words, or reset them to the default.</li>
</ul>
`,
        },
        ...recoverExtra,
      ],
    },
    {
      slug: 'messages-alerts',
      name: 'Messages and alerts',
      description: 'WhatsApp, SMS, email delivery, customer consent and your own alerts.',
      icon: 'chat',
      articles: [
        {
          slug: 'whatsapp-and-sms',
          title: 'Set up WhatsApp and SMS',
          excerpt: 'Connect your own WhatsApp or SMS provider, choose who gets a message and when, and send yourself a test.',
          featured: true,
          html: `
<p>OrderPulseX Pro sends WhatsApp and SMS messages through <strong>your own account</strong> with a provider. You pay the provider directly, and messages go straight from your store to the provider. We never see them.</p>
${fig('whatsapp.webp', 'The WhatsApp settings: a recommended service, four steps, a list of services, and a step-by-step guide beside the fields', 1484, 1420, 'Settings → Notifications → WhatsApp. The guide for the service you pick is on the same screen.')}
<h2>Set it up</h2>
<ol>
<li>Go to <strong>OrderPulseX → Settings → Notifications → WhatsApp</strong> or <strong>SMS</strong>.</li>
<li>Under <strong>Choose your service</strong>, pick a provider. Not sure? Start with the one marked <strong>Recommended</strong>.</li>
<li>Follow the steps on the left to get your keys, and paste them under <strong>Paste your details here</strong>.</li>
<li>Click <strong>Save and turn on</strong>.</li>
<li>Under <strong>You (store owner)</strong>, enter your own number with country code and click <strong>Save</strong>. Then click <strong>Send a test to me</strong>.</li>
</ol>
<aside data-callout="note"><p>Right after you activate your license, the guide can take a few minutes to appear. Until then you see a link to the provider’s official page.</p></aside>
<h2>Services you can use</h2>
<table><thead><tr><th>WhatsApp</th><th>Good for</th></tr></thead><tbody>
<tr><td><a href="${P}/setup-whatsapp-meta">WhatsApp Cloud API (Meta)</a></td><td>No monthly fee on top. More steps to set up.</td></tr>
<tr><td><a href="${P}/setup-whatsapp-twilio">Twilio</a></td><td>Most countries. Quick to try with a test number.</td></tr>
<tr><td><a href="${P}/setup-whatsapp-gupshup">Gupshup</a></td><td>India. Guides you through Meta’s approval.</td></tr>
<tr><td><a href="${P}/setup-whatsapp-interakt">Interakt</a></td><td>Small shops in India, with a shared inbox.</td></tr>
<tr><td><a href="${P}/setup-whatsapp-aisensy">AiSensy</a></td><td>India, if you also send campaigns.</td></tr>
<tr><td><a href="${P}/setup-whatsapp-wati">WATI</a></td><td>Teams that answer customers together.</td></tr>
<tr><td><a href="${P}/setup-whatsapp-webhook">Any other service (webhook)</a></td><td>Through Zapier, Make, n8n or your own script.</td></tr>
</tbody></table>
<table><thead><tr><th>SMS</th><th>Good for</th></tr></thead><tbody>
<tr><td><a href="${P}/setup-sms-twilio">Twilio</a></td><td>Most countries.</td></tr>
<tr><td><a href="${P}/setup-sms-vonage">Vonage</a></td><td>Many countries, with your store’s name as the sender where allowed.</td></tr>
<tr><td><a href="${P}/setup-sms-msg91">MSG91</a></td><td>India.</td></tr>
<tr><td><a href="${P}/setup-sms-fast2sms">Fast2SMS</a></td><td>India.</td></tr>
<tr><td><a href="${P}/setup-sms-webhook">Any other service (webhook)</a></td><td>Through Zapier, Make, n8n or your own script.</td></tr>
</tbody></table>
<p>Textlocal ended its service in 2025. See <a href="${P}/textlocal-closed">what to use instead</a>.</p>
<h2>Who receives it, and when</h2>
<ul>
<li><strong>Customer</strong>: a message with the link to finish paying, sent to the phone number on the order.</li>
<li><strong>You</strong>: an alert to your own number.</li>
</ul>
<p>Each one has its own time, from instantly to 12 hours after the payment fails. Nothing is sent if the customer pays before that. Customers are not messaged between 22:00 and 08:00 (your store’s time).</p>
<aside data-callout="warning"><p>By default, WhatsApp and SMS go only to customers who ticked the box at checkout. See <a href="${P}/customer-consent">Customer consent</a>.</p></aside>
<h2>Message templates</h2>
<p>WhatsApp only allows <strong>approved templates</strong> for messages a business starts. In India, SMS also needs a DLT-registered sender and template. With Meta, MSG91, Gupshup, Interakt, AiSensy, WATI and Fast2SMS, enter the approved template name or ID in the <strong>Message / template</strong> box instead of a text.</p>
<p>Copy our ready-made texts: <a href="${P}/message-templates">Message templates</a> for WhatsApp, and <a href="${P}/sms-dlt-india">SMS in India: DLT registration</a>.</p>
<h2>A message didn’t arrive?</h2>
<ul>
<li>Open <a href="${P}/messages-sent">Orders → Messages sent</a>. A failed message can be retried there.</li>
<li>Open the order in WooCommerce. Its notes say what was sent, or why it was not.</li>
<li>In the settings, open <strong>If something goes wrong</strong> under your provider’s guide.</li>
</ul>
`,
        },
        {
          slug: 'phone-and-whatsapp-at-checkout',
          title: 'Ask for a mobile and WhatsApp number at checkout',
          excerpt: 'Choose which number customers must give, and reach them from an order with one click on WhatsApp or Call.',
          html: `
<p>With a phone number you can reach a customer quickly when a payment fails or a delivery needs a question answered. OrderPulseX Pro asks for it together with the shipping details, right below the address. It is off until you turn it on. This article describes version 1.0.3 or newer.</p>
<h2>Turn it on</h2>
<ol>
<li>Go to <strong>OrderPulseX → Settings → Your store → Phone &amp; WhatsApp at checkout</strong>.</li>
<li>Tick <strong>Ask for these numbers with the shipping details</strong>.</li>
<li>Under <strong>What must the customer give?</strong>, choose one card.</li>
<li>Click <strong>Save</strong>, then place one test order in your store.</li>
</ol>
${fig('phone-whatsapp-settings.webp', 'Phone and WhatsApp at checkout settings with six choices', 1124, 1056)}
<h2>The choices</h2>
<table><thead><tr><th>Choice</th><th>What the customer sees</th></tr></thead><tbody>
<tr><td>Mobile required</td><td>Both fields. Only the mobile number must be filled in. Recommended for most stores.</td></tr>
<tr><td>WhatsApp required</td><td>Both fields. Only the WhatsApp number must be filled in.</td></tr>
<tr><td>Both required</td><td>Both fields must be filled in.</td></tr>
<tr><td>At least one of the two</td><td>The customer picks which number to give, but cannot order without one.</td></tr>
<tr><td>Both optional</td><td>Both fields, and nobody is stopped from ordering.</td></tr>
<tr><td>Mobile only, required</td><td>No WhatsApp field.</td></tr>
</tbody></table>
<p>Customers whose WhatsApp is on the same number tick <strong>WhatsApp is on the same mobile number</strong> and don’t type it twice. You can change this text and the name of the WhatsApp field, or reset them to the default.</p>
${fig('shipping-details-numbers.webp', 'Shipping address form with a phone and a WhatsApp number', 1184, 1010)}
<h2>When the order goes to someone else</h2>
<p>If the customer ships to a different address, that form asks for the mobile and WhatsApp number of the person who receives the delivery. The same choice applies there. The order page then shows <strong>WhatsApp</strong> and <strong>Call</strong> for both people.</p>
<p>Customers with an account can change their numbers under <strong>My account → Addresses</strong>.</p>
<h2>Contact a customer from an order</h2>
<p>Failed, not completed, stuck and cash on delivery orders show a <strong>WhatsApp</strong> and a <strong>Call</strong> button. They are also in the OrderPulseX box on the order page.</p>
${fig('order-contact-buttons.webp', 'A failed order with WhatsApp and Call buttons', 1656, 424)}
<p>WhatsApp opens with your own message already typed. Nothing is sent until you press Send. Change the text under <strong>Your quick WhatsApp message</strong>. <code>{pay_link}</code> adds the link to finish an unpaid order.</p>
<h2>Good to know</h2>
<ul>
<li>While this is on, your choice here decides whether the mobile field is required, instead of WooCommerce’s own setting. Switch it off and your checkout is as it was before.</li>
<li>If another plugin already added a WhatsApp field to your checkout, it is used and not added twice. If you still see two, choose <strong>Mobile only, required</strong>.</li>
<li>Automatic WhatsApp messages go to the WhatsApp number, and SMS to the mobile number. If the customer gave only one, it is used for both.</li>
<li>Automatic messages still need the customer’s agreement. See <a href="${P}/customer-consent">Customer consent</a>.</li>
<li>You can correct the WhatsApp numbers on the order page, in the billing and the shipping details.</li>
<li>Express buttons such as Apple Pay can skip checkout fields. Test them after you turn this on.</li>
<li>It works with the classic checkout and, from WooCommerce 8.9, with the block checkout. The “same number” box in the block checkout needs WooCommerce 9.9.</li>
</ul>
`,
        },
        {
          slug: 'customer-consent',
          title: 'Customer consent for WhatsApp and SMS',
          excerpt: 'An unticked box at checkout asks customers whether they want messages. Only those who tick it get WhatsApp or SMS.',
          html: `
<p>WhatsApp and many countries expect customers to agree before you message them. OrderPulseX Pro asks for you.</p>
<p>Go to <strong>OrderPulseX → Settings → Your store → Customer consent</strong>.</p>
<h2>The two choices</h2>
<ul>
<li><strong>Ask at checkout (recommended)</strong>: customers see a box that is never ticked in advance. Only those who tick it get WhatsApp and SMS. Their answer and the time are saved on the order.</li>
<li><strong>Do not ask</strong>: every customer who gave a phone number can be messaged. Choose this only if you already collect consent another way.</li>
</ul>
<p>You can change the wording next to the box, or reset it to the default: “Send me order updates and payment reminders by WhatsApp or SMS.”</p>
<h2>Good to know</h2>
<ul>
<li>Emails are not affected by this setting.</li>
<li>If a message is skipped because the customer didn’t agree, a note on the order says so.</li>
<li>It works with the classic checkout and, from WooCommerce 8.9, with the block checkout.</li>
</ul>
`,
        },
        {
          slug: 'owner-alerts',
          title: 'Alerts for you: email, pop-up and sales alarm',
          excerpt: 'Choose how you hear about a failed payment, and get told when a busy store suddenly stops selling.',
          html: `
<p>Open <strong>OrderPulseX → Notifications</strong> to see every alert on one page and whether it is active. Click a card to set it up.</p>
<h2>Owner email alert</h2>
<p>An email to you when a payment fails, with the order, amount and payment method. It is on from the start and goes to your site’s admin email. You can change:</p>
<ul>
<li>the address it goes to,</li>
<li>when it is sent, from instantly to 12 hours later,</li>
<li>the subject and the message.</li>
</ul>
<h2>In-dashboard alerts</h2>
<p>A small pop-up inside WordPress admin. During a gateway outage it can get busy, so you can limit it:</p>
<ul>
<li><strong>How often to pop up</strong>: every failure, or at most once every 5, 15, 30 or 60 minutes.</li>
<li><strong>Minimum severity to show</strong>: every failure, or only when 3 or more payments fail within 15 minutes.</li>
</ul>
<p>When a customer leaves the payment page without paying, you also get this pop-up, and the order is listed under <strong>Orders → Not completed</strong>.</p>
<h2>Sales alarm</h2>
<p>Tells you when no order was completed for a number of hours during your normal selling hours. This is often the first sign that a payment gateway has stopped working. Choose:</p>
<ul>
<li>your trading days, and the hours your store normally sells,</li>
<li>after how many hours without a completed order you want to know,</li>
<li>whether you want to be reminded if it stays quiet,</li>
<li>where it reaches you: email, WordPress dashboard, WhatsApp or SMS.</li>
</ul>
<aside data-callout="note"><p>For the sales alarm on WhatsApp or SMS you need a provider that can send plain text: Twilio, Vonage or a webhook.</p></aside>
<p>Step by step: <a href="${P}/sales-alarm">Set up the sales alarm</a>.</p>
<h2>WhatsApp and SMS alerts</h2>
<p>You can also get failed-payment alerts on your phone. See <a href="${P}/whatsapp-and-sms">Set up WhatsApp and SMS</a>.</p>
`,
        },
        {
          slug: 'email-delivery',
          title: 'Email delivery: make sure emails arrive',
          excerpt: 'Connect an email service with an API key or SMTP so recovery emails and alerts reach the inbox, not spam.',
          html: `
<p>By default WordPress sends the emails itself. That works straight away, but they often land in spam. A few minutes here make a big difference.</p>
<h2>Connect an email service</h2>
<ol>
<li>Go to <strong>OrderPulseX → Settings → Notifications → Email delivery</strong>.</li>
<li>Choose how to send:
<ul>
<li><strong>A provider’s API key</strong> (recommended): SendGrid, Brevo, Postmark or Mailgun.</li>
<li><strong>An SMTP server</strong>: Amazon SES, Google, Microsoft 365, Zoho or your own host.</li>
</ul></li>
<li>Pick your service and follow its guide from the table below, then paste your key or login.</li>
<li>Enter a <strong>From email</strong> that is verified with that provider.</li>
<li>Click <strong>Save</strong>, then <strong>Send test email</strong>.</li>
</ol>
<p>This is only for emails that OrderPulseX sends. Your store’s other emails are not changed.</p>
<h2>Choose your email service</h2>
<table><thead><tr><th>Service</th><th>Good for</th></tr></thead><tbody>
<tr><td><a href="${P}/setup-email-brevo">Brevo</a></td><td>Small stores: 300 free emails a day</td></tr>
<tr><td><a href="${P}/setup-email-sendgrid">SendGrid</a></td><td>Growing stores. Free for the first 60 days.</td></tr>
<tr><td><a href="${P}/setup-email-postmark">Postmark</a></td><td>Fast delivery of alerts and reminders</td></tr>
<tr><td><a href="${P}/setup-email-mailgun">Mailgun</a></td><td>Many emails. 100 free a day.</td></tr>
<tr><td><a href="${P}/setup-email-amazon-ses">Amazon SES</a></td><td>Very many emails at a low price. The most technical one.</td></tr>
<tr><td><a href="${P}/setup-email-gmail">Gmail or Google Workspace</a></td><td>A small store that already uses a Google mailbox</td></tr>
<tr><td><a href="${P}/setup-email-microsoft-365">Microsoft 365</a></td><td>Only if you must. Microsoft is ending this sign-in.</td></tr>
<tr><td><a href="${P}/setup-email-smtp">Zoho, your host or any SMTP server</a></td><td>A mailbox you already have</td></tr>
</tbody></table>
<p>The free limits are from December 2026 and are set by each service.</p>
<h2>Signature</h2>
<p>Under <strong>Email signature</strong> you choose how every email to your customers is signed. You can use bold text, a link or your phone number.</p>
<h2>An email failed?</h2>
<p><strong>Recent email sends</strong> at the bottom of the page lists the last 50 emails. For each failed one you see the reason, in plain words where possible, and the mail server’s own message.</p>
`,
        },
        {
          slug: 'messages-sent',
          title: 'See every message that was sent',
          excerpt: 'Orders → Messages sent lists each email, WhatsApp, SMS and alert with its result, and lets you resend or retry.',
          html: `
<p>Go to <strong>OrderPulseX → Orders → Messages sent</strong>.</p>
${fig('messages-sent.webp', 'Messages sent: a chart of the last 14 days, filters, and a table with time, event, channel, order and result', 1600, 991)}
<ul>
<li>The chart shows the last 14 days, by channel.</li>
<li>Filter by type, result, date or order number.</li>
<li><strong>View email</strong> shows a recovery email exactly as the customer received it. Copies are kept for 30 days.</li>
<li><strong>Resend</strong> sends a message again. <strong>Retry</strong> tries a failed one again.</li>
</ul>
<h2>What the results mean</h2>
<table><thead><tr><th>Result</th><th>Meaning</th></tr></thead><tbody>
<tr><td><strong>Sent</strong></td><td>The email server or provider accepted it.</td></tr>
<tr><td><strong>Failed</strong></td><td>It was refused. The reason is shown next to it.</td></tr>
<tr><td><strong>Skipped</strong></td><td>It was no longer needed or not allowed, for example because the customer had already paid.</td></tr>
</tbody></table>
<p>Email addresses and phone numbers are partly hidden in this list.</p>
`,
        },
      ],
    },
    ...proSetup,
    {
      slug: 'orders-reports',
      name: 'Orders and reports',
      description: 'Work through failed orders, clear stuck ones and export your figures.',
      icon: 'chart',
      articles: [
        {
          slug: 'orders-screen',
          title: 'The Orders screens',
          excerpt: 'Failed, Not completed, Recovered, Cash on delivery, Stuck orders and Messages sent, and what to do on each one.',
          html: `
<p>Open <strong>OrderPulseX → Orders</strong>. The tabs split your orders by what they need from you.</p>
${fig('orders.webp', 'The Failed orders screen with tabs, four figures, date filters and an order card with a Send recovery email button', 1600, 991)}
<table><thead><tr><th>Tab</th><th>What is in it</th><th>What to do</th></tr></thead><tbody>
<tr><td><strong>Failed</strong></td><td>The bank or gateway refused the payment.</td><td>Send a reminder.</td></tr>
<tr><td><strong>Not completed</strong></td><td>The customer started paying and left.</td><td>Send a reminder. Many can still be won back.</td></tr>
<tr><td><strong>Recovered</strong></td><td>Failed first, paid later.</td><td>Nothing. See what worked.</td></tr>
<tr><td><strong>Cash on delivery</strong></td><td>COD orders of the last 30 days: delivered, open or lost.</td><td>Check the open ones.</td></tr>
<tr><td><strong>Stuck orders</strong></td><td>Orders left “On hold” too long.</td><td>See <a href="${P}/stuck-orders">Stuck orders</a>.</td></tr>
<tr><td><strong>Messages sent</strong></td><td>Every message and its result.</td><td>See <a href="${P}/messages-sent">Messages sent</a>.</td></tr>
</tbody></table>
<h2>Work on the best chances first</h2>
<p><strong>Sort: Priority</strong> puts the orders you are most likely to win back at the top. It looks at the order value, whether the customer has bought before, how fresh the order is and whether a reminder was sent. Click <strong>Sort: Newest</strong> to go back to the newest first.</p>
<h2>Find an order</h2>
<p>Choose a period from <strong>Today</strong> to <strong>All (2 years)</strong>, or open <strong>More filters</strong> for dates, payment gateway, order number, name, email or phone.</p>
<h2>COD statuses</h2>
<p>If your shipping plugin adds its own statuses, such as RTO or Returned, open <strong>Which statuses count as Delivered or Lost?</strong> on the Cash on delivery tab and tick the right ones.</p>
<p>The free guide explains the order cards in detail: <a href="${FREE}/failed-orders-list">The Failed orders list</a>.</p>
`,
        },
        {
          slug: 'stuck-orders',
          title: 'Stuck orders: clear “On hold” orders in one go',
          excerpt: 'Find bank transfer, cheque and COD orders left On hold too long, and update, cancel or email several at once.',
          html: `
<p>An order that waits for a bank transfer or cheque stays <strong>On hold</strong> until somebody checks it, and is easy to forget. OrderPulseX Pro lists the ones that have waited too long, the oldest first.</p>
<h2>Clear them</h2>
<ol>
<li>Go to <strong>OrderPulseX → Orders → Stuck orders</strong>.</li>
<li>Tick the orders, or use <strong>Select all</strong>.</li>
<li>Choose a <strong>Bulk action</strong> and click <strong>Apply</strong>.</li>
</ol>
<table><thead><tr><th>Action</th><th>Use it when</th></tr></thead><tbody>
<tr><td><strong>Mark as Processing</strong></td><td>You have received the money.</td></tr>
<tr><td><strong>Email the customer a status update</strong></td><td>You are still waiting and want to let them know.</td></tr>
<tr><td><strong>Cancel</strong></td><td>The payment is not going to come.</td></tr>
</tbody></table>
<p>You are asked to confirm first, because WooCommerce may email the customers. Every change is noted on the order.</p>
<h2>Choose how long is too long</h2>
${fig('stuck-orders-setting.webp', 'The Stuck order alerts setting: flag an On hold order after 24 hours', 1484, 802)}
<p>Go to <strong>Settings → Failed-order recovery → Stuck order alerts</strong> and choose 4, 8, 12, 24, 48 or 72 hours. If your customers usually pay by bank transfer, 48 or 72 hours fits better.</p>
`,
        },
        {
          slug: 'reports-and-export',
          title: 'Reports, order analytics and export',
          excerpt: 'Compare periods up to 90 days, see which payment method recovers best, and download CSV or a printable PDF report.',
          html: `
<h2>Reports → Overview</h2>
<p>Choose <strong>Today</strong>, <strong>Last 7 days</strong>, <strong>Monthly</strong>, <strong>Quarterly</strong> or your own dates (up to 90 days). You see sales, failed payments, sales recovered and the recovery rate, each compared with the period before.</p>
<p><strong>Recovery rate by payment method</strong> shows which gateway loses you the most sales, and how many of them came back.</p>
<h2>Export a report</h2>
<ul>
<li><strong>Download CSV</strong> opens in Excel or Google Sheets.</li>
<li><strong>Open printable report (PDF)</strong> opens in a new tab. Use your browser’s <strong>Print</strong> and choose <strong>Save as PDF</strong>.</li>
</ul>
<h2>Reports → Order analytics</h2>
<p>A list of all orders in a period. Filter by type (paid, failed, not completed, cash on delivery, stuck or recovered), payment method, name or email. <strong>Download CSV</strong> gives you exactly the orders in the table.</p>
<aside data-callout="warning"><p>The order analytics file contains customer names and emails. Keep it somewhere safe.</p></aside>
<h2>The numbers look wrong?</h2>
<p>They are brought up to date when you open the page. If you changed many orders at once, click <strong>Recount now</strong>. Your orders are not changed.</p>
`,
        },
        ...ordersExtra,
      ],
    },
    checks,
    {
      slug: 'your-store',
      name: 'Your store',
      description: 'Pause orders for a holiday, and match OrderPulseX to your brand.',
      icon: 'cart',
      articles: [
        {
          slug: 'store-holiday',
          title: 'Store holiday: pause orders for a while',
          excerpt: 'Stop new orders during a break while customers can still browse, with your own message and a reopening date.',
          html: `
<p>Use this when you are away, counting stock or closed for a festival.</p>
${fig('store-holiday.webp', 'The Store holiday settings: what customers can do, start and reopening dates, and the message to customers', 1484, 1720)}
<h2>Turn it on</h2>
<ol>
<li>Go to <strong>OrderPulseX → Settings → Your store → Store holiday</strong>.</li>
<li>Tick <strong>Turn on store holiday</strong>.</li>
<li>Choose what customers can do: <strong>Browse only</strong>, or <strong>Add to cart, message at checkout</strong>.</li>
<li>Set a <strong>Start date</strong> to plan ahead, and a <strong>Reopening date</strong> so the store opens again by itself. Both are optional.</li>
<li>Change the message if you like, then click <strong>Save</strong>.</li>
</ol>
<p>While it is on, a red <strong>Store on holiday</strong> marker shows in your admin bar, so you don’t forget it. You can open the store again from there at any time.</p>
<aside data-callout="warning"><p>Without a reopening date, the store stays closed until you switch the holiday off.</p></aside>
<h2>What else happens</h2>
<ul>
<li>Orders you create yourself in WordPress admin still work.</li>
<li>Automatic recovery messages to customers wait until you reopen, because customers can’t pay in the meantime.</li>
<li>To test, tick <strong>Let store admins still order</strong>. Customers stay blocked.</li>
</ul>
`,
        },
        {
          slug: 'colours-and-style',
          title: 'Colors and style',
          excerpt: 'Match the customer help box to your brand, and choose how your own OrderPulseX screens look.',
          html: `
<p>All three pages are under <strong>OrderPulseX → Settings → Display</strong>.</p>
<h2>What customers see</h2>
<ul>
<li><strong>Colours &amp; style</strong>: use your theme’s colors (recommended) or choose one brand color, with rounded or square corners.</li>
<li><strong>Theme &amp; appearance</strong>: change the help box in detail, with presets, each color, font and button style. A live preview shows it on desktop and mobile.</li>
</ul>
<h2>What you see</h2>
<ul>
<li><strong>Admin look</strong>: the color theme, font and buttons of your OrderPulseX screens. Customers never see this.</li>
</ul>
<p>Not happy with the result? Click <strong>Reset to default</strong> on the page.</p>
`,
        },
        ...storeExtra,
      ],
    },
    {
      slug: 'license-billing',
      name: 'License and updates',
      description: 'Plans, license keys, renewals and plugin updates.',
      icon: 'card',
      articles: [
        {
          slug: 'plans-and-prices',
          title: 'Plans and prices',
          excerpt: 'Every plan has every Pro feature. You choose by the number of websites. There is no free trial, but the free plugin has no time limit.',
          html: `
<p>All paid plans have the same features. The only difference is how many websites they cover.</p>
<table><thead><tr><th>Plan</th><th>Websites</th><th>First year, new customers</th><th>Every year after</th></tr></thead><tbody>
<tr><td>{{pro.name}}</td><td>{{pro.sites}}</td><td>{{pro.first_year}}</td><td>{{pro.yearly}}</td></tr>
<tr><td>{{pro3.name}}</td><td>{{pro3.sites}}</td><td>{{pro3.first_year}}</td><td>{{pro3.yearly}}</td></tr>
<tr><td>{{agency.name}}</td><td>{{agency.sites}}</td><td>{{agency.first_year}}</td><td>{{agency.yearly}}</td></tr>
</tbody></table>
<p>Do you need more websites than that? Ask for an <strong>Enterprise</strong> plan on <a href="https://orderpulsex.com/pricing">orderpulsex.com/pricing</a>.</p>
<h2>Is there a free trial?</h2>
<p>No. To get to know OrderPulseX first, use the <a href="${FREE}/what-is-orderpulsex">free plugin</a>. It works in full, needs no card and has no time limit. When you move to Pro later, <a href="${P}/move-from-free">your settings and history come along</a>.</p>
<h2>One license for all our paid plugins</h2>
<p>Your plan covers OrderPulseX Pro and our other Pro plugins, including ones that come later. A website counts once, however many of our plugins run on it.</p>
<h2>Test copies are free</h2>
<p>Staging and development copies don’t use up a website. See <a href="${P}/license-keys">License keys and websites</a>.</p>
`,
        },
        {
          slug: 'license-keys',
          title: 'License keys and websites',
          excerpt: 'Add a second store or a staging copy, change the key, or move your license to another website.',
          html: `
<h2>Where to find your key</h2>
<p>The license key of your plan is under <a href="${ACCOUNT}/stores">Stores &amp; licenses</a> in your account. It starts with <code>rg_lic_</code> and is for your main store.</p>
<h2>Add another store</h2>
<ol>
<li>Create a key for that store under <a href="${ACCOUNT}/keys">License keys</a> in your account. It starts with <code>rg_act_</code>.</li>
<li>Install OrderPulseX Pro on the store, paste the key and click <strong>Activate license</strong>.</li>
</ol>
<h2>Staging and development copies</h2>
<p>Create a staging or development key in your account. These keys are free. They work on localhost or on a subdomain of a store that is already on your plan.</p>
<h2>Change the key</h2>
<p>Open <strong>OrderPulseX → My account</strong> and click <strong>Update license key</strong>. The old key is replaced only when the new one works.</p>
<h2>Move your license to another website</h2>
<ol>
<li>On the old website, open <strong>OrderPulseX → My account</strong> and click <strong>Remove license</strong>. Pro stops working there, and your settings and data stay.</li>
<li>Activate the license on the new website.</li>
</ol>
<p>Can’t open the old website any more? Disconnect it under <a href="${ACCOUNT}/stores">Stores &amp; licenses</a> in your account.</p>
<h2>What the license screen tells you</h2>
<table><thead><tr><th>You see</th><th>What to do</th></tr></thead><tbody>
<tr><td>Your license has ended</td><td>Click <strong>Renew</strong>. See <a href="${P}/renewal-and-expiry">Renewal, and what happens when a license ends</a>.</td></tr>
<tr><td>This license does not cover this store</td><td>All your websites are in use, or there is no paid plan. Remove a website or choose a bigger plan, then click <strong>Check again</strong>.</td></tr>
<tr><td>We could not check your license yet</td><td>Click <strong>Check again</strong> in a minute. If it continues, ask your host to allow connections to api.orderpulsex.com.</td></tr>
<tr><td>The address of this store has changed</td><td>A license belongs to one address. Enter the key once more.</td></tr>
<tr><td>The OrderPulseX Activator is switched off</td><td>Switch it on in the Plugins list, or enter your key.</td></tr>
</tbody></table>
<aside data-callout="note"><p>Did you use the Activator? Then you change or disconnect the license there: <strong>OrderPulseX → License</strong>.</p></aside>
<aside data-callout="warning"><p>Never post a license key in a forum or a screenshot.</p></aside>
`,
        },
        {
          slug: 'renewal-and-expiry',
          title: 'Renewal, and what happens when a license ends',
          excerpt: 'Plans renew automatically unless you turn that off. If a license ends, Pro switches off after 14 days but deletes nothing.',
          html: `
<h2>Automatic renewal</h2>
<p>When you buy a plan, <strong>Renew automatically</strong> is already selected. You can choose <strong>Pay once</strong> instead. With automatic renewal you get an email 15 days before, with the exact amount and date.</p>
<p>To cancel, or to change your card or UPI, open <a href="${ACCOUNT}/billing">Billing</a> in your account. If you cancel, your plan keeps working until the end of the time you paid for.</p>
<aside data-callout="note"><p><strong>India:</strong> for amounts above ₹15,000, your bank asks you to approve each renewal. This is a rule of the Reserve Bank of India.</p></aside>
<h2>If the license ends</h2>
<ol>
<li><strong>Before the end</strong>: Pro reminds you in WordPress during the last 14 days.</li>
<li><strong>The first 14 days after the end</strong>: everything keeps working, so you have time to renew.</li>
<li><strong>After that, Pro switches off.</strong> Only the license screen is left until you renew.</li>
</ol>
<h2>What stops and what stays</h2>
<table><thead><tr><th>Stops</th><th>Stays</th></tr></thead><tbody>
<tr><td>Recovery emails, WhatsApp, SMS and alerts</td><td>Your settings, reports and history, saved on your store</td></tr>
<tr><td>Customer help box, Pay again, saved cart and consent box</td><td>Payment links in emails you already sent</td></tr>
<tr><td>All Pro screens and plugin updates</td><td>A store holiday that is running. You can end it at any time</td></tr>
</tbody></table>
<p>Nothing is deleted. If the free OrderPulseX plugin is installed, it looks after your store until you renew.</p>
<aside data-callout="note"><p>If our license server can’t be reached for a while, a store with an active license keeps working.</p></aside>
<h2>Turn Pro on again</h2>
<ol>
<li>Renew under <a href="${ACCOUNT}/plans">Plans</a> in your account.</li>
<li>In WordPress, open <strong>OrderPulseX Pro</strong> and click <strong>Check again</strong>.</li>
</ol>
<p>Everything comes back as you left it.</p>
`,
        },
        {
          slug: 'update-pro',
          title: 'Update OrderPulseX Pro',
          excerpt: 'Pro updates show up in WordPress like any other plugin update. Your settings and reports are kept.',
          html: `
<h2>Update in WordPress</h2>
<ol>
<li>Go to <strong>Dashboard → Updates</strong> or <strong>Plugins</strong>.</li>
<li>If an update for OrderPulseX Pro is listed, click <strong>Update now</strong>.</li>
</ol>
<p>Expecting an update that isn’t there? Click <strong>Check again</strong> on <strong>Dashboard → Updates</strong>. You can also click <strong>Enable auto-updates</strong> next to the plugin, and WordPress installs new versions by itself.</p>
<h2>Update with the ZIP file</h2>
<ol>
<li>Download the version you want from <a href="${ACCOUNT}/plugins">Plugins</a> in your account. Earlier versions are there too.</li>
<li>Go to <strong>Plugins → Add New → Upload Plugin</strong> and choose the file.</li>
<li>Click <strong>Replace current with uploaded</strong>.</li>
</ol>
<aside data-callout="warning"><p>Don’t delete the old version first. Deleting the plugin can remove its settings and reports.</p></aside>
<h2>No updates offered?</h2>
<p>Updates need a connected, active license. Open <strong>OrderPulseX → My account</strong> and click <strong>Check license now</strong>.</p>
`,
        },
      ],
    },
    {
      slug: 'help',
      name: 'Privacy and help',
      description: 'What stays on your store, how to reach us and quick answers.',
      icon: 'lifebuoy',
      articles: [
        {
          slug: 'privacy',
          title: 'Privacy: your customers’ data stays on your store',
          excerpt: 'Customer details and orders are never sent to us. Settings, reports and message history are encrypted on your server.',
          html: `
<p>Customer names, emails, phone numbers, addresses and payment details are <strong>never sent to OrderPulseX</strong>.</p>
<h2>What is kept on your store</h2>
<ul>
<li>OrderPulseX settings, report figures, message history and its own order notes are stored <strong>encrypted</strong> in your WordPress database.</li>
<li>API keys and passwords are never shown again after you save them.</li>
<li>Emails and phone numbers in the message history are partly hidden.</li>
</ul>
<h2>What goes where</h2>
<table><thead><tr><th>Goes to</th><th>What</th><th>When</th></tr></thead><tbody>
<tr><td>Your own email, WhatsApp or SMS provider</td><td>The messages you choose to send</td><td>Only if you set one up</td></tr>
<tr><td>Our license server</td><td>Your store’s address, language, country and currency, and which version and copy of the plugin you use</td><td>When you activate the license. After that Pro checks regularly whether the license is valid, and fetches the setup guides and tips shown in your settings</td></tr>
<tr><td>Our support team</td><td>What you write to us, and version details if you attach them</td><td>Only when you click Send</td></tr>
<tr><td>Our developers</td><td>Errors inside OrderPulseX itself, without customer details</td><td>Only if you allow it, and only when you click</td></tr>
</tbody></table>
<h2>Who can open the screens</h2>
<p>Administrators can open everything. Shop managers can work with orders, reports and errors, but can’t open Settings or My account.</p>
<h2>Deleting the plugin</h2>
<p>Deleting OrderPulseX Pro removes what it stored. If the free plugin is still installed, the shared settings and reports stay for it. Your WooCommerce orders are never deleted.</p>
`,
        },
        {
          slug: 'get-support',
          title: 'Get support',
          excerpt: 'Write to us from Help & support inside WordPress. We answer within 24–48 hours, often much faster on weekdays.',
          html: `
<ol>
<li>Open <strong>OrderPulseX → Help &amp; support</strong> and click <strong>Write to support</strong>.</li>
<li>Choose what it is about: a problem, an idea or a question.</li>
<li>Describe what happened and what you expected. An order number helps.</li>
<li>Tick <strong>Attach technical details</strong>. It sends versions only, and you can see exactly what is attached.</li>
<li>Click <strong>Send to the OrderPulseX team</strong>.</li>
</ol>
<p>We answer within <strong>24–48 hours</strong>, and normally within 3–4 hours from Monday to Friday. Our reply appears under <strong>My tickets</strong>. You can also write from <a href="${ACCOUNT}/support">Support</a> in your account.</p>
<aside data-callout="warning"><p>Never send passwords, license keys or customer details.</p></aside>
<h2>Quick fixes first</h2>
<ul>
<li><a href="${P}/email-delivery">Emails don’t arrive</a></li>
<li><a href="${P}/license-keys">The license doesn’t work</a></li>
<li><a href="${FREE}/customer-cannot-pay">A customer can’t pay from the recovery email</a></li>
<li><a href="${FREE}/background-jobs-run-late">Alerts or emails run late</a></li>
</ul>
`,
        },
        {
          slug: 'faq',
          title: 'OrderPulseX Pro: frequently asked questions',
          excerpt: 'Quick answers about the free trial, the free plugin, WhatsApp costs, double payments, licenses and your data.',
          html: `
<h2>Is there a free trial of Pro?</h2>
<p>No. The free OrderPulseX plugin is the way to try it out. It works in full and has no time limit.</p>
<h2>Do I need the free plugin as well?</h2>
<p>No. Pro contains everything in the free plugin. If the free plugin is installed, Pro switches it off so that nothing is sent twice.</p>
<h2>Do I pay extra for WhatsApp and SMS?</h2>
<p>Not to us. You use your own account with a provider and pay the provider for the messages you send.</p>
<h2>Why did a customer not get a WhatsApp message or SMS?</h2>
<p>Most often because the customer did not tick the box at checkout, or had already paid. The notes on the order say why. See <a href="${P}/customer-consent">Customer consent</a>.</p>
<h2>Can a customer be charged twice?</h2>
<p>OrderPulseX never takes a payment itself. Reminders are skipped once an order is paid, and the Pay again button is never shown for an order that has a payment.</p>
<h2>Does Pro change my orders?</h2>
<p>In two cases. You use a bulk action on the Stuck orders screen, or WooCommerce has recorded a payment for an order that is still marked cancelled, failed or pending. Pro then marks that order as paid and adds a note to it. It never charges anyone.</p>
<h2>What happens to my data if I stop paying?</h2>
<p>Nothing is deleted. Pro switches off 14 days after the license ends, and your settings and reports are kept for when you renew. See <a href="${P}/renewal-and-expiry">Renewal, and what happens when a license ends</a>.</p>
<h2>Can I use one license on several websites?</h2>
<p>Yes, as many as your plan covers. Staging and development copies are free. See <a href="${P}/license-keys">License keys and websites</a>.</p>
`,
        },
      ],
    },
  ],
}
