import type { SeedProduct } from '../seed'

type Category = SeedProduct['categories'][number]
type Article = Category['articles'][number]

const P = '/orderpulsex-pro'
const fig = (file: string, alt: string, w: number, h: number, caption = '') =>
  `<figure><a href="/guides/${file}"><img src="/guides/${file}" alt="${alt}" width="${w}" height="${h}"></a>${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`

export const allFeatures: Article = {
  slug: 'all-features',
  title: 'All Pro features and where to find them',
  excerpt: 'Every feature of OrderPulseX Pro on one page, with its place in the menu and a link to the guide.',
  featured: true,
  html: `
<p>Every paid plan has all of these features. All menu paths start with <strong>OrderPulseX</strong> in your WordPress admin.</p>
<h2>Win back failed payments</h2>
<table><thead><tr><th>Feature</th><th>Where</th></tr></thead><tbody>
<tr><td><a href="${P}/recovery-emails">Automatic recovery emails, 2nd and 3rd reminder, your own text</a></td><td>Settings → Failed-order recovery → Recovery emails</td></tr>
<tr><td><a href="${P}/whatsapp-and-sms">WhatsApp and SMS to customers</a></td><td>Settings → Notifications → WhatsApp, SMS</td></tr>
<tr><td><a href="${P}/customer-help-box">Customer help box with contact buttons</a></td><td>Settings → Failed-order recovery → Customer help box</td></tr>
<tr><td><a href="${P}/pay-again">Pay again for a cancelled order</a></td><td>Settings → Failed-order recovery → Pay again button</td></tr>
<tr><td><a href="${P}/payment-link-and-saved-cart">Secure payment link and saved cart</a></td><td>Works by itself. Settings → Failed-order recovery → Recovery emails</td></tr>
<tr><td><a href="${P}/help-a-customer-pay">Look up a customer and create an order for them</a></td><td>Orders → Failed orders</td></tr>
</tbody></table>
<h2>See what needs you</h2>
<table><thead><tr><th>Feature</th><th>Where</th></tr></thead><tbody>
<tr><td><a href="${P}/dashboard">Dashboard with a To do list and money at risk</a></td><td>Dashboard</td></tr>
<tr><td><a href="${P}/orders-screen">Failed and not completed orders, sorted by the best chances</a></td><td>Orders</td></tr>
<tr><td><a href="${P}/why-payments-fail">The reason for each failed payment and what to do</a></td><td>Orders, and Dashboard → Why payments failed</td></tr>
<tr><td><a href="${P}/recovered-orders">Recovered orders and what brought the customer back</a></td><td>Orders → Recovered</td></tr>
<tr><td><a href="${P}/cash-on-delivery">Cash on delivery: delivered, open and lost</a></td><td>Orders → COD orders</td></tr>
<tr><td><a href="${P}/stuck-orders">Stuck orders with bulk actions</a></td><td>Orders → Stuck orders</td></tr>
<tr><td><a href="${P}/order-page-box">OrderPulseX box on each order</a></td><td>WooCommerce → Orders → open an order</td></tr>
<tr><td><a href="${P}/reports-and-export">Reports, order analytics, CSV and PDF</a></td><td>Reports</td></tr>
</tbody></table>
<h2>Alerts for you</h2>
<table><thead><tr><th>Feature</th><th>Where</th></tr></thead><tbody>
<tr><td><a href="${P}/owner-alerts">Email alert and pop-up when a payment fails</a></td><td>Settings → Notifications</td></tr>
<tr><td><a href="${P}/whatsapp-and-sms">WhatsApp and SMS alerts on your phone</a></td><td>Settings → Notifications → WhatsApp, SMS</td></tr>
<tr><td><a href="${P}/sales-alarm">Sales alarm with likely reasons</a></td><td>Settings → Notifications → Sales alarm</td></tr>
<tr><td><a href="${P}/messages-sent">List of every message, with resend</a></td><td>Orders → Messages sent</td></tr>
</tbody></table>
<h2>Keep the store healthy</h2>
<table><thead><tr><th>Feature</th><th>Where</th></tr></thead><tbody>
<tr><td><a href="${P}/gateway-and-store-health">Payment gateway health and store health check</a></td><td>Dashboard</td></tr>
<tr><td><a href="${P}/error-log">Error log with the plugin that caused each error</a></td><td>Errors</td></tr>
<tr><td><a href="${P}/email-delivery">Email delivery through your own email service</a></td><td>Settings → Notifications → Email delivery</td></tr>
</tbody></table>
<h2>Your store and your team</h2>
<table><thead><tr><th>Feature</th><th>Where</th></tr></thead><tbody>
<tr><td><a href="${P}/store-holiday">Store holiday</a></td><td>Settings → Your store</td></tr>
<tr><td><a href="${P}/phone-and-whatsapp-at-checkout">Mobile and WhatsApp number at checkout, WhatsApp and Call buttons on orders</a></td><td>Settings → Your store → Phone &amp; WhatsApp at checkout</td></tr>
<tr><td><a href="${P}/customer-consent">Customer consent at checkout</a></td><td>Settings → Your store → Customer consent</td></tr>
<tr><td><a href="${P}/colours-and-style">Colors, help box design and admin look</a></td><td>Settings → Display</td></tr>
<tr><td><a href="${P}/team-access">What store managers can see and do</a></td><td>WordPress → Users</td></tr>
<tr><td><a href="${P}/add-ons">Add-ons</a></td><td>Add-ons</td></tr>
<tr><td><a href="${P}/get-support">Email support with ticket history</a></td><td>Help &amp; support</td></tr>
</tbody></table>
<h2>Set up your services</h2>
<ul>
<li><a href="${P}/category/whatsapp-setup">WhatsApp setup guides</a></li>
<li><a href="${P}/category/sms-setup">SMS setup guides</a></li>
<li><a href="${P}/category/email-setup">Email setup guides</a></li>
</ul>
`,
}

