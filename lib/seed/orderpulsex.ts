import type { SeedProduct } from '../seed'

const P = '/orderpulsex'
const FORUM = 'https://wordpress.org/support/plugin/orderpulsex/'

/** A screenshot from the plugin, shown full width with an optional caption. Click opens the full-size image. */
const fig = (file: string, alt: string, w: number, h: number, caption = '') =>
  `<figure><a href="/guides/orderpulsex/${file}"><img src="/guides/orderpulsex/${file}" alt="${alt}" width="${w}" height="${h}"></a>${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`

/**
 * Written from the OrderPulseX plugin readme (version 1.0.85), which is the source of truth.
 * Menu names and settings paths match the plugin exactly.
 */
export const orderpulsex: SeedProduct = {
  slug: 'orderpulsex',
  name: 'OrderPulseX',
  tagline: 'Failed payment and order recovery for WooCommerce',
  description:
    'Catch failed WooCommerce payments, see the exact reason, and win the sale back with a recovery email that refills the cart. Free, no sign-up.',
  platform: 'WooCommerce plugin',
  accent: '#0a9b83',
  status: 'live',
  website_url: 'https://orderpulsex.com/plugins/orderpulsex',
  retired: ['automatic-recovery-emails'],
  categories: [
    {
      slug: 'getting-started',
      name: 'Getting started',
      description: 'Install the plugin, set it up and find your way around.',
      icon: 'rocket',
      articles: [
        {
          slug: 'what-is-orderpulsex',
          title: 'What is OrderPulseX?',
          excerpt: 'A free WooCommerce plugin that catches failed payments, shows the exact reason and helps you win the sale back.',
          featured: true,
          html: `
<p>OrderPulseX watches the money path of your WooCommerce store. When orders start failing, or sales stop for longer than you expect during business hours, it shows you why and tells you, so a broken checkout does not cost you a whole day of sales.</p>
<p>Everything in the free plugin runs on your own site. It does not connect to any outside service unless you turn on the optional <a href="${P}/error-reports">OrderPulseX error reports</a>.</p>
<h2>What it does for your store</h2>
<ul>
<li><strong>Failed orders</strong>: every order that failed to pay, with the reason, amount, time, payment gateway and customer ID. See <a href="${P}/failed-orders-list">The Failed orders list</a>.</li>
<li><strong>Payments not completed</strong>: orders where the customer closed the payment window without paying. See <a href="${P}/not-completed-payments">Payments not completed</a>.</li>
<li><strong>The exact reason</strong>: a plain-language reason next to the payment gateway’s own words. See <a href="${P}/why-payments-fail">Why payments fail</a>.</li>
<li><strong>Recovery email</strong>: one email per failed order with a “Complete my order” button. See <a href="${P}/send-a-recovery-email">Send a recovery email</a>.</li>
<li><strong>Saved cart</strong>: a returning customer finds the same products already in their cart. See <a href="${P}/saved-cart">Saved cart for returning customers</a>.</li>
<li><strong>Alerts</strong>: payment-failed alerts, a sales alarm and recovered-order notices for the store owner.</li>
<li><strong>Error log, reports and store health</strong>, plus an OrderPulseX box on every WooCommerce order page and a <a href="${P}/cash-on-delivery-report">Cash on delivery</a> summary.</li>
</ul>
<h2>What it does not do</h2>
<p>OrderPulseX does not process payments, does not replace your payment gateway and never changes an order’s status. It works with the orders WooCommerce already creates.</p>
<aside data-callout="tip"><p>Ready to start? Follow <a href="${P}/install-and-activate">Install and set up OrderPulseX</a>, then take <a href="${P}/summary-dashboard">a tour of the Dashboard</a>.</p></aside>
`,
        },
        {
          slug: 'system-requirements',
          title: 'System requirements',
          excerpt: 'The WordPress and PHP versions OrderPulseX needs, and what else helps it run well.',
          html: `
<table><thead><tr><th>Software</th><th>Requirement</th></tr></thead><tbody>
<tr><td>WordPress</td><td>6.2 or newer (tested up to 7.1)</td></tr>
<tr><td>PHP</td><td>7.4 or newer</td></tr>
<tr><td>WooCommerce</td><td>Must be installed and active. Both WooCommerce order storage types work, including HPOS.</td></tr>
</tbody></table>
<h2>Other things that help</h2>
<ul>
<li><strong>Your own SMTP server.</strong> Recovery emails and alerts are sent from your store. An SMTP server set under <strong>Settings → Email</strong> is what gets them into the inbox. See <a href="${P}/set-up-email-sending">Set up email sending</a>.</li>
<li><strong>WordPress background jobs.</strong> The sales alarm and other checks run as WordPress background jobs. On quiet sites they can run late. See <a href="${P}/background-jobs-run-late">Background jobs or alarms run late</a>.</li>
</ul>
<aside data-callout="note"><p>Local development on localhost or 127.0.0.1 is free and has no limits.</p></aside>
`,
        },
        {
          slug: 'install-and-activate',
          title: 'Install and set up OrderPulseX',
          excerpt: 'Install the plugin from Plugins → Add New, then set up email, the sales alarm and the error log.',
          featured: true,
          html: `
<p>Setup takes a few minutes and needs no account or sign-up.</p>
<h2>1. Install and activate</h2>
<p>In WordPress, go to <strong>Plugins → Add New</strong>, search for “OrderPulseX”, then choose <strong>Install Now</strong> and <strong>Activate</strong>.</p>
<p>You can also upload the zip file under <strong>Plugins → Add New → Upload Plugin</strong>.</p>
<h2>2. Make sure WooCommerce is active</h2>
<p>OrderPulseX works with WooCommerce orders, so WooCommerce must be active.</p>
<h2>3. Open the Dashboard</h2>
<p>Open <strong>OrderPulseX</strong> in the admin menu. The Dashboard shows the <a href="${P}/store-health-check">store health check</a>, so you can see straight away if anything needs fixing.</p>
<h2>4. Set up email</h2>
<p>Under <strong>Settings → Email</strong>, choose <strong>WordPress mail</strong> or your own <strong>SMTP server</strong>, and send a test email to your own address or any other. See <a href="${P}/set-up-email-sending">Set up email sending</a>.</p>
<h2>5. Set the sales alarm</h2>
<p>Under <strong>Settings → Sales alarm</strong>, set your trading hours and the gap with no completed order that should trigger an alert. See <a href="${P}/sales-alarm">Set up the sales alarm</a>.</p>
<h2>6. Turn on the error log (optional)</h2>
<p>Under <strong>Errors</strong>, tick <strong>Save every error on this site</strong> if you want an error log. See <a href="${P}/error-log">The error log</a>.</p>
<aside data-callout="note"><p>After activation OrderPulseX asks once whether you want to help improve it by sending its own error reports. Nothing is sent unless you click <strong>Allow</strong>. See <a href="${P}/error-reports">OrderPulseX error reports</a>.</p></aside>
`,
        },
        {
          slug: 'summary-dashboard',
          title: 'A tour of the Dashboard',
          excerpt: 'A section-by-section walk through the Dashboard, with screenshots: what needs your attention, safeguards, trends and store health.',
          html: `
<p>Open <strong>OrderPulseX</strong> in the WordPress admin menu to see the Dashboard. It answers one question first: <em>is anything costing me sales right now?</em> Everything below that is detail you can read when you have time.</p>
${fig('dashboard-attention.webp', 'The top of the OrderPulseX Dashboard: the attention box with four figures, a To do list and the Your safeguards row', 1600, 813, 'The top of the Dashboard: what needs your attention, and your safeguards.')}
<h2>1. The menu along the top</h2>
<p>Every OrderPulseX screen has the same tabs: <strong>Dashboard</strong>, <strong>Failed orders</strong>, <strong>Reports</strong>, <strong>Errors</strong>, <strong>Settings</strong>, <strong>My account</strong> and <strong>Help &amp; support</strong>. The badge on the right shows your plan, for example <strong>Free</strong>.</p>
<p>The green line under the menu is a reminder that your customer data stays on your own server. Click <strong>How we protect it</strong> for the details, or see <a href="${P}/privacy-and-data">Privacy and your data</a>.</p>
<h2>2. “Things that need your attention”</h2>
<p>The dark box sums up the <strong>last 30 days</strong>, compared with the 30 days before. The heading counts how many things need you, and the four figures tell the story in money:</p>
<table><thead><tr><th>Figure</th><th>What it means</th></tr></thead><tbody>
<tr><td><strong>Not collected</strong></td><td>Money from failed payments that has not been paid yet, and how many payments that is.</td></tr>
<tr><td><strong>Recovered</strong></td><td>Money from failed orders that customers paid later, and how many orders you won back.</td></tr>
<tr><td><strong>Recovery rate</strong></td><td>The share of failed payments that were paid later.</td></tr>
<tr><td><strong>Sales</strong></td><td>Your paid sales and the number of paid orders, so you can see the failures in proportion.</td></tr>
</tbody></table>
<p>Under <strong>To do</strong> you get one line per job, with a button that takes you straight to it. For example, “4 customers left the payment page without paying” with <strong>See who</strong>, which opens the <a href="${P}/not-completed-payments">Not completed</a> list.</p>
<aside data-callout="tip"><p>Work through the To do list from top to bottom. When it is empty, there is nothing urgent.</p></aside>
<h2>3. Your safeguards</h2>
<p>Four small cards show whether your protections are switched on. A green dot means it is working.</p>
<ul>
<li><strong>Sales alarm</strong>: when it alerts you, for example “after 3 h with no sale, 9:00 to 21:00”. See <a href="${P}/sales-alarm">Set up the sales alarm</a>.</li>
<li><strong>Error log</strong>: whether it is on and how many errors are saved. See <a href="${P}/error-log">The error log</a>.</li>
<li><strong>Recovery emails</strong>: how recovery emails go out on your store, for example “Automatic, 1 hour after a failure”. See <a href="${P}/send-a-recovery-email">Send a recovery email</a>.</li>
<li><strong>Email delivery</strong>: how your emails are sent, for example “Your SMTP server”. See <a href="${P}/set-up-email-sending">Set up email sending</a>.</li>
</ul>
<p>The line below the cards tells you whether anything leaves your server. Only OrderPulseX’s own errors are ever sent, and only if you turned that on. See <a href="${P}/error-reports">OrderPulseX error reports</a>.</p>
<h2>4. Revenue at risk, why payments failed, site upkeep</h2>
${fig('dashboard-overview-cards.webp', 'Three Dashboard cards: Revenue at risk this month, Why payments failed in the last 30 days, and Site upkeep', 1600, 309)}
<ul>
<li><strong>Revenue at risk — this month</strong>: money from failed or unpaid orders that you can still win back. “Nothing at risk” means you are all clear. See <a href="${P}/revenue-at-risk">Revenue at risk this month</a>.</li>
<li><strong>Why payments failed — last 30 days</strong>: the reasons, with how many orders and how much money each one cost. See <a href="${P}/why-payments-fail">Why payments fail</a>.</li>
<li><strong>Site upkeep</strong>: whether WordPress is up to date, how many plugin or theme updates are waiting, and how many plugins are inactive. Updates fix security holes, so test them on a staging copy first if you can. Inactive plugins you no longer need are safer deleted.</li>
</ul>
<h2>5. Payment gateway health</h2>
<p>A table of each payment method with its paid and failed payments, failure rate and a status such as <strong>Watch</strong>. See <a href="${P}/payment-gateway-health">Payment gateway health</a>.</p>
<h2>6. Trends</h2>
${fig('dashboard-trends.webp', 'The Trends section: sales vs failed payments for the last 7 days, checkout success donut chart, and recovery for the last 30 days', 1600, 564)}
<ul>
<li><strong>Sales vs. failed payments — last 7 days</strong>: green bars are sales, red bars are money not collected. A day with a tall red bar is worth a closer look.</li>
<li><strong>Checkout success, last 30 days</strong>: the share of checkouts that ended in a paid order, with the number paid and failed.</li>
<li><strong>Recovery, last 30 days</strong>: failed payments, recovery emails sent and orders recovered, side by side.</li>
<li><strong>Failed payments by payment gateway — this month</strong>: which gateway the failures came from.</li>
</ul>
<h2>7. Store setup</h2>
${fig('dashboard-store-setup.webp', 'The Store setup card showing the store health check: Everything OrderPulseX needs is working', 1600, 139)}
<p>The <strong>Store health check</strong> at the bottom confirms that everything OrderPulseX needs is working. If something is wrong, it tells you what to fix. See <a href="${P}/store-health-check">Run the store health check</a>.</p>
<aside data-callout="note"><p>Not sure what a card means? Hover over or click the small <strong>?</strong> next to its title for a short explanation. The cards marked “From Kelvora Enterprises” are other tools from the makers of OrderPulseX. Click <strong>Hide</strong> to remove them.</p></aside>
`,
        },
        {
          slug: 'free-and-pro',
          title: 'Is the free version limited?',
          excerpt: 'Every feature in the free plugin works in full. Pro is a separate plugin with extra features.',
          html: `
<p>No. Every feature in the free OrderPulseX plugin works in full, with no monthly cap, no trial period, no quotas and no sign-up.</p>
<h2>What OrderPulseX Pro adds</h2>
<p>OrderPulseX Pro is a <strong>separate plugin</strong> with extra features. You don’t need it for anything described in the free help articles. Pro is coming soon and adds:</p>
<ul>
<li>WhatsApp and SMS messages, for your customers and for you</li>
<li>Recovery emails at the time you choose, in your own words, with a 2nd and 3rd reminder</li>
<li>A help box for customers when their payment fails, and a <strong>Pay again</strong> button for cancelled orders</li>
<li>Stuck orders, store holiday and reports for longer periods with CSV and PDF</li>
</ul>
<p>There is no free trial of Pro, because the free plugin has no time limit. Your settings and history come along when you move to Pro.</p>
<aside data-callout="tip"><p>Read the <a href="/orderpulsex-pro">OrderPulseX Pro guides</a>, or see the plans on <a href="https://orderpulsex.com/pricing">orderpulsex.com/pricing</a>.</p></aside>
`,
        },
      ],
    },
    {
      slug: 'failed-payments',
      name: 'Failed payments',
      description: 'See every failed or unfinished payment, the exact reason and the money at risk.',
      icon: 'alert',
      articles: [
        {
          slug: 'failed-orders-list',
          title: 'The Failed orders list',
          excerpt: 'A screen-by-screen guide to Failed orders: the tabs, the four figures, the filters and how to read each order card.',
          featured: true,
          html: `
<p>Go to <strong>OrderPulseX → Failed orders</strong> to see every order that did not get paid, what went wrong, and what to do next.</p>
${fig('failed-orders.webp', 'The Failed orders screen with the Failed tab open, four summary figures, date filters and two failed order cards', 1600, 1121, 'The Failed orders screen, Failed tab.')}
<h2>1. Pick a tab</h2>
<p>The tabs across the top sort your orders by what happened. The number on each tab is the count for the last 30 days, and the line under the tabs explains the tab you are on.</p>
<table><thead><tr><th>Tab</th><th>What it lists</th></tr></thead><tbody>
<tr><td><strong>Failed</strong></td><td>Orders where the bank or payment gateway refused the payment. Send a reminder so the customer can try again.</td></tr>
<tr><td><strong>Not completed</strong></td><td>Orders where the customer left the payment page without paying. See <a href="${P}/not-completed-payments">Payments not completed</a>.</td></tr>
<tr><td><strong>Recovered</strong></td><td>Sales that failed first and were paid later. See <a href="${P}/recovered-order-notices">Recovered orders</a>.</td></tr>
<tr><td><strong>Cash on delivery</strong></td><td>Your COD orders. See <a href="${P}/cash-on-delivery-report">Cash on delivery orders</a>.</td></tr>
<tr><td><strong>Notifications</strong></td><td>Every failed-order notification in one place: the reminders sent to your customers, and the alerts sent to you, the seller, when an order failed. See <a href="${P}/send-a-recovery-email">Send a recovery email</a> and <a href="${P}/payment-failed-alerts">Payment-failed alerts</a>.</td></tr>
</tbody></table>
<h2>2. Read the four figures</h2>
<ul>
<li><strong>Failed payments</strong>: how many orders failed.</li>
<li><strong>Not collected</strong>: the money those orders are worth.</li>
<li><strong>No reminder yet</strong>: failed orders whose customer has not had a recovery email. If this is above 0, start here.</li>
<li><strong>Reminder sent</strong>: how many customers already got a reminder, for example “2 of 2”.</li>
</ul>
<h2>3. Filter the list</h2>
<p>Choose <strong>Today</strong>, <strong>Last 7 days</strong> or <strong>Last 30 days</strong>. Click <strong>No reminder yet</strong> to see only the orders still waiting for a reminder. To find one customer, type their ID in the <strong>Customer ID</strong> box and click <strong>Find</strong>. See <a href="${P}/customer-lookup">Look up one customer’s failed orders</a>.</p>
<aside data-callout="note"><p>Orders older than 30 days, custom dates, and filters by payment gateway or customer come with OrderPulseX Pro. The free plugin always shows the last 30 days.</p></aside>
<h2>4. Read an order card</h2>
${fig('failed-order-card.webp', 'One failed order card: order number, amount, Payment failed badge, reason, the gateway message, a suggested next step, a progress line and the recovery email status', 1600, 250)}
<p>Each failed order is one card. Read it from left to right:</p>
<ol>
<li><strong>Order number, amount and badge</strong>: for example <strong>#224 ₹44.99 Payment failed</strong>, and how long ago it happened.</li>
<li><strong>Customer and payment method</strong>: a guest or a registered customer, and the gateway they used, such as UPI, Cards, NetBanking.</li>
<li><strong>The reason</strong> in plain words, for example <strong>Customer cancelled the payment</strong>, and below it the <strong>payment gateway’s exact message</strong>. See <a href="${P}/why-payments-fail">Why payments fail</a>.</li>
<li><strong>The next step</strong>, after the arrow. For example, “A short reminder with the payment link can bring them back.”</li>
<li><strong>The progress line</strong>: <strong>Failed → Reminder sent → Paid</strong>. The coloured dots show how far the order has got.</li>
<li><strong>Recovery email status</strong> on the right: whether a recovery email was sent, when, and from which address. The <strong>⋮</strong> button opens more actions for the order.</li>
</ol>
<aside data-callout="note"><p>Customer contact details are shown only to administrators. Store managers see the customer ID. See <a href="${P}/team-roles">Who can do what</a>.</p></aside>
<aside data-callout="tip"><p>Recovery emails only go to customers whose payment failed, with a link to finish the same order. Only send them where your store’s privacy policy allows order-related emails.</p></aside>
`,
        },
        {
          slug: 'not-completed-payments',
          title: 'Payments not completed',
          excerpt: 'Orders where the customer closed the payment window without paying are listed under Failed orders → Not completed.',
          featured: true,
          html: `
<p>Sometimes a customer places an order, then closes the payment window or leaves the site without paying. No payment gateway reports a failure, and the order just stays <strong>Pending payment</strong>. OrderPulseX catches these too.</p>
<h2>When an order is listed</h2>
<p>After <strong>30 minutes</strong>, or as soon as WooCommerce cancels the order as unpaid, it is listed under <strong>Failed orders → Not completed</strong>. From then on it gets the same <a href="${P}/payment-failed-alerts">owner alerts</a> and <a href="${P}/send-a-recovery-email">recovery email</a> as a failed payment.</p>
<h2>Which orders count</h2>
<ul>
<li>Only <strong>online payments placed at checkout</strong>.</li>
<li>Never <strong>Cash on delivery</strong>, <strong>bank transfer</strong> or <strong>cheque</strong> orders.</li>
<li>Never orders created by an admin.</li>
</ul>
<aside data-callout="note"><p>OrderPulseX never changes the order’s status. It only lists the order and tells you about it.</p></aside>
`,
        },
        {
          slug: 'why-payments-fail',
          title: 'Why payments fail: the reason and the gateway’s exact message',
          excerpt: 'Each failed order shows a plain-language reason next to the payment gateway’s own words.',
          featured: true,
          html: `
<p>Every failed order shows two things side by side:</p>
<ul>
<li><strong>A plain-language reason</strong>, so you know what happened without reading payment codes.</li>
<li><strong>The payment gateway’s exact message</strong>, in its own words, for example “Payment failed due to insufficient balance”.</li>
</ul>
<p>The <a href="${P}/payment-failed-alerts">owner alert email</a> includes the gateway’s message too. The Dashboard’s <strong>Why payments failed</strong> section shows which reasons come up most often.</p>
<h2>Customer problem or store problem?</h2>
<p>Most failures are on the customer’s side, such as a declined card or a low balance. A <a href="${P}/send-a-recovery-email">recovery email</a> is the right next step.</p>
<p>When many orders start failing with the same gateway error, the problem is probably on your side. Check <a href="${P}/payment-gateway-health">payment gateway health</a> and the <a href="${P}/error-log">error log</a>, fix the cause, then email the affected customers.</p>
<aside data-callout="tip"><p>Some gateways, Razorpay among them, leave an order as “Pending payment” instead of “Failed” when the customer closes the payment window. See <a href="${P}/pending-payment-not-failed">Why an order shows “Pending payment”</a>.</p></aside>
`,
        },
        {
          slug: 'revenue-at-risk',
          title: 'Revenue at risk this month',
          excerpt: 'The Dashboard card that shows the value of this month’s failed or unpaid orders you can still win back.',
          html: `
<p>The <strong>Revenue at risk — this month</strong> card on the <a href="${P}/summary-dashboard">Dashboard</a> shows the value of this month’s orders that failed to pay or were <a href="${P}/not-completed-payments">not completed</a> and can still be won back. It is money customers wanted to spend with you and didn’t.</p>
${fig('dashboard-overview-cards.webp', 'The Revenue at risk card beside Why payments failed and Site upkeep on the Dashboard', 1600, 309)}
<p>It comes from your own orders. <strong>Nothing at risk</strong> means there are no failed or unpaid orders this month.</p>
<h2>How it is counted</h2>
<ul>
<li>Each order is counted <strong>once</strong>, even if the customer tried to pay several times.</li>
<li><strong>Estimated lost</strong> means the order is past the <strong>7-day recovery window</strong>. Some of those customers may still come back.</li>
</ul>
<h2>Using it day to day</h2>
<ul>
<li>Open <strong>Failed orders</strong> and send a <a href="${P}/send-a-recovery-email">recovery email</a> to the most recent failures first.</li>
<li>If the total jumps suddenly, check <a href="${P}/payment-gateway-health">payment gateway health</a>. Many failures at once usually mean a store or gateway problem.</li>
<li>Track what you win back under <strong>Recovered</strong> and in <a href="${P}/reports">Reports</a>.</li>
</ul>
`,
        },
        {
          slug: 'payment-failed-alerts',
          title: 'Payment-failed alerts',
          excerpt: 'An email and an admin pop-up for the store owner when a payment fails, with what to do next.',
          html: `
<p>When a payment fails, OrderPulseX tells the store owner in two ways:</p>
<ul>
<li><strong>An email</strong>, at most one every 10 minutes. If more payments fail in that time, the next email includes a count of the others, so your inbox isn’t flooded.</li>
<li><strong>A pop-up in WordPress admin</strong>.</li>
</ul>
<p>Each alert shows the <strong>order</strong>, the <strong>amount</strong>, the <strong>payment method</strong>, the <strong>reason</strong> (including the gateway’s exact message) and <strong>what to do</strong>.</p>
<p>The same alerts are sent for <a href="${P}/not-completed-payments">payments not completed</a>.</p>
<h2>Turn alerts off</h2>
<p>Go to <strong>Settings → Notifications</strong> to turn off the email, the pop-up, or both.</p>
<aside data-callout="note"><p>Alert emails go through the email sending you set up under <strong>Settings → Email</strong>. If they don’t arrive, see <a href="${P}/emails-not-arriving">Recovery emails or alerts don’t arrive</a>.</p></aside>
`,
        },
      ],
    },
    {
      slug: 'recovery',
      name: 'Recovering orders',
      description: 'Recovery emails, the recovery link, saved carts and helping one customer.',
      icon: 'mail',
      articles: [
        {
          slug: 'send-a-recovery-email',
          title: 'Send a recovery email',
          excerpt: 'One email per failed order, signed with your store name, with a “Complete my order” button.',
          featured: true,
          html: `
<p>A recovery email gives the customer an easy way to finish the order that failed. Each failed order gets <strong>one recovery email</strong>. You can see how recovery emails go out on your store in the <strong>Your safeguards</strong> row on the <a href="${P}/summary-dashboard">Dashboard</a>, for example “Automatic, 1 hour after a failure”.</p>
<h2>What the customer receives</h2>
${fig('recovery-email.webp', 'A sample recovery email: the store logo, a note that the payment for the order did not go through, the saved items and total, and a Complete my order button', 487, 620, 'A recovery email, with your store’s logo and name.')}
<ul>
<li>Your <strong>store logo and name</strong> at the top, and signed with your store name at the bottom.</li>
<li>A short, friendly note: the payment for their order didn’t go through, so the order isn’t complete yet.</li>
<li>The <strong>items in the order</strong> and the <strong>total</strong>, so they know exactly what they are paying for.</li>
<li>A <strong>Complete my order</strong> button that finishes that same order. See <a href="${P}/payment-link">How the recovery link works</a>.</li>
<li>A safety line: if their bank shows money taken for this order, they reply to the email before paying again. This stops double payments.</li>
</ul>
<p>Customers can simply reply to the email with questions, and the reply comes to you.</p>
<h2>See that it was sent</h2>
<p>On the <a href="${P}/failed-orders-list">Failed orders</a> screen, each order card shows <strong>Recovery email sent</strong> on the right, with when it went and from which address. The progress line under the order moves from <strong>Failed</strong> to <strong>Reminder sent</strong>.</p>
<h2>How it is sent</h2>
<p>The email is sent through your own SMTP server, set under <strong>Settings → Email</strong>, so it reaches the inbox. See <a href="${P}/set-up-email-sending">Set up email sending</a>.</p>
<h2>“Powered by OrderPulseX” line</h2>
<p>You can add a small “Powered by OrderPulseX” line to the email. It is <strong>off</strong> unless you turn it on.</p>
<h2>After the customer pays</h2>
<p>The order counts as recovered and appears under <strong>Failed orders → Recovered</strong>, and the store owner is told. See <a href="${P}/recovered-order-notices">Recovered orders</a>.</p>
<aside data-callout="note"><p>A second <strong>follow-up email</strong> is part of OrderPulseX Pro. You’ll see it with a lock on the order card in the free plugin.</p></aside>
`,
        },
        {
          slug: 'payment-link',
          title: 'How the recovery link works',
          excerpt: 'The link always works: it opens the order’s payment page, or refills the cart and goes to checkout.',
          html: `
<p>The <strong>Complete my order</strong> link in a recovery email is built to always work.</p>
<h2>What happens when the customer clicks</h2>
<ol>
<li>The link opens the <strong>same order’s payment page</strong>, so the customer can pay for it.</li>
<li>If that order <strong>can’t be paid any more</strong> (for example, WooCommerce cancelled it), the same products are put in the customer’s cart and they go straight to checkout.</li>
<li>If the payment window doesn’t open, the customer can click <strong>Payment window not opening? Start a fresh checkout</strong>, with the same result: the products go in the cart and they go to checkout.</li>
</ol>
<p>When that new order is paid, the failed one counts as <strong>recovered</strong>.</p>
<aside data-callout="note"><p>Orders are never changed. The failed order stays as it was, linked to the order that replaced it in the <a href="${P}/order-page-box">OrderPulseX box</a> on the order page.</p></aside>
<p>If the customer still can’t pay, see <a href="${P}/customer-cannot-pay">The customer can’t pay from the recovery email</a>.</p>
`,
        },
        {
          slug: 'saved-cart',
          title: 'Saved cart for returning customers',
          excerpt: 'A customer whose payment failed finds the same products in their cart if they come back within 7 days.',
          html: `
<p>When a customer whose payment failed comes back to your store <strong>within 7 days</strong>, the same products are already in their cart, with a short note, so they don’t have to find them again.</p>
<h2>The rules</h2>
<ul>
<li>It happens <strong>once per order</strong>.</li>
<li>It never replaces a cart that <strong>already has items</strong>.</li>
<li>It never happens <strong>after the customer has paid</strong>.</li>
<li><strong>Out-of-stock</strong> items are skipped.</li>
</ul>
<h2>Guests</h2>
<p>Guests are recognised by one first-party cookie, <code>orpx_restore</code>, set during their own checkout. It holds the order ID and a signature and lasts 7 days.</p>
<h2>Turn it off</h2>
<p>Go to <strong>Settings → Recovery</strong>.</p>
`,
        },
        {
          slug: 'customer-lookup',
          title: 'Look up one customer’s failed orders',
          excerpt: 'Find a customer’s failed orders by customer ID, then create an order for them.',
          html: `
<p>When a customer contacts you about a payment that failed, you can see all of their failed orders together.</p>
<ol>
<li>Go to <strong>Failed orders</strong>.</li>
<li>Type their <strong>customer ID</strong> in the <strong>Customer ID</strong> box at the top right of the list, then click <strong>Find</strong>.</li>
<li>Review their failed orders, then <strong>create an order</strong> for them.</li>
</ol>
<aside data-callout="note"><p>Customer contact details are shown only to administrators.</p></aside>
`,
        },
      ],
    },
    {
      slug: 'email-setup',
      name: 'Email setup',
      description: 'Make sure recovery emails and alerts reach the inbox.',
      icon: 'send',
      articles: [
        {
          slug: 'set-up-email-sending',
          title: 'Set up email sending',
          excerpt: 'Choose WordPress mail or your own SMTP server under Settings → Email, and send a test email.',
          html: `
<p>Recovery emails, payment-failed alerts, sales alarm emails and test emails are all sent by your own WordPress and your own mail server.</p>
<h2>Choose how to send</h2>
<ol>
<li>Go to <strong>OrderPulseX → Settings → Email</strong>.</li>
<li>Choose <strong>WordPress mail</strong> or your own <strong>SMTP server</strong>. For SMTP, enter the details from your email provider.</li>
<li>Click <strong>Send test email</strong>. You can send it to your own address or any other.</li>
</ol>
<h2>Tips for reaching the inbox</h2>
<ul>
<li>Use your own SMTP server. It is far more reliable than basic WordPress mail.</li>
<li>Use a <strong>From address on your own domain</strong>, verified with your email provider.</li>
</ul>
<aside data-callout="note"><p>Email setup is for administrators only. Any email that fails is listed under <strong>Errors</strong> with the mail server’s exact message.</p></aside>
`,
        },
        {
          slug: 'emails-not-arriving',
          title: 'Recovery emails or alerts don’t arrive',
          excerpt: 'Set up SMTP, send a test email, use a From address on your own domain and check Errors.',
          html: `
<ol>
<li><strong>Use your own SMTP server.</strong> Set it up in <strong>OrderPulseX → Settings → Email</strong> and click <strong>Send test email</strong>.</li>
<li><strong>Check the From address.</strong> Use an address on your own domain, verified with your email provider.</li>
<li><strong>Look under Errors.</strong> Any email that fails is listed there with the mail server’s exact message, which usually names the problem (wrong password, blocked port, unverified sender).</li>
<li><strong>Check spam.</strong> Ask the customer to look in their spam or promotions folder.</li>
</ol>
<p>Still stuck? See <a href="${P}/get-help">Get help</a>.</p>
`,
        },
      ],
    },
    {
      slug: 'store-monitoring',
      name: 'Store monitoring',
      description: 'Sales alarm, error log, gateway health, the order page box and COD orders.',
      icon: 'activity',
      articles: [
        {
          slug: 'sales-alarm',
          title: 'Set up the sales alarm',
          excerpt: 'Get one email when no order completes for longer than you expect during your trading hours.',
          html: `
<p>A broken checkout often shows up first as silence: orders simply stop. The sales alarm notices that for you.</p>
<h2>Set it up</h2>
<ol>
<li>Go to <strong>OrderPulseX → Settings → Sales alarm</strong>.</li>
<li>Choose your <strong>trading hours</strong>.</li>
<li>Choose how many <strong>hours with no completed order</strong> should count as a sales stop.</li>
<li>Save.</li>
</ol>
<p>When that happens inside your trading hours, OrderPulseX <strong>emails the store owner once</strong>.</p>
<h2>When you get the alarm</h2>
<ol>
<li>Place a test order to see if checkout works.</li>
<li>Check the <a href="${P}/error-log">error log</a> for new checkout errors.</li>
<li>Check <a href="${P}/payment-gateway-health">payment gateway health</a>.</li>
</ol>
<aside data-callout="note"><p>The alarm runs as a WordPress background job. On quiet sites it can run late. See <a href="${P}/background-jobs-run-late">Background jobs or alarms run late</a>.</p></aside>
`,
        },
        {
          slug: 'error-log',
          title: 'The error log',
          excerpt: 'A guide to the Errors screen: the 24-hour summary, where errors come from, saved errors and capture settings.',
          featured: true,
          html: `
<p>Go to <strong>OrderPulseX → Errors</strong>. This screen shows what went wrong on your site, starting with the errors that can cost you sales.</p>
${fig('errors.webp', 'The Errors screen: a summary of errors in the last 24 hours, where errors come from, and the list of saved errors', 1600, 1121, 'OrderPulseX → Errors.')}
<h2>1. The summary at the top</h2>
<p>The dark box counts errors from the <strong>last 24 hours</strong> and says in one line whether anything is stopping pages from loading. The four figures:</p>
<table><thead><tr><th>Figure</th><th>What it means</th><th>How urgent</th></tr></thead><tbody>
<tr><td><strong>Critical</strong></td><td>Errors that stopped a page loading.</td><td>Fix now</td></tr>
<tr><td><strong>Errors &amp; warnings</strong></td><td>Problems from plugins, your theme or WordPress.</td><td>Check soon</td></tr>
<tr><td><strong>Checkout errors</strong></td><td>Error messages your customers saw at checkout.</td><td>Check first</td></tr>
<tr><td><strong>Failed emails</strong></td><td>OrderPulseX emails that could not be sent.</td><td>Check your <a href="${P}/set-up-email-sending">email setup</a></td></tr>
</tbody></table>
<h2>2. Where errors come from</h2>
<p>A bar for each source, such as <strong>WooCommerce checkout</strong> or <strong>Plugin: woo-razorpay</strong>, with how many times it caused an error. <strong>Click a source</strong> to show only its errors. If one plugin is behind most of the errors, that is where to look.</p>
<h2>3. Saved errors</h2>
<ul>
<li>Use the buttons <strong>All</strong>, <strong>Warnings</strong> and <strong>Checkout</strong> to filter, or type in <strong>Search message or plugin</strong>.</li>
<li>Each error shows its level (for example <strong>Warning</strong>), the message, where it came from, when it was last seen and how many times.</li>
<li>Click the arrow on the right to open an error and see the page it happened on and, for checkout errors, the cart lines.</li>
<li><strong>Clear all</strong> empties the list once you have fixed things.</li>
</ul>
<aside data-callout="tip"><p>Some messages are normal. For example, “This order’s status is Cancelled, it cannot be paid for” only means a customer opened the payment link of an order WooCommerce had already cancelled. The <a href="${P}/payment-link">recovery link</a> handles that by refilling the cart.</p></aside>
<h2>4. Error capture settings</h2>
<p>Click <strong>Error capture settings</strong> at the bottom to turn the log on or off (<strong>Save every error on this site</strong>) and to choose whether OrderPulseX’s own errors are sent to the developer. Sending is separate and off unless you allow it. See <a href="${P}/error-reports">OrderPulseX error reports</a>.</p>
<h2>What it saves</h2>
<ul>
<li>PHP warnings and errors</li>
<li>Fatal errors</li>
<li>Checkout errors</li>
<li>Failed emails, with the mail server’s exact message</li>
</ul>
`,
        },
        {
          slug: 'payment-gateway-health',
          title: 'Payment gateway health',
          excerpt: 'How to read the payment gateway health table: paid and failed, failure rate, and the Watch status.',
          html: `
<p>The <a href="${P}/summary-dashboard">Dashboard</a> shows <strong>Payment gateway health</strong> for each payment method on your store, so you notice quickly when one starts failing more than usual.</p>
${fig('dashboard-gateway-health.webp', 'The Payment gateway health table with payment method, paid and failed payments for the last 7 days, failure rate and status', 1600, 334)}
<h2>How to read the table</h2>
<ul>
<li><strong>Payment method</strong>: the gateway as your customers see it, for example “UPI, Cards, NetBanking” or “Cash on delivery”.</li>
<li><strong>Paid / failed</strong>: payments in the last 7 days. “8 / 2” means 8 paid and 2 failed.</li>
<li><strong>Failure rate</strong>: the share of payments that failed.</li>
<li><strong>Status</strong>: how that compares with “normal”, which is the same payment method over the previous 30 days. <strong>Watch</strong> means it is failing more than usual. <strong>Not enough data</strong> means there were fewer than 10 payments, which is too few to judge.</li>
</ul>
<h2>When a gateway looks unhealthy</h2>
<ol>
<li>Open <strong>Failed orders</strong> and read the gateway’s exact messages for the recent failures.</li>
<li>Check the <a href="${P}/error-log">error log</a> for checkout errors.</li>
<li>Check your gateway’s settings and its own dashboard. Contact the gateway if failures continue.</li>
<li>Once it is fixed, send <a href="${P}/send-a-recovery-email">recovery emails</a> to the affected customers.</li>
</ol>
<p>The <a href="${P}/store-health-check">store health check</a> also lists your payment methods, and <strong>Help &amp; support</strong> checks your payment settings for common problems.</p>
`,
        },
        {
          slug: 'order-page-box',
          title: 'The OrderPulseX box on the order page',
          excerpt: 'A box beside each WooCommerce order shows its payment status, the reason, what to do, emails sent and its activity.',
          html: `
<p>Open any order in <strong>WooCommerce → Orders</strong>. On the right, beside the order, you’ll find an <strong>OrderPulseX</strong> box. It tells you what happened to the payment and what to do, without leaving the order.</p>
${fig('order-page.webp', 'A WooCommerce Edit order screen with the OrderPulseX box in the right-hand column', 1600, 1133, 'The OrderPulseX box sits in the right-hand column of the order page.')}
<h2>What the box shows</h2>
${fig('order-page-box.webp', 'Close-up of the OrderPulseX box: Payment not completed badge, the reason, advice, recovery emails sent and the Activity list', 360, 530)}
<ol>
<li><strong>A status badge</strong>, for example <strong>Payment not completed</strong> or <strong>Payment failed</strong>.</li>
<li><strong>The reason</strong> in plain words, for example “Not paid in time: WooCommerce cancelled the order”.</li>
<li><strong>What to do</strong>. Here: contact the customer if the sale matters, and consider a longer <strong>Hold stock</strong> time (in WooCommerce → Settings → Products → Inventory) so customers get more time to finish paying.</li>
<li><strong>Recovery emails sent</strong>, and when the last one went.</li>
<li><strong>Activity</strong>: everything OrderPulseX did for this order, with dates. Click it to open or close the list.</li>
</ol>
<p>When a customer paid through a fresh checkout, the box also links the failed order to the order that replaced it.</p>
<aside data-callout="note"><p>OrderPulseX’s activity also appears in <strong>Order notes</strong>, highlighted so you can tell it apart. Deleting a note there only removes the note. OrderPulseX keeps its own record of the order.</p></aside>
`,
        },
        {
          slug: 'cash-on-delivery-report',
          title: 'Cash on delivery orders',
          excerpt: 'COD orders of the last 30 days: how many were delivered, still open or lost, and their value.',
          html: `
<p>OrderPulseX shows your <strong>Cash on delivery</strong> orders of the <strong>last 30 days</strong>, with how many and how much were:</p>
<ul>
<li><strong>Delivered</strong></li>
<li><strong>Still open</strong></li>
<li><strong>Lost</strong>: cancelled, refunded or failed</li>
</ul>
<aside data-callout="note"><p>COD orders are never listed as <a href="${P}/not-completed-payments">payments not completed</a>, because the customer pays on delivery.</p></aside>
`,
        },
      ],
    },
    {
      slug: 'reports',
      name: 'Reports',
      description: 'Sales, failed payments, recovered sales and recovery rate.',
      icon: 'chart',
      articles: [
        {
          slug: 'reports',
          title: 'Reports: sales, failed and recovered',
          excerpt: 'Sales, failed payments, recovered sales and recovery rate, compared with the period before.',
          html: `
<p>Go to <strong>OrderPulseX → Reports</strong>.</p>
<h2>What it shows</h2>
<ul>
<li><strong>Sales</strong></li>
<li><strong>Failed payments</strong></li>
<li><strong>Recovered sales</strong></li>
<li><strong>Recovery rate</strong></li>
</ul>
<h2>Periods</h2>
<p>Choose <strong>today</strong>, <strong>the last 7 days</strong> or a <strong>custom date range</strong>. Each figure is compared with the period before, so you can see whether things are getting better or worse.</p>
<p>Store managers can use Reports as well as administrators.</p>
`,
        },
        {
          slug: 'recovered-order-notices',
          title: 'Recovered orders: sales you won back',
          excerpt: 'The Recovered tab lists failed orders that were paid later, how much you won back and how soon after the email.',
          html: `
<p>When a customer pays for an order that failed, OrderPulseX counts it as <strong>recovered</strong>: money you would have lost. The store owner is told, and the sale is listed under <strong>Failed orders → Recovered</strong>.</p>
${fig('recovered.webp', 'The Recovered tab: the amount recovered this month and a table of recovered orders with payment gateway, failure time, recovery time and status', 1600, 791, 'Failed orders → Recovered.')}
<h2>What the Recovered tab shows</h2>
<ul>
<li><strong>Recovered for you this month</strong>: the total you won back, and from how many orders.</li>
<li>A table of the recovered orders: <strong>order number</strong>, <strong>customer</strong>, <strong>total</strong>, <strong>payment gateway</strong>, when the <strong>payment failed</strong> and when it was <strong>recovered</strong>.</li>
<li>Under the recovered date, how long after the recovery email the customer paid, for example “Paid 2 hours after the email”.</li>
<li><strong>View order</strong> opens the order in WooCommerce.</li>
</ul>
<h2>Why the status can say “Cancelled” or “Failed”</h2>
<p>The <strong>Status</strong> column shows the status of the <em>original</em> order. If WooCommerce had already cancelled it, the customer paid through a <a href="${P}/payment-link">fresh checkout</a> instead, so the original keeps its old status. The money was still collected, in the new order. The <a href="${P}/order-page-box">OrderPulseX box</a> on the order page shows the link between the two orders.</p>
<aside data-callout="note"><p>The free plugin shows the current month. Recovered orders from earlier months, for up to 90 days with export, are planned for OrderPulseX Pro.</p></aside>
<p>See your recovery rate over time on the <a href="${P}/summary-dashboard">Dashboard</a> and in <a href="${P}/reports">Reports</a>.</p>
`,
        },
      ],
    },
    {
      slug: 'team-privacy',
      name: 'Access, privacy and performance',
      description: 'Who can do what, what data stays on your site, and speed.',
      icon: 'shield',
      articles: [
        {
          slug: 'team-roles',
          title: 'Who can do what: administrators and store managers',
          excerpt: 'Settings are for administrators. Store managers use failed orders, errors, reports and recovery.',
          html: `
<table><thead><tr><th>Task</th><th>Administrator</th><th>Store manager</th></tr></thead><tbody>
<tr><td>Failed orders, errors, reports and recovery</td><td>Yes</td><td>Yes</td></tr>
<tr><td>See customer contact details</td><td>Yes</td><td>No</td></tr>
<tr><td>Settings, the connection and email set-up</td><td>Yes</td><td>No</td></tr>
</tbody></table>
<aside data-callout="note"><p>Store managers can’t change settings. Ask an administrator to make the change.</p></aside>
`,
        },
        {
          slug: 'privacy-and-data',
          title: 'Privacy: your customers’ data stays on your store',
          excerpt: 'Failed orders, errors and reports stay in your WordPress database. Customer data is never sent anywhere.',
          html: `
<p>Everything OrderPulseX checks, stores and sends is handled by your own WordPress and your own mail server. Failed orders, errors and reports stay in your WordPress database.</p>
<h2>The optional outside calls</h2>
<p>By default the free plugin connects to no outside service. There are only two optional exceptions, and neither ever includes customer data:</p>
<ul>
<li><strong>OrderPulseX error reports</strong>: off by default, sent only when you click, and only with OrderPulseX’s own errors. See <a href="${P}/error-reports">OrderPulseX error reports</a>.</li>
<li><strong>Daily totals for your account</strong>, if you switch it on: counts and amounts only.</li>
</ul>
<h2>Cookies</h2>
<p>The <a href="${P}/saved-cart">saved cart</a> uses one first-party cookie, <code>orpx_restore</code>, holding an order ID and a signature, for 7 days. Turn the feature off under <strong>Settings → Recovery</strong>.</p>
<h2>Cards for other products</h2>
<p>OrderPulseX’s admin pages show a few small cards for other Kelvora Enterprises products. They are plain links: no data is sent and nothing is loaded from other sites. Choose <strong>Hide</strong> on a card to hide the cards for today, for 30 days or for good. Switch them back on under <strong>Settings → Promo cards</strong>.</p>
<p>Terms: <a href="https://orderpulsex.com/terms">orderpulsex.com/terms</a>. Privacy policy: <a href="https://orderpulsex.com/privacy">orderpulsex.com/privacy</a>.</p>
`,
        },
        {
          slug: 'error-reports',
          title: 'OrderPulseX error reports (optional)',
          excerpt: 'What is sent, what is never sent and when, if you choose to send OrderPulseX’s own errors to the developer.',
          html: `
<p>Error reports help the developer fix real plugin bugs and compatibility problems. They are <strong>off by default</strong>.</p>
<h2>Turning them on</h2>
<p>After activation, OrderPulseX asks once, on its own pages, whether you want to help improve it. Nothing is sent unless you click <strong>Allow</strong>, or tick <strong>Send OrderPulseX errors to the developer</strong> in <strong>OrderPulseX → Errors</strong>. Reports go to the OrderPulseX service at api.orderpulsex.com.</p>
<h2>What is sent</h2>
<ul>
<li>The OrderPulseX version and edition (free or Pro), WordPress, WooCommerce and PHP versions, server type and an anonymous store reference.</li>
<li>Any waiting errors raised inside OrderPulseX’s own files, including JavaScript errors in its own admin scripts: the message (with server paths, web addresses, email addresses and long numbers removed), the file inside OrderPulseX, the line and how many times.</li>
<li>Your server type (operating system, web server, database type and version, PHP memory limit), and whether HPOS and multisite are on.</li>
<li>For errors on OrderPulseX’s own admin pages, the browser name, major version and system, for example “Chrome 131 on Windows”.</li>
<li>Only if you also tick <strong>Also include my store address</strong>: your store’s home page address, so the developer can test on your store.</li>
</ul>
<h2>What is never sent</h2>
<ul>
<li>Errors from WordPress, WooCommerce, your theme or other plugins.</li>
<li>Customer names, emails, orders or payment details.</li>
<li>Your shoppers’ browsers.</li>
<li>Your server IP address.</li>
</ul>
<h2>When</h2>
<p>Only when you click <strong>Allow</strong>, <strong>Save</strong> (with the option ticked) or <strong>Send now</strong>. Nothing is sent in the background or on a schedule. Errors wait on your site until you click <strong>Send now</strong>, and turning the option off deletes them. The <strong>Errors</strong> tab shows exactly what would be sent.</p>
<aside data-callout="note"><p>Service provider: OrderPulseX by Kelvora Enterprises. <a href="https://orderpulsex.com/terms">Terms</a> · <a href="https://orderpulsex.com/privacy">Privacy policy</a></p></aside>
`,
        },
        {
          slug: 'performance',
          title: 'Will OrderPulseX slow down my store?',
          excerpt: 'No. It adds no scripts or styles to your shop pages and makes no outside calls while a page loads.',
          html: `
<p>No. OrderPulseX loads <strong>no CSS or JavaScript on your shop pages</strong> and makes <strong>no outside calls</strong> while a page loads. Its work happens in your WordPress admin and in background jobs.</p>
<p>The only outside call is the optional <a href="${P}/error-reports">error report</a>, which is off by default and sent only when you click.</p>
`,
        },
      ],
    },
    {
      slug: 'troubleshooting',
      name: 'Troubleshooting',
      description: 'Health checks, common problems, getting help and FAQs.',
      icon: 'wrench',
      articles: [
        {
          slug: 'store-health-check',
          title: 'Run the store health check',
          excerpt: 'Check WordPress, WooCommerce (including HPOS), PHP, background jobs and your payment methods.',
          html: `
<p>Open <strong>OrderPulseX</strong> in the admin menu. The <a href="${P}/summary-dashboard">Dashboard</a> shows the store health check.</p>
<h2>What it checks</h2>
<ul>
<li><strong>WordPress</strong></li>
<li><strong>WooCommerce</strong>, including whether HPOS (WooCommerce order storage) is on</li>
<li><strong>PHP</strong></li>
<li><strong>Background jobs</strong>: whether WordPress background jobs are running</li>
<li><strong>Your payment methods</strong></li>
</ul>
<p><strong>OrderPulseX → Help &amp; support</strong> also checks your payment settings for problems that stop customers paying, and gives you the system info to add to a support request.</p>
`,
        },
        {
          slug: 'pending-payment-not-failed',
          title: 'A payment failed, but the order shows “Pending payment”',
          excerpt: 'Some gateways, Razorpay among them, leave the order pending when the customer closes the payment window.',
          html: `
<p>Some payment gateways, <strong>Razorpay</strong> among them, leave the order as <strong>Pending payment</strong> when the customer cancels or closes the payment window, because the customer may still retry. That is why it doesn’t show as “Failed” in WooCommerce.</p>
<p>OrderPulseX lists these orders under <strong>Failed orders → Not completed</strong> about 30 minutes later, or as soon as WooCommerce cancels them, and alerts you then. See <a href="${P}/not-completed-payments">Payments not completed</a>.</p>
`,
        },
        {
          slug: 'customer-cannot-pay',
          title: 'The customer can’t pay from the recovery email',
          excerpt: 'Turn off express checkouts that replace WooCommerce’s checkout and exclude /checkout/ from caching.',
          html: `
<p>The recovery link opens the order’s payment page. If the order can no longer be paid, it puts the same items back in the cart and goes to checkout. See <a href="${P}/payment-link">How the recovery link works</a>.</p>
<h2>If the gateway’s button does nothing</h2>
<ul>
<li>Turn off one-click or express checkouts that replace WooCommerce’s checkout, for example <strong>Razorpay Magic Checkout</strong>.</li>
<li>Exclude <code>/checkout/</code> from caching in your caching plugin, host or CDN.</li>
</ul>
<aside data-callout="tip"><p><strong>OrderPulseX → Help &amp; support</strong> checks your payment settings for these problems.</p></aside>
`,
        },
        {
          slug: 'background-jobs-run-late',
          title: 'Background jobs or alarms run late',
          excerpt: 'WordPress background jobs start when someone visits the site. On quiet sites, ask your host to call wp-cron.php.',
          html: `
<p>OrderPulseX’s checks, such as the <a href="${P}/sales-alarm">sales alarm</a>, run as WordPress background jobs. These only start when someone visits the site, so on quiet sites they can run late.</p>
<h2>The fix</h2>
<p>Ask your host to call <code>wp-cron.php</code> every few minutes with a real server cron job. The <a href="${P}/store-health-check">store health check</a> shows whether background jobs are running.</p>
`,
        },
        {
          slug: 'supported-gateways',
          title: 'Which payment gateways are supported?',
          excerpt: 'Any gateway that uses WooCommerce orders. Pending-payment gateways are caught as not completed.',
          html: `
<p>OrderPulseX works with the orders WooCommerce creates, so it works with payment gateways that use WooCommerce’s normal order flow. It reads each gateway’s own failure message and shows it next to a plain-language reason.</p>
<ul>
<li>When a gateway marks the payment as failed, the order appears under <strong>Failed orders</strong>.</li>
<li>When a gateway leaves the order as <strong>Pending payment</strong> (Razorpay does this when the customer closes the payment window), it appears under <strong>Failed orders → Not completed</strong>. See <a href="${P}/pending-payment-not-failed">this article</a>.</li>
<li>Cash on delivery, bank transfer and cheque orders are never treated as unpaid. COD orders have their own <a href="${P}/cash-on-delivery-report">summary</a>.</li>
</ul>
<p>The <a href="${P}/store-health-check">store health check</a> lists your payment methods, and <strong>Help &amp; support</strong> checks their settings.</p>
`,
        },
        {
          slug: 'get-help',
          title: 'Get help',
          excerpt: 'Ask on the WordPress.org support forum and include the system info from Help & support.',
          html: `
<ol>
<li>Check the <a href="${P}/faq">frequently asked questions</a>.</li>
<li>Open <strong>OrderPulseX → Help &amp; support</strong> and copy the <strong>system info</strong>.</li>
<li>Post your question on the <a href="${FORUM}">WordPress.org support forum</a> and add the system info, so we can answer faster.</li>
</ol>
<aside data-callout="warning"><p>Never post passwords or license keys.</p></aside>
<p>OrderPulseX is built and maintained by Kelvora Enterprises. Email: <a href="mailto:contact@orderpulsex.com">contact@orderpulsex.com</a></p>
`,
        },
        {
          slug: 'faq',
          title: 'Frequently asked questions',
          excerpt: 'Quick answers about speed, data, access, limits, emails, payments and support.',
          html: `
<h2>Does it slow down my store?</h2>
<p>No. OrderPulseX loads no CSS or JavaScript on your shop pages and makes no outside calls while a page loads.</p>
<h2>Does it send my customers’ data anywhere?</h2>
<p>No. Failed orders, errors and reports stay in your WordPress database. The optional outside calls are the OrderPulseX error report (off by default, sent only when you click, with OrderPulseX’s own errors) and, if you switch it on, daily totals for your account (counts and amounts only). Neither ever includes customer data. See <a href="${P}/privacy-and-data">Privacy</a>.</p>
<h2>Can my store manager change the settings?</h2>
<p>No. Only administrators can change settings and the connection. Store managers can work with failed orders, errors, reports and recovery.</p>
<h2>Is there a usage limit?</h2>
<p>No. The free plugin has no quotas and no time limits.</p>
<h2>Is the free version limited?</h2>
<p>No. Every feature works in full with no monthly cap, no trial period and no sign-up. Extra features such as WhatsApp and SMS alerts and follow-up emails come in OrderPulseX Pro, a separate plugin.</p>
<h2>A Razorpay (or other) payment failed, but the order shows “Pending payment”. Why?</h2>
<p>Some gateways leave the order as “Pending payment” when the customer cancels or closes the payment window, because the customer may still retry. OrderPulseX lists these under <strong>Failed orders → Not completed</strong> about 30 minutes later, or as soon as WooCommerce cancels them, and alerts you then.</p>
<h2>Recovery emails or alerts don’t arrive</h2>
<p>Set up your own SMTP server in <strong>OrderPulseX → Settings → Email</strong> and click <strong>Send test email</strong>. Use a From address on your own domain, verified with your email provider. Any email that fails is listed under <strong>Errors</strong> with the mail server’s exact message.</p>
<h2>The customer can’t pay from the recovery email</h2>
<p>The link opens the order’s payment page. If the order can no longer be paid, it puts the same items back in the cart and goes to checkout. If the gateway’s button does nothing, turn off one-click or express checkouts that replace WooCommerce’s checkout (for example Razorpay Magic Checkout), and exclude /checkout/ from caching. <strong>OrderPulseX → Help &amp; support</strong> checks your payment settings for these problems.</p>
<h2>Background jobs or alarms run late</h2>
<p>They run as WordPress background jobs, which start when someone visits the site. On quiet sites ask your host to call wp-cron.php every few minutes.</p>
<h2>Where do I get help?</h2>
<p>Use the <a href="${FORUM}">WordPress.org support forum</a>. Add the system info from <strong>OrderPulseX → Help &amp; support</strong> to your post so we can answer faster. Never post passwords or license keys.</p>
<h2>Who makes OrderPulseX?</h2>
<p>OrderPulseX is built and maintained by Anwarul Haque at Kelvora Enterprises. Website: <a href="https://orderpulsex.com">orderpulsex.com</a> · Company: <a href="https://kelvoraofficial.com">kelvoraofficial.com</a> · Email: <a href="mailto:contact@orderpulsex.com">contact@orderpulsex.com</a></p>
`,
        },
      ],
    },
  ],
}