export const recoverExtra: Article[] = [
  {
    slug: 'payment-link-and-saved-cart',
    title: 'The payment link and the saved cart',
    excerpt: 'What happens when a customer clicks the link in your message, and how the cart comes back by itself.',
    html: `
<p>Both features make paying again as short as possible. They work from the start.</p>
<h2>The payment link</h2>
<p>Every recovery email, WhatsApp message and SMS has a personal link. When the customer clicks it:</p>
<ol>
<li>The same products go into a fresh cart, at today’s prices.</li>
<li>Checkout opens and the customer pays.</li>
<li>The new order is linked to the failed one, and the sale counts as <a href="${P}/recovered-orders">recovered</a>.</li>
</ol>
<ul>
<li>Each link is valid for <strong>7 days</strong> and signed, so nobody can change it to open another order.</li>
<li>The failed order itself is not changed.</li>
</ul>
<h3>Try it yourself</h3>
<p>Open <strong>Orders → Failed orders</strong>, click the <strong>⋮</strong> menu of an order, right-click <strong>Test the payment link</strong> and open it in a private window. In a normal window it replaces your own cart on the store.</p>
<h2>The saved cart</h2>
<p>A customer whose payment failed may come back without clicking a link. Within 7 days they find the same products in their cart, with a short note.</p>
<ul>
<li>It happens once per order, and never after the customer has paid.</li>
<li>A cart that already has products is never touched.</li>
<li>Products that are out of stock are skipped.</li>
<li>Guests are recognized by one small cookie that your own store sets at checkout. It lasts 7 days.</li>
</ul>
<p>To switch it off, go to <strong>Settings → Failed-order recovery → Recovery emails</strong> and untick <strong>Put the items back in the cart when the customer returns</strong>.</p>
<h2>The customer still can’t pay?</h2>
<ul>
<li>Switch off express checkouts that replace WooCommerce’s checkout, such as Razorpay Magic Checkout.</li>
<li>Exclude <code>/checkout/</code> from your caching plugin and from Cloudflare.</li>
<li>Check that your gateway is not in test mode. An order that was started in test mode can’t be paid with live keys.</li>
</ul>
<p><strong>OrderPulseX → Help &amp; support</strong> checks your payment settings for these problems.</p>
`,
  },
  {
    slug: 'help-a-customer-pay',
    title: 'Help a customer who contacts you',
    excerpt: 'Find all failed orders of one customer, send the link again or create a new order while you talk.',
    html: `
<p>A customer calls or writes: “My payment didn’t work.” Here is the fastest way to help.</p>
<h2>1. Find the order</h2>
<p>Go to <strong>OrderPulseX → Orders → Failed orders</strong>. Open <strong>More filters</strong> and search by order number, name, email or phone.</p>
<p>For a customer with an account, click <strong>Customer #…</strong> on the order, or type the number under <strong>Customer ID</strong> and click <strong>Find</strong>. You then see all failed orders of this customer.</p>
<h2>2. Tell them what happened</h2>
<p>The order card shows the reason in plain words and the payment gateway’s own message. See <a href="${P}/why-payments-fail">Why payments fail</a>.</p>
<aside data-callout="warning"><p>Did the bank take the money? Look up the payment in your gateway’s dashboard before the customer pays again.</p></aside>
<h2>3. Get the order paid</h2>
<ul>
<li><strong>Send recovery email</strong> sends the link to the customer. You can send another one after 12 hours.</li>
<li><strong>Create order for this customer</strong> opens a new WooCommerce order with the customer already filled in. Add the products while you talk.</li>
</ul>
<p>The button appears after you have searched for a customer ID.</p>
`,
  },
]

export const ordersExtra: Article[] = [
  {
    slug: 'why-payments-fail',
    title: 'Why payments fail, and what to do',
    excerpt: 'What each reason on a failed order means and the best next step, from “Card declined” to “Payment timed out”.',
    featured: true,
    html: `
<p>Each failed order shows two things: a reason in plain words, and the exact message of your payment gateway.</p>
<h2>What the reasons mean</h2>
<table><thead><tr><th>Reason</th><th>What happened</th><th>What to do</th></tr></thead><tbody>
<tr><td><strong>Card declined by the bank</strong></td><td>The customer’s bank said no. This is common for new cards, foreign payments or unusual amounts.</td><td>Ask the customer to use another card or payment method.</td></tr>
<tr><td><strong>Insufficient funds or limit reached</strong></td><td>There was not enough money, or the daily card or UPI limit was used up.</td><td>Send a reminder a day later.</td></tr>
<tr><td><strong>Verification (OTP / 3-D Secure) not completed</strong></td><td>The customer did not finish the bank’s check.</td><td>Send the link again. Many simply missed the code.</td></tr>
<tr><td><strong>Card expired</strong></td><td>The card is too old.</td><td>Ask for another card.</td></tr>
<tr><td><strong>Wrong card or UPI details</strong></td><td>A number was mistyped.</td><td>Send the link again.</td></tr>
<tr><td><strong>Blocked by the payment provider’s checks</strong></td><td>The gateway’s risk check stopped the payment.</td><td>Look at the payment in your gateway’s dashboard.</td></tr>
<tr><td><strong>Technical problem / timeout</strong>, <strong>Payment timed out</strong></td><td>Something broke on the way.</td><td>If it happens often, check <a href="${P}/gateway-and-store-health">gateway health</a> and <a href="${P}/error-log">errors</a>.</td></tr>
<tr><td><strong>Gateway update arrived late: may be paid</strong></td><td>The gateway may have received the money after all.</td><td>Check the gateway’s dashboard before you write to the customer.</td></tr>
<tr><td><strong>Customer cancelled the payment</strong></td><td>The customer closed the payment window.</td><td>A short reminder often helps.</td></tr>
<tr><td><strong>Payment not completed</strong></td><td>The customer left the payment page.</td><td>Send a reminder.</td></tr>
<tr><td><strong>Not paid in time</strong></td><td>WooCommerce cancelled the order when the <strong>Hold stock</strong> time was over.</td><td>Give customers more time under <strong>WooCommerce → Settings → Products → Inventory</strong>.</td></tr>
<tr><td><strong>Reason not given</strong></td><td>The gateway sent no message.</td><td>Look up the payment in your gateway’s dashboard.</td></tr>
</tbody></table>
<h2>One customer or many?</h2>
<p>One failure is usually the customer’s bank. When many orders fail with the same reason on the same day, the problem is probably your gateway or your store. The Dashboard card <strong>Why payments failed</strong> shows which reasons cost you the most in the last 30 days.</p>
<h2>Failed or not completed?</h2>
<p>Some gateways, for example Razorpay, report nothing when a customer closes the payment window. The order then stays <strong>Pending payment</strong>. OrderPulseX lists it under <strong>Orders → Not completed</strong> after about 30 minutes.</p>
`,
  },
  {
    slug: 'recovered-orders',
    title: 'Recovered orders: what you won back',
    excerpt: 'See which failed orders were paid later, how much they brought in and which message brought the customer back.',
    html: `
<p>Go to <strong>OrderPulseX → Orders → Recovered</strong>. It lists orders that failed first and were paid later.</p>
${fig('orderpulsex-pro/recovered.webp', 'The Recovered orders screen with the amount won back and a table of recovered orders', 1600, 1000)}
<h2>What you see</h2>
<ul>
<li>How many orders were won back and their value, for the dates you choose.</li>
<li><strong>Recovered by source</strong>: whether the customer came through the email, WhatsApp, SMS or Pay again, or returned without a link.</li>
<li>For each order: when it failed, when it was paid and by which new order.</li>
</ul>
<h2>How sure is it?</h2>
<ul>
<li><strong>Certain</strong>: the customer used a link from OrderPulseX.</li>
<li><strong>Likely</strong>: a customer with the same email or phone bought at least one of the same products within 7 days.</li>
</ul>
<h2>Why does the order still say Failed or Cancelled?</h2>
<p>OrderPulseX leaves the old order as it was. The money is on the new order, which is named next to it.</p>
<aside data-callout="note"><p>Was the new order paid with cash on delivery? Then the money only arrives with the parcel. The list says so.</p></aside>
<h2>Get told when it happens</h2>
<p>When a failed order is paid, you get an email. If you use plain WordPress mail, you see a message in your WordPress admin instead. Set up <a href="${P}/email-delivery">Email delivery</a> to get it by email.</p>
`,
  },
  {
    slug: 'cash-on-delivery',
    title: 'Cash on delivery orders',
    excerpt: 'See how many COD orders were delivered, are still open or were lost, and choose which statuses count.',
    html: `
<p>With cash on delivery you are only paid when the parcel arrives. Go to <strong>OrderPulseX → Orders → COD orders</strong> to see how the orders of the last 30 days ended.</p>
${fig('orderpulsex-pro/cash-on-delivery.webp', 'The Cash on delivery screen with delivered, open and lost orders', 1600, 1000)}
<table><thead><tr><th>Group</th><th>Counts these statuses at first</th></tr></thead><tbody>
<tr><td><strong>Delivered</strong></td><td>Completed</td></tr>
<tr><td><strong>Lost</strong></td><td>Cancelled, Refunded, Failed</td></tr>
<tr><td><strong>Not yet delivered</strong></td><td>Everything else</td></tr>
</tbody></table>
<p>The loss percentage compares lost orders with all orders that have an outcome. Open orders are not included.</p>
<h2>Use your own statuses</h2>
<p>Many shipping plugins add statuses such as <strong>RTO</strong> or <strong>Returned</strong>.</p>
<ol>
<li>Open <strong>Which statuses count as Delivered or Lost?</strong></li>
<li>Tick the right ones in each list.</li>
<li>Click <strong>Save COD statuses</strong>. You can change them at any time.</li>
</ol>
<aside data-callout="note"><p>COD orders are never treated as failed payments, and customers get no reminder for them.</p></aside>
`,
  },
  {
    slug: 'order-page-box',
    title: 'The OrderPulseX box on an order',
    excerpt: 'Open any WooCommerce order to see what happened to its payment, what to do and which messages were sent.',
    html: `
<p>Open an order under <strong>WooCommerce → Orders</strong>. The <strong>OrderPulseX</strong> box is on the right.</p>
${fig('orderpulsex/order-page-box.webp', 'The OrderPulseX box with the payment status, the reason, the advice and the activity list', 360, 530, 'The box in the free plugin. In Pro it looks the same.')}
<ul>
<li><strong>Status</strong>: Payment failed, Payment not completed, Recovered or no payment problem.</li>
<li><strong>Reason</strong>: in plain words, with the exact message of the payment gateway.</li>
<li><strong>What to do</strong>, with a button to send a reminder.</li>
<li><strong>Linked order</strong>: the new order that replaced a failed one, or the other way round.</li>
<li><strong>Activity</strong>: every email, WhatsApp message and SMS for this order, and why a message was not sent.</li>
</ul>
<p>The same entries are in WooCommerce’s <strong>Order notes</strong>. Deleting a note there does not delete OrderPulseX’s own record.</p>
<h2>Paid, but marked as cancelled?</h2>
<p>Sometimes a gateway confirms a payment after WooCommerce has cancelled the order. OrderPulseX notices this, sets the order back to its paid status, stops the reminders and adds a note.</p>
`,
  },
]

export const checks: Category = {
  slug: 'dashboard-store-checks',
  name: 'Dashboard and store checks',
  description: 'Read the Dashboard, notice when sales stop, and find the plugin or gateway that causes a problem.',
  icon: 'activity',
  articles: [
    {
      slug: 'dashboard',
      title: 'A tour of the Dashboard',
      excerpt: 'What each part of the Dashboard tells you, from the To do list to money at risk and trends.',
      featured: true,
      html: `
<p>Click <strong>OrderPulseX Pro</strong> in the WordPress menu. The Dashboard answers one question: is something costing you sales right now?</p>
${fig('orderpulsex-pro/dashboard.webp', 'The OrderPulseX Pro Dashboard with four figures and a To do list', 1600, 778)}
<h2>1. The dark box: what needs you</h2>
<table><thead><tr><th>Figure</th><th>Last 30 days</th></tr></thead><tbody>
<tr><td><strong>Not collected</strong></td><td>Failed payments that nobody has paid yet</td></tr>
<tr><td><strong>Recovered</strong></td><td>Failed payments that were paid later</td></tr>
<tr><td><strong>Recovery rate</strong></td><td>The share of failed payments you won back</td></tr>
<tr><td><strong>Sales</strong></td><td>All paid orders</td></tr>
</tbody></table>
<p>The <strong>To do</strong> list below has a button for each job. Work through it from top to bottom.</p>
<h2>2. Your safeguards</h2>
<p>Four cards show whether the <a href="${P}/sales-alarm">sales alarm</a>, <a href="${P}/error-log">error log</a>, <a href="${P}/recovery-emails">recovery emails</a> and <a href="${P}/email-delivery">email delivery</a> are set up.</p>
<h2>3. Revenue at risk</h2>
<p>The value of this month’s failed or unpaid orders. Each order counts once, even if the customer tried several times. <strong>Estimated lost</strong> means more than 7 days have passed. Some of these customers may still come back.</p>
<h2>4. Why payments failed</h2>
<p>The most common reasons, with the number of orders and the money. See <a href="${P}/why-payments-fail">Why payments fail</a>.</p>
<h2>5. Site upkeep</h2>
<p>Waiting updates for WordPress, plugins and themes, and plugins you no longer use.</p>
<h2>6. Payment gateway health and store setup</h2>
<p>See <a href="${P}/gateway-and-store-health">Payment gateway health and the store health check</a>.</p>
<h2>7. Trends</h2>
<p>Sales and failed payments of the last 7 days, the share of successful checkouts, and how many failed payments were recovered.</p>
<aside data-callout="tip"><p>Click the small <strong>?</strong> next to a title for a short explanation. <strong>How we count these numbers</strong> at the bottom explains each figure.</p></aside>
`,
    },
    {
      slug: 'sales-alarm',
      title: 'Set up the sales alarm',
      excerpt: 'Get told when your store stops selling during its normal hours, with the most likely reasons.',
      featured: true,
      html: `
<p>When checkout breaks, there is often no error to see. Orders simply stop. The sales alarm notices this for you.</p>
<h2>Set it up</h2>
${fig('orderpulsex-pro/sales-alarm.webp', 'The Sales alarm settings with trading days, hours, the quiet time and where the alarm is sent', 1244, 1190)}
<ol>
<li>Go to <strong>OrderPulseX → Settings → Notifications → Sales alarm</strong> and tick <strong>Turn on the sales alarm</strong>.</li>
<li>Choose the days and hours when your store normally sells, in your store’s time zone. For example, 9 to 21.</li>
<li>Choose after how many hours without a completed order you want to know. If you sell a few orders an hour, 2 or 3 hours is a good start. A store with a few orders a day needs 6 or more, or you get false alarms.</li>
<li>Choose whether you want a reminder if it stays quiet: never, or after 3, 6 or 12 more hours.</li>
<li>Choose where it reaches you: email, WordPress dashboard, WhatsApp or SMS. Click <strong>Save</strong>.</li>
</ol>
<aside data-callout="note"><p>WhatsApp and SMS alarms need a service that can send free text: Twilio, Vonage or a webhook. For WhatsApp, Twilio only delivers free text within 24 hours after you wrote to that number.</p></aside>
<h2>What it checks for you</h2>
<p>The alarm message lists the most likely reasons, the most serious first:</p>
<ul>
<li>no payment method is switched on,</li>
<li>a payment method fails more often than usual,</li>
<li>the checkout page is missing or not published,</li>
<li>a plugin or theme caused errors,</li>
<li>customers reach the payment and leave,</li>
<li>orders are waiting on hold,</li>
<li>the store is on holiday or has no products.</li>
</ul>
<p>If everything looks fine, fewer visitors are the likely reason. You can see the same check at any time under <strong>Reports → Sales alarm</strong>.</p>
<h2>When the alarm comes</h2>
<ol>
<li>Place a small test order.</li>
<li>Follow the first reason in the message.</li>
<li>Once it is fixed, send <a href="${P}/recovery-emails">recovery emails</a> to the customers who could not pay.</li>
</ol>
<p>The alarm checks once an hour through a WordPress background job. On a quiet site it can be late. See <a href="${P}/gateway-and-store-health">the store health check</a>.</p>
`,
    },
    {
      slug: 'error-log',
      title: 'The error log',
      excerpt: 'Turn on error capture and see which plugin, theme or setting breaks pages, checkout or emails.',
      html: `
<p>Go to <strong>OrderPulseX → Errors</strong>. It shows technical problems on your site in plain words, with the plugin or theme that caused them.</p>
<h2>Turn it on</h2>
<ol>
<li>Open <strong>Error capture settings</strong> at the bottom of the page.</li>
<li>Tick <strong>Save every error on this site, with where it came from</strong>.</li>
<li>Click <strong>Save</strong>.</li>
</ol>
${fig('orderpulsex-pro/errors.webp', 'The Errors screen with four figures, where errors come from and the list of saved errors', 1600, 1000)}
<h2>What to look at first</h2>
<table><thead><tr><th>Figure</th><th>Meaning</th><th>What to do</th></tr></thead><tbody>
<tr><td><strong>Critical</strong></td><td>A page did not load.</td><td>Fix it now.</td></tr>
<tr><td><strong>Checkout errors</strong></td><td>Messages that customers saw at checkout.</td><td>Read these next. They cost sales.</td></tr>
<tr><td><strong>Failed emails</strong></td><td>OrderPulseX could not send an email.</td><td>Check <a href="${P}/email-delivery">Email delivery</a>.</td></tr>
<tr><td><strong>Errors &amp; warnings</strong></td><td>Smaller problems in plugins, the theme or WordPress.</td><td>Look at them when you have time.</td></tr>
</tbody></table>
<h2>Find the cause</h2>
<ul>
<li>Under <strong>Where errors come from</strong>, click a source to see only its errors.</li>
<li>Open an error to see the page, the time, how often it happened and, at checkout, what was in the cart.</li>
<li><strong>What to do</strong> gives the next step. <strong>Copy for support</strong> copies the details for the plugin’s support team.</li>
<li><strong>Clear all</strong> empties the list. This can’t be undone.</li>
</ul>
<h2>Privacy</h2>
<p>Saved errors stay on your store. Customer names, emails and card numbers are never saved. <strong>Send OrderPulseX errors to the developer</strong> is a separate choice. It is off, covers only OrderPulseX’s own errors and sends only when you click.</p>
`,
    },
    {
      slug: 'gateway-and-store-health',
      title: 'Payment gateway health and the store health check',
      excerpt: 'Notice a payment method that fails more than usual, and fix the settings OrderPulseX depends on.',
      html: `
<p>Both are on the <strong>Dashboard</strong>.</p>
<h2>Payment gateway health</h2>
<p>For each payment method you see the paid and failed payments of the last 7 days. The status compares them with the 30 days before.</p>
<table><thead><tr><th>Status</th><th>Meaning</th></tr></thead><tbody>
<tr><td><strong>Healthy</strong></td><td>About the same as usual</td></tr>
<tr><td><strong>Watch</strong></td><td>10 percentage points or more above the usual failure rate</td></tr>
<tr><td><strong>Needs attention</strong></td><td>20 points or more above it, or the last 3 payments failed</td></tr>
<tr><td><strong>Critical</strong></td><td>At least half of the payments fail, or the last 5 failed</td></tr>
<tr><td><strong>Not enough data</strong></td><td>Fewer than 10 payments, which is too few to judge</td></tr>
</tbody></table>
<p>When a method looks bad:</p>
<ol>
<li>Read the gateway’s messages under <strong>Orders → Failed orders</strong>.</li>
<li>Check the <a href="${P}/error-log">error log</a> for checkout errors.</li>
<li>Look at the gateway’s own dashboard or status page.</li>
<li>Switch on a second payment method until it is fixed.</li>
</ol>
<h2>Store health check</h2>
<p>It checks what OrderPulseX needs and gives you a button to fix each problem:</p>
<ul>
<li><strong>WooCommerce</strong> and <strong>PHP</strong> versions</li>
<li><strong>Payment methods</strong> and settings that stop customers from paying</li>
<li><strong>Background jobs</strong></li>
<li><strong>Email delivery</strong></li>
<li><strong>Error log</strong></li>
<li><strong>OrderPulseX data</strong> on your store</li>
</ul>
<h2>Background jobs run late?</h2>
<p>Reminders and alarms are WordPress background jobs. They only start when somebody visits your site, so a quiet store can be late. Ask your hosting company:</p>
<p>“Please run <code>wp-cron.php</code> for my WordPress site every 5 minutes with a server cron job.”</p>
`,
    },
  ],
}

export const storeExtra: Article[] = [
  {
    slug: 'team-access',
    title: 'What your team can see and do',
    excerpt: 'Store managers can work with orders, errors and reports. Only administrators change settings.',
    html: `
<p>OrderPulseX uses the user roles of WordPress and WooCommerce. You don’t need to set anything up.</p>
<table><thead><tr><th>Task</th><th>Administrator</th><th>Shop manager</th></tr></thead><tbody>
<tr><td>Dashboard, orders, reports and errors</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Send recovery emails</td><td>Yes</td><td>Yes</td></tr>
<tr><td>See names and emails on the failed-order cards</td><td>Yes</td><td>No</td></tr>
<tr><td>Change settings, services and keys</td><td>Yes</td><td>No</td></tr>
<tr><td>Activate or remove the license</td><td>Yes</td><td>No</td></tr>
</tbody></table>
<h2>Add a team member</h2>
<ol>
<li>In WordPress open <strong>Users → Add New User</strong>.</li>
<li>Enter their email address and choose the role <strong>Shop manager</strong>.</li>
</ol>
<aside data-callout="note"><p>A shop manager can still open orders in WooCommerce and see the customer’s details there. That is how WooCommerce works.</p></aside>
`,
  },
  {
    slug: 'add-ons',
    title: 'Add-ons',
    excerpt: 'Extra tools that work with OrderPulseX. They are being built and appear under Add-ons when they are ready.',
    html: `
<p>Go to <strong>OrderPulseX → Add-ons</strong>. Add-ons are separate plugins for special jobs. You only install the ones you want.</p>
<p>At the moment they are all marked <strong>Coming soon</strong>, for example tools for abandoned checkouts, product reviews and wishlists. Nobody needs an add-on to use the features in this help section.</p>
<h2>When an add-on is ready</h2>
<ul>
<li>An <strong>Install</strong> button appears on its card.</li>
<li>Your OrderPulseX license covers it. You don’t need a second key.</li>
</ul>
`,
  },
]

export const proFeatureSeo: Record<string, [string, string, string]> = {
  'orderpulsex-pro/category/dashboard-store-checks': ['OrderPulseX Pro Dashboard and Store Checks', 'Read the OrderPulseX Pro Dashboard, set up the sales alarm, use the error log and see which payment gateway or plugin is costing you WooCommerce sales.', 'woocommerce store monitoring, sales alarm, error log'],
  'orderpulsex-pro/all-features': ['All OrderPulseX Pro Features', 'The full list of OrderPulseX Pro features for WooCommerce: recovery emails, WhatsApp, SMS, alerts, reports, store checks and more, with a guide for each.', 'OrderPulseX Pro features, woocommerce failed payment recovery'],
  'orderpulsex-pro/payment-link-and-saved-cart': ['Payment Link and Saved Cart After a Failed Payment', 'How the OrderPulseX Pro payment link refills the cart and opens checkout, how long it is valid, and how the saved cart brings WooCommerce customers back.', 'woocommerce payment link, restore cart, failed payment'],
  'orderpulsex-pro/help-a-customer-pay': ['Help a Customer Whose Payment Failed', 'Find all failed WooCommerce orders of one customer, explain what went wrong, send the payment link again or create a new order while you talk.', 'customer payment failed, create order for customer woocommerce'],
  'orderpulsex-pro/why-payments-fail': ['Why WooCommerce Payments Fail and What to Do', 'Card declined, insufficient funds, OTP not completed or timed out: what each payment failure reason means in OrderPulseX Pro and the best next step.', 'why payments fail woocommerce, card declined, otp not completed'],
  'orderpulsex-pro/recovered-orders': ['Recovered Orders in OrderPulseX Pro', 'See which failed WooCommerce orders were paid later, how much money you won back and whether email, WhatsApp, SMS or Pay again brought the customer back.', 'recovered orders woocommerce, recovery rate, recovery source'],
  'orderpulsex-pro/cash-on-delivery': ['Cash on Delivery Orders in OrderPulseX Pro', 'See how many cash on delivery orders were delivered, are still open or were lost, and count statuses from your shipping plugin such as RTO or Returned.', 'woocommerce cod orders, cash on delivery loss, rto'],
  'orderpulsex-pro/order-page-box': ['The OrderPulseX Box on a WooCommerce Order', 'See the payment status, failure reason, advice and every message sent for an order, right on the WooCommerce order page, and how late payments are fixed.', 'woocommerce order payment status, order notes, payment failed reason'],
  'orderpulsex-pro/dashboard': ['A Tour of the OrderPulseX Pro Dashboard', 'What each part of the OrderPulseX Pro Dashboard means: the To do list, money not collected, recovery rate, revenue at risk, safeguards and trends.', 'OrderPulseX Pro dashboard, revenue at risk, recovery rate'],
  'orderpulsex-pro/sales-alarm': ['Set Up the WooCommerce Sales Alarm', 'Get an alert by email, WhatsApp or SMS when your WooCommerce store stops selling during its normal hours, together with the most likely reasons.', 'woocommerce sales alarm, no orders alert, checkout broken alert'],
  'orderpulsex-pro/error-log': ['The WooCommerce Error Log in OrderPulseX Pro', 'Turn on error capture in OrderPulseX Pro and see which plugin, theme or setting stops pages, checkout or emails from working, with the next step.', 'woocommerce error log, checkout errors, plugin conflict'],
  'orderpulsex-pro/gateway-and-store-health': ['Payment Gateway Health and Store Health Check', 'Notice when a WooCommerce payment method fails more than usual, read each status, and fix background jobs, email and payment settings with the health check.', 'payment gateway health, woocommerce health check, wp-cron'],
  'orderpulsex-pro/team-access': ['Team Access in OrderPulseX Pro', 'What administrators and shop managers can see and do in OrderPulseX Pro, and how to add a team member who works with failed orders but not with settings.', 'woocommerce shop manager, user roles, team access'],
  'orderpulsex-pro/add-ons': ['OrderPulseX Add-ons', 'Extra plugins that work with OrderPulseX Pro. See where they appear, how they are installed when they are ready and why you need no second license key.', 'OrderPulseX add-ons, woocommerce extensions'],
}
