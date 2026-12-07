import type { SeedProduct } from '../seed'

const P = '/orderpulsex'

export const orderpulsex: SeedProduct = {
  slug: 'orderpulsex',
  name: 'OrderPulseX',
  tagline: 'Failed payment and order recovery for WooCommerce',
  description:
    'Set up OrderPulseX, understand why payments fail, win orders back with recovery emails, and keep an eye on your checkout.',
  platform: 'WooCommerce plugin',
  accent: '#0a9b83',
  status: 'live',
  website_url: 'https://orderpulsex.com/plugins/orderpulsex',
  categories: [
    {
      slug: 'getting-started',
      name: 'Getting started',
      description: 'Install the plugin and find your way around in a few minutes.',
      icon: 'rocket',
      articles: [
        {
          slug: 'what-is-orderpulsex',
          title: 'What is OrderPulseX?',
          excerpt: 'A free WooCommerce plugin that finds failed payments, explains them and helps you win the sale back.',
          featured: true,
          html: `
<p>When a customer’s payment fails, WooCommerce marks the order as <strong>Failed</strong> and moves on. Nobody is told, nobody follows up, and the customer usually buys somewhere else. OrderPulseX closes that gap.</p>
<p>It is a free plugin that runs inside your WordPress dashboard. It collects every failed payment in one list, explains in plain words why it failed, and gives you a one-click way to send the customer a link to pay for the same order.</p>
<h2>What it does for your store</h2>
<ul>
<li><strong>Shows every failed payment</strong> with the customer, amount, payment gateway, time and reason. See <a href="${P}/failed-orders-list">The failed orders list</a>.</li>
<li><strong>Explains why it failed</strong>: codes like “Do not honour (05)” become a clear reason and a suggested next step. See <a href="${P}/why-payments-fail">Why payments fail</a>.</li>
<li><strong>Recovers the sale</strong> with one email containing a secure link to pay for the same order. See <a href="${P}/send-a-recovery-email">Send a recovery email</a>.</li>
<li><strong>Keeps the cart</strong>: if the customer comes back within 7 days, their items are already in the cart.</li>
<li><strong>Watches your checkout</strong>: a sales alarm when orders suddenly stop, payment gateway health, and an error log that names the plugin or theme at fault.</li>
<li><strong>Proves the value</strong> with reports on sales, failed payments and recovered revenue.</li>
</ul>
<h2>What it does not do</h2>
<p>OrderPulseX does not process payments and does not replace your payment gateway. It works with the orders WooCommerce already creates, so it fits alongside any gateway that uses WooCommerce’s normal order statuses.</p>
<aside data-callout="tip"><p>Ready to start? Follow <a href="${P}/install-and-activate">Install and activate OrderPulseX</a>. Your failed orders from the last 30 days appear straight away.</p></aside>
`,
        },
        {
          slug: 'system-requirements',
          title: 'System requirements',
          excerpt: 'The WordPress, WooCommerce and PHP versions OrderPulseX supports.',
          html: `
<p>OrderPulseX runs on any standard WooCommerce store that meets these minimum versions.</p>
<table><thead><tr><th>Software</th><th>Minimum version</th></tr></thead><tbody>
<tr><td>WordPress</td><td>6.2 or newer</td></tr>
<tr><td>WooCommerce</td><td>8.0 or newer (tested up to 11.3)</td></tr>
<tr><td>PHP</td><td>7.4 or newer</td></tr>
</tbody></table>
<h2>Other things that help</h2>
<ul>
<li><strong>Working email sending.</strong> Recovery emails and alerts are sent from your store. WordPress mail works, but an SMTP service is more reliable. See <a href="${P}/set-up-email-sending">Set up email sending</a>.</li>
<li><strong>WordPress scheduled tasks (cron).</strong> Automatic recovery emails and the sales alarm run in the background, so scheduled tasks must be running. The <a href="${P}/store-health-check">store health check</a> tells you if they are not.</li>
</ul>
<aside data-callout="note"><p>OrderPulseX adds no scripts or styles to your shop pages and makes no outside calls, so it does not affect your store’s speed.</p></aside>
`,
        },
        {
          slug: 'install-and-activate',
          title: 'Install and activate OrderPulseX',
          excerpt: 'Add the plugin from your WordPress dashboard and see your failed orders in about a minute.',
          featured: true,
          html: `
<p>Installing OrderPulseX takes about a minute. There is no account to create, no card and no sign-up.</p>
<aside data-callout="note"><p>OrderPulseX is coming soon to the WordPress.org plugin directory. Until it is listed there, install it from the zip file.</p></aside>
<h2>Install from WordPress</h2>
<ol>
<li>In your WordPress dashboard, go to <strong>Plugins › Add New</strong>.</li>
<li>Search for <strong>OrderPulseX</strong>.</li>
<li>On “OrderPulseX – Failed-payment alerts &amp; recovery for WooCommerce” by Kelvora Enterprises, click <strong>Install Now</strong>.</li>
<li>When installation finishes, click <strong>Activate</strong>.</li>
</ol>
<p>A new <strong>OrderPulseX</strong> menu appears in your dashboard. Open it to see the Summary, with your failed orders from the last 30 days already listed.</p>
<h2>Install from a zip file</h2>
<ol>
<li>Go to <strong>Plugins › Add New › Upload Plugin</strong>.</li>
<li>Choose the <code>orderpulsex.zip</code> file and click <strong>Install Now</strong>.</li>
<li>Click <strong>Activate</strong>.</li>
</ol>
<h2>Your next three steps</h2>
<ol>
<li><a href="${P}/set-up-email-sending">Set up email sending</a> and send yourself a test, so recovery emails reach customers.</li>
<li>Run the <a href="${P}/store-health-check">store health check</a> and fix anything it flags.</li>
<li>Open <a href="${P}/failed-orders-list">Failed orders</a> and send your first recovery email.</li>
</ol>
<aside data-callout="note"><p>OrderPulseX needs WooCommerce to be installed and active. If it is not, the plugin shows a notice instead of its dashboard.</p></aside>
`,
        },
        {
          slug: 'summary-dashboard',
          title: 'A tour of the Summary dashboard',
          excerpt: 'What each number on the OrderPulseX Summary means and where to go next.',
          html: `
<p>The <strong>Summary</strong> is the first screen you see when you open OrderPulseX. It answers three questions at a glance: how many payments failed, how much you have won back, and whether checkout is healthy.</p>
<h2>What you see</h2>
<table><thead><tr><th>Tile</th><th>What it tells you</th></tr></thead><tbody>
<tr><td><strong>Failed today</strong></td><td>Payments that failed today. Click through to the failed orders list.</td></tr>
<tr><td><strong>Recovered</strong></td><td>The value of failed orders that customers have since paid.</td></tr>
<tr><td><strong>Checkout</strong></td><td>“Healthy” when your gateways, email sending and background jobs are working. A warning links to what needs attention.</td></tr>
</tbody></table>
<p>Below the tiles you’ll see the most recent failed payments, each with its reason and a ready-to-send recovery email.</p>
<h2>Where to go from here</h2>
<ul>
<li><a href="${P}/failed-orders-list">Failed orders</a>: the full list, filtered by date.</li>
<li><a href="${P}/revenue-at-risk">Revenue at risk</a>: how much is still recoverable.</li>
<li><a href="${P}/reports">Reports</a>: sales, failed and recovered over time.</li>
</ul>
`,
        },
        {
          slug: 'free-and-pro',
          title: 'OrderPulseX Free and Pro compared',
          excerpt: 'Everything in the free plugin, and what OrderPulseX Pro will add.',
          html: `
<p>The free plugin is free forever, with no time limit and no cap on failed orders or recovery emails. Pro adds instant alerts and more automation on top of it, without reinstalling.</p>
<h2>Included in Free</h2>
<ul>
<li>Failed orders list (last 30 days)</li>
<li>Failure reasons in plain words</li>
<li>Revenue at risk</li>
<li>Recovery email, one per order, sent manually or automatically 1 hour after the failure</li>
<li>Saved cart for returning customers</li>
<li>Customer lookup and create order</li>
<li>Payment gateway health</li>
<li>Sales alarm by email</li>
<li>Error log with the cause</li>
<li>Reports for today, the last 7 days or a custom range</li>
<li>Store health check</li>
<li>Recovered-order notice and log</li>
</ul>
<h2>Added in Pro</h2>
<ul>
<li>Email, WhatsApp and SMS alerts</li>
<li>Choose when recovery emails are sent</li>
<li>Your own email wording, plus a follow-up email</li>
<li>A help box for customers whose payment failed</li>
<li>An instant failed-payment alert in WordPress admin</li>
<li>Longer reports: month, quarter and year</li>
<li>Email support</li>
</ul>
<p>An Agency plan adds one dashboard for all client stores and priority support.</p>
<aside data-callout="note"><p>Pro is coming soon. See current plans and join the waiting list on the <a href="https://orderpulsex.com/pricing">pricing page</a>. When it launches, stores in India can pay in rupees by UPI or card.</p></aside>
`,
        },
      ],
    },
    {
      slug: 'failed-payments',
      name: 'Failed payments',
      description: 'See every failed payment, understand the reason and what it is worth.',
      icon: 'alert',
      articles: [
        {
          slug: 'failed-orders-list',
          title: 'The failed orders list',
          excerpt: 'Find every failed payment with the customer, amount, gateway, time and reason.',
          featured: true,
          html: `
<p>Go to <strong>OrderPulseX › Failed orders</strong> to see every payment that failed on your store, in one place.</p>
<h2>What each row shows</h2>
<ul>
<li><strong>Order number and customer</strong></li>
<li><strong>Amount</strong> in the order’s currency</li>
<li><strong>Payment gateway</strong>, for example Razorpay, Stripe or PayPal</li>
<li><strong>Time</strong> the payment failed</li>
<li><strong>Reason</strong> in plain words, for example “Card declined by the bank” or “Bank timeout”</li>
<li><strong>Status</strong>: Payment failed, Email sent or Recovered</li>
</ul>
<p>Next to each order is the <strong>Send recovery email</strong> button.</p>
<h2>Choose a date range</h2>
<p>Switch between <strong>Today</strong>, <strong>Last 7 days</strong> and <strong>Last 30 days</strong>. The totals at the top (failed this month, recovered, value recovered) update with your selection.</p>
<h2>What the statuses mean</h2>
<table><thead><tr><th>Status</th><th>Meaning</th></tr></thead><tbody>
<tr><td>Payment failed</td><td>No recovery email has been sent yet.</td></tr>
<tr><td>Email sent</td><td>The customer has a recovery link and has not paid yet.</td></tr>
<tr><td>Recovered</td><td>The customer paid for the order after it failed.</td></tr>
</tbody></table>
<aside data-callout="tip"><p>Work from the top of the list. A customer who failed in the last hour is far more likely to pay than one who failed last week.</p></aside>
`,
        },
        {
          slug: 'why-payments-fail',
          title: 'Why payments fail, and what to do about each reason',
          excerpt: 'The common failure reasons OrderPulseX shows, explained, with the best next step for each.',
          featured: true,
          html: `
<p>Payment gateways report failures in codes that mean little to most sellers. OrderPulseX reads the gateway’s reason and shows it in plain words, with a suggested next step.</p>
<h2>Common reasons</h2>
<table><thead><tr><th>Reason</th><th>What happened</th><th>Best next step</th></tr></thead><tbody>
<tr><td><strong>Card declined by the bank</strong> (for example “Do not honour (05)”)</td><td>The customer’s bank refused the payment. The store and gateway are fine.</td><td>Send a recovery email and suggest another card or UPI.</td></tr>
<tr><td><strong>Insufficient funds</strong></td><td>There wasn’t enough balance or credit limit.</td><td>Send a recovery email. Customers often pay later the same day.</td></tr>
<tr><td><strong>Bank timeout</strong></td><td>The bank or payment network didn’t answer in time.</td><td>Send a recovery email and ask the customer to try again.</td></tr>
<tr><td><strong>Gateway error</strong></td><td>The payment gateway itself had a problem.</td><td>Check <a href="${P}/payment-gateway-health">gateway health</a>. If several orders fail the same way, contact your gateway.</td></tr>
<tr><td><strong>Signature mismatch on callback</strong></td><td>The gateway’s confirmation couldn’t be verified, often because of wrong API keys or a webhook secret.</td><td>Check your gateway settings and the <a href="${P}/error-log">error log</a>. The customer may have been charged, so check the gateway dashboard before emailing.</td></tr>
</tbody></table>
<h2>Customer problem or store problem?</h2>
<p>Most failures are on the customer’s side (declines, low balance, timeouts), and a recovery email is the right response. When many orders fail with a <em>gateway</em> or <em>signature</em> reason, the problem is probably on your side. Fix it first, then email the affected customers.</p>
<aside data-callout="warning"><p>If a reason suggests the customer may have been charged, confirm in your gateway dashboard before you ask them to pay again.</p></aside>
`,
        },
        {
          slug: 'revenue-at-risk',
          title: 'Revenue at risk: recoverable, likely lost and paid later',
          excerpt: 'How OrderPulseX splits failed revenue so you know how much money is still waiting.',
          html: `
<p>OrderPulseX doesn’t just count failed orders. It shows what they are worth and how much of that you can still realistically win back.</p>
<h2>The three numbers</h2>
<ul>
<li><strong>Recoverable</strong>: failed orders you can still realistically win back.</li>
<li><strong>Likely lost</strong>: failures where the chance of recovery is now low.</li>
<li><strong>Paid later</strong>: customers who completed a payment after the failure, with or without a recovery email.</li>
</ul>
<p>These are real numbers from your own orders. Nothing is estimated or inflated.</p>
<h2>Using it day to day</h2>
<p>Start your day with the recoverable total. If it is high, send recovery emails to the most recent failures first, or turn on <a href="${P}/automatic-recovery-emails">automatic sending</a> so it happens without you.</p>
`,
        },
      ],
    },
    {
      slug: 'recovery',
      name: 'Recovering orders',
      description: 'Recovery emails, payment links, saved carts and helping customers on the phone.',
      icon: 'mail',
      articles: [
        {
          slug: 'send-a-recovery-email',
          title: 'Send a recovery email',
          excerpt: 'Email the customer a secure link to pay for the same order, in one click.',
          featured: true,
          html: `
<p>A recovery email gives the customer a secure link to pay for the order that failed. It opens the same order with the same items and total, so they only need to pay.</p>
<h2>Send one</h2>
<ol>
<li>Go to <strong>OrderPulseX › Failed orders</strong>.</li>
<li>Find the order and click <strong>Send recovery email</strong>.</li>
<li>The status changes to <strong>Email sent</strong>, with the time it was sent.</li>
</ol>
<p>Each order can get one recovery email in the free plugin. When the customer pays, the order is marked <strong>Recovered</strong> and the amount is added to your recovered total.</p>
<h2>What the customer receives</h2>
<p>A short, friendly email from your store, for example:</p>
<blockquote><p><strong>Your order #1042 is still waiting</strong><br>Your payment for ₹4,299 didn’t go through. Your items are saved.<br>[Complete my order]</p></blockquote>
<p>The button opens the order’s payment page, where they can pay with any method your store accepts.</p>
<aside data-callout="note"><p>Emails are sent from your own store. If customers aren’t receiving them, see <a href="${P}/emails-not-arriving">Recovery emails not arriving</a>.</p></aside>
`,
        },
        {
          slug: 'automatic-recovery-emails',
          title: 'Send recovery emails automatically',
          excerpt: 'Let OrderPulseX email customers one hour after a payment fails.',
          html: `
<p>By default, OrderPulseX never emails a customer without you choosing to. If you’d rather not do it by hand, turn on automatic sending.</p>
<h2>How it works</h2>
<p>With automatic sending on, each customer whose payment fails gets one recovery email <strong>1 hour after the failure</strong>, unless they have already paid. The hour gives customers who retry straight away time to do so without getting an email.</p>
<h2>Turn it on</h2>
<ol>
<li>Make sure <a href="${P}/set-up-email-sending">email sending is set up</a> and the test email arrives.</li>
<li>Open the OrderPulseX recovery email settings and switch on automatic sending.</li>
<li>Save your changes.</li>
</ol>
<aside data-callout="note"><p>Automatic sending relies on WordPress scheduled tasks. If they aren’t running, emails go out late or not at all. The <a href="${P}/store-health-check">store health check</a> will warn you.</p></aside>
<aside data-callout="tip"><p>OrderPulseX Pro lets you choose when the email goes and add a follow-up. See <a href="${P}/free-and-pro">Free and Pro compared</a>.</p></aside>
`,
        },
        {
          slug: 'payment-link',
          title: 'How the payment link works',
          excerpt: 'Why the recovery link pays the same order and never creates a duplicate.',
          html: `
<p>The link in a recovery email opens the <strong>same order</strong> that failed, not a new cart. The items, quantities, shipping and total are exactly what the customer chose.</p>
<h2>Why this matters</h2>
<ul>
<li><strong>No duplicates.</strong> The customer pays the existing order, so you never end up with one failed and one paid order for the same purchase.</li>
<li><strong>One step.</strong> The customer doesn’t shop again. They pay and they’re done.</li>
<li><strong>Clean reporting.</strong> The order moves from Failed to paid, and OrderPulseX counts it as recovered.</li>
</ul>
<h2>Security</h2>
<p>The link is unique to that order and customer. It only lets them pay for that order. It doesn’t log them in or show other orders.</p>
`,
        },
        {
          slug: 'saved-cart',
          title: 'Saved cart for returning customers',
          excerpt: 'If a customer comes back within 7 days, their items are already waiting in the cart.',
          html: `
<p>Customers spend time choosing products. If their payment fails, few will start again from scratch. OrderPulseX keeps their items for them.</p>
<h2>How it works</h2>
<p>When a customer whose payment failed returns to your shop <strong>within 7 days</strong>, the same items are already in their cart, ready to pay. They don’t need the recovery email to benefit: it also works if they simply come back to your site.</p>
<h2>Good to know</h2>
<ul>
<li>It works alongside recovery emails. A customer can use either way to pay.</li>
<li>No scripts are added to your shop pages to make this work.</li>
</ul>
`,
        },
        {
          slug: 'customer-lookup',
          title: 'Help a customer on the phone with customer lookup',
          excerpt: 'Find a customer’s failed orders by customer ID and create a new order in one click.',
          html: `
<p>When a customer calls about a payment that failed, your support team can help while they are still on the phone.</p>
<h2>Find their failed orders</h2>
<ol>
<li>Go to <strong>OrderPulseX › Customer lookup</strong>.</li>
<li>Enter the <strong>customer ID</strong>.</li>
<li>You’ll see each failed order with its amount, gateway and reason, for example “Razorpay · insufficient funds”.</li>
</ol>
<h2>Create a new order</h2>
<p>Click <strong>Create order</strong> next to the failed order. A new WooCommerce order opens for the same customer with the same items, ready for you to take payment or send them a payment link.</p>
<aside data-callout="note"><p>Store managers can use customer lookup. Customer contact details are shown to administrators only. See <a href="${P}/team-roles">Team roles and permissions</a>.</p></aside>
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
          excerpt: 'Choose WordPress mail or your own SMTP, then send a test.',
          featured: true,
          html: `
<p>Recovery emails, sales alarms and recovered-order notices are all sent from your own store. Setting up email properly is the single most important step after installing.</p>
<h2>Choose how to send</h2>
<ul>
<li><strong>WordPress mail</strong> uses your server’s mail function. It needs no setup but is often filtered as spam or blocked by hosts.</li>
<li><strong>Your own SMTP</strong> sends through a mail service such as your domain’s email, Google Workspace, Zoho, Amazon SES, Brevo or Mailgun. This is strongly recommended.</li>
</ul>
<h2>Set up SMTP</h2>
<ol>
<li>Open the OrderPulseX email settings. A guided set-up walks you through it.</li>
<li>Enter your SMTP host, port, encryption (TLS or SSL), username and password from your mail provider.</li>
<li>Set the <strong>From</strong> name and address. Use an address on your store’s domain, such as <code>orders@yourstore.com</code>.</li>
<li>Click <strong>Send test email</strong> and check that it arrives.</li>
</ol>
<aside data-callout="note"><p>Your SMTP password and other keys are stored encrypted on your own server.</p></aside>
<h2>Improve delivery</h2>
<p>Ask your domain or mail provider to help you add <strong>SPF</strong>, <strong>DKIM</strong> and <strong>DMARC</strong> records for your domain. They prove your emails really come from you and keep them out of spam.</p>
`,
        },
        {
          slug: 'emails-not-arriving',
          title: 'Recovery emails not arriving',
          excerpt: 'A checklist for when customers or you aren’t getting OrderPulseX emails.',
          html: `
<p>If recovery emails, alarms or notices aren’t arriving, work through these checks in order.</p>
<h2>1. Send a test</h2>
<p>Use <strong>Send test email</strong> in the OrderPulseX email settings. If the test doesn’t arrive, the problem is your email setup, not the recovery email.</p>
<h2>2. Check spam and promotions</h2>
<p>Look in the spam, junk and promotions folders of the receiving inbox. If emails land there, set up SMTP and SPF/DKIM records. See <a href="${P}/set-up-email-sending">Set up email sending</a>.</p>
<h2>3. Run the store health check</h2>
<p>The <a href="${P}/store-health-check">store health check</a> tests email sending and scheduled tasks, with a fix link for each problem.</p>
<h2>4. Check scheduled tasks</h2>
<p>Automatic recovery emails and the sales alarm run as WordPress scheduled tasks. On low-traffic stores these may not run on time. Ask your host to set up a real server cron job that calls <code>wp-cron.php</code> every few minutes.</p>
<h2>5. Check the customer’s address</h2>
<p>Open the WooCommerce order and confirm the billing email is correct. Typos like <code>gmial.com</code> are common.</p>
<aside data-callout="tip"><p>Still stuck? Email <a href="mailto:support@orderpulsex.com">support@orderpulsex.com</a> with the result of the health check.</p></aside>
`,
        },
      ],
    },
    {
      slug: 'store-monitoring',
      name: 'Store monitoring',
      description: 'Sales alarm, payment gateway health and the error log.',
      icon: 'activity',
      articles: [
        {
          slug: 'sales-alarm',
          title: 'Set up the sales alarm',
          excerpt: 'Get an email when a busy store suddenly stops taking orders during trading hours.',
          featured: true,
          html: `
<p>A broken gateway or plugin can stop every sale without any error you would notice. The sales alarm emails you when orders stop, before a quiet hour turns into a lost day.</p>
<h2>How it works</h2>
<p>You set your normal trading hours and how long without an order is unusual for your store. If no orders come in for that long during trading hours, OrderPulseX emails you, for example: “No orders for 3 hours during business hours.”</p>
<h2>Set it up</h2>
<ol>
<li>Go to <strong>OrderPulseX › Sales alarm</strong>.</li>
<li>Set your <strong>trading hours</strong>, the hours when you normally expect orders.</li>
<li>Choose <strong>how many hours without an order</strong> should raise the alarm.</li>
<li>Save, then use the test button to confirm the alarm email reaches you.</li>
</ol>
<aside data-callout="tip"><p>Pick a gap that’s rare for your store. If you usually get an order every 20 minutes, 2 hours is a strong signal. If you get a few orders a day, a longer gap avoids false alarms.</p></aside>
<h2>When the alarm fires</h2>
<ol>
<li>Place a test order on your store to see if checkout works.</li>
<li>Check <a href="${P}/payment-gateway-health">payment gateway health</a> and the <a href="${P}/error-log">error log</a>.</li>
<li>If you recently updated a plugin or theme, that is the first suspect.</li>
</ol>
`,
        },
        {
          slug: 'payment-gateway-health',
          title: 'Payment gateway health',
          excerpt: 'Spot a failing gateway before customers complain.',
          html: `
<p>OrderPulseX compares each payment method’s success rate today with its normal rate for your store. If failures suddenly jump, you see a warning, not a week of lost orders.</p>
<h2>Reading the warning</h2>
<p>Each gateway, for example Razorpay, Stripe or PayPal, shows whether it is performing normally. A warning means its failure rate is well above its usual level.</p>
<h2>What to do</h2>
<ol>
<li>Open the <a href="${P}/failed-orders-list">failed orders list</a> and filter to today. Look at the reasons for that gateway.</li>
<li>If the reasons are <em>gateway error</em> or <em>signature mismatch</em>, check your gateway settings and API keys, and the gateway’s status page.</li>
<li>Check the <a href="${P}/error-log">error log</a> for errors from the gateway plugin.</li>
<li>Once it is fixed, send recovery emails to the customers affected.</li>
</ol>
`,
        },
        {
          slug: 'error-log',
          title: 'Find what broke checkout with the error log',
          excerpt: 'PHP and checkout errors, saved with the plugin, theme or file that caused them.',
          html: `
<p>When something breaks checkout, you usually have to dig through server logs to find out why. OrderPulseX saves checkout and PHP errors with the plugin, theme or file that caused them, so you know whom to call.</p>
<h2>Open the error log</h2>
<p>Go to <strong>OrderPulseX › Error log</strong>. Each entry shows the type, the message and the cause, for example:</p>
<table><thead><tr><th>Type</th><th>Message</th><th>Caused by</th></tr></thead><tbody>
<tr><td>Fatal error</td><td>Call to undefined function wc_get_fee()</td><td>payment-fees-pro</td></tr>
<tr><td>Warning</td><td>Undefined index: billing_phone</td><td>theme: shopline</td></tr>
<tr><td>Checkout error</td><td>Signature mismatch on callback</td><td>razorpay-gateway</td></tr>
</tbody></table>
<h2>What the types mean</h2>
<ul>
<li><strong>Fatal error</strong>: code stopped running. If it happens during checkout, customers can’t pay. Fix it first.</li>
<li><strong>Warning</strong>: something unexpected that may not stop checkout, but often points to a bug.</li>
<li><strong>Checkout error</strong>: an error during payment or order processing.</li>
</ul>
<h2>Next step</h2>
<p>Send the entry to the developer of the plugin or theme named in <strong>Caused by</strong>, or temporarily deactivate it if checkout is down.</p>
<aside data-callout="note"><p>Optional error reports to the OrderPulseX team are off by default and only sent when you click to send one.</p></aside>
`,
        },
      ],
    },
    {
      slug: 'reports',
      name: 'Reports',
      description: 'See what recovery earns you.',
      icon: 'chart',
      articles: [
        {
          slug: 'reports',
          title: 'Reports: sales, failed and recovered',
          excerpt: 'See sales, failed payments and recovered sales for any period.',
          html: `
<p>Reports show the money coming back, so you can see that the plugin pays for itself.</p>
<h2>What’s in the report</h2>
<ul>
<li><strong>Sales</strong>: paid orders in the period</li>
<li><strong>Failed payments</strong>: count and value</li>
<li><strong>Recovered sales</strong>: failed orders later paid, and their value</li>
</ul>
<h2>Choose a period</h2>
<p>Pick <strong>Today</strong>, <strong>Last 7 days</strong> or a <strong>custom date range</strong>. Pro adds month, quarter and year views.</p>
`,
        },
        {
          slug: 'recovered-order-notices',
          title: 'Recovered-order notices and the message log',
          excerpt: 'Be told each time a failed order is paid, and see every message sent.',
          html: `
<p>Each time a failed order is paid, OrderPulseX tells you, for example “Order recovered: #5821 · ₹1,899”.</p>
<h2>Where notices appear</h2>
<p>Notices are emailed to you once your store email is set up in the plugin. Until then they appear inside WordPress admin.</p>
<h2>The message log</h2>
<p>Every message OrderPulseX sends (recovery emails, alarms and notices) is listed with its result, so you can check what went out and whether it was delivered.</p>
`,
        },
      ],
    },
    {
      slug: 'team-privacy',
      name: 'Team, privacy and performance',
      description: 'Who can see what, where your data lives, and the effect on your store.',
      icon: 'shield',
      articles: [
        {
          slug: 'team-roles',
          title: 'Team roles and permissions',
          excerpt: 'What store managers and administrators can each do in OrderPulseX.',
          html: `
<p>OrderPulseX follows WooCommerce’s roles, so your team can help with recovery without access to sensitive settings.</p>
<table><thead><tr><th>Task</th><th>Shop manager</th><th>Administrator</th></tr></thead><tbody>
<tr><td>View failed orders, errors and reports</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Send recovery emails and create orders</td><td>Yes</td><td>Yes</td></tr>
<tr><td>See customer contact details</td><td>No</td><td>Yes</td></tr>
<tr><td>Change settings and email set-up</td><td>No</td><td>Yes</td></tr>
</tbody></table>
`,
        },
        {
          slug: 'privacy-and-data',
          title: 'Privacy: your customers’ data stays on your store',
          excerpt: 'OrderPulseX runs entirely inside WordPress and sends nothing elsewhere.',
          html: `
<p>The free plugin runs entirely inside your WordPress. It doesn’t send your orders, customers or payments anywhere.</p>
<ul>
<li>No account, no sign-up and no tracking.</li>
<li>Settings and keys are stored encrypted on your own server.</li>
<li>Optional error reports to us are off by default and only sent when you click to send one.</li>
</ul>
<p>Recovery emails go from your store directly to your customer through the email service you set up.</p>
`,
        },
        {
          slug: 'performance',
          title: 'Will OrderPulseX slow down my store?',
          excerpt: 'No. Nothing is loaded on your shop pages.',
          html: `
<p>No. OrderPulseX adds no scripts or styles to your shop pages and makes no outside calls. It works in your WordPress dashboard and in the background, so customers won’t notice it’s there.</p>
<p>Background work, such as automatic emails and the sales alarm, runs as WordPress scheduled tasks and is kept light.</p>
`,
        },
      ],
    },
    {
      slug: 'troubleshooting',
      name: 'Troubleshooting and FAQ',
      description: 'Health check, supported gateways and common questions.',
      icon: 'wrench',
      articles: [
        {
          slug: 'store-health-check',
          title: 'Run the store health check',
          excerpt: 'One check covers WooCommerce, background jobs, payment methods and email sending.',
          featured: true,
          html: `
<p>The store health check finds set-up problems in minutes. It checks everything OrderPulseX depends on and gives you a fix link for each problem.</p>
<h2>What it checks</h2>
<ul>
<li><strong>WooCommerce</strong>: installed, active and on a supported version</li>
<li><strong>Email sending (SMTP)</strong>: configured and able to send</li>
<li><strong>Scheduled tasks</strong>: WordPress background jobs are running</li>
<li><strong>Payment methods</strong>: your gateways are detected</li>
</ul>
<h2>When something fails</h2>
<p>Each failed check has a <strong>fix</strong> link that takes you to the right setting or article. Fix them from the top. Email and scheduled tasks matter most, because recovery emails and alarms depend on them.</p>
`,
        },
        {
          slug: 'supported-gateways',
          title: 'Which payment gateways are supported?',
          excerpt: 'Any gateway that uses WooCommerce’s normal order statuses.',
          html: `
<p>OrderPulseX works with any payment gateway that uses WooCommerce’s normal order statuses. That includes:</p>
<ul>
<li>Razorpay, Paytm, PhonePe, Cashfree and PayU</li>
<li>Stripe, WooPayments and Square</li>
<li>PayPal</li>
<li>Mollie and Authorize.net</li>
<li>Cash on delivery and other offline methods</li>
</ul>
<p>How detailed the failure reason is depends on what each gateway reports. If a gateway gives no reason, OrderPulseX still lists the failed order.</p>
`,
        },
        {
          slug: 'faq',
          title: 'Frequently asked questions',
          excerpt: 'Quick answers to what store owners ask most.',
          html: `
<h2>Is the free plugin really free?</h2>
<p>Yes. Everything in the free plugin is free, with no time limit and no cap on failed orders or recovery emails.</p>
<h2>Does it email my customers without asking me?</h2>
<p>Only if you switch on <a href="${P}/automatic-recovery-emails">automatic sending</a>. By default you choose which customer gets a recovery email.</p>
<h2>Do I need Pro to recover failed orders?</h2>
<p>No. The free plugin lists failed orders and sends recovery emails with no limit.</p>
<h2>Will it see failed orders from before I installed it?</h2>
<p>Yes. Your failed orders from the last 30 days appear straight away.</p>
<h2>Can I pay for Pro in rupees?</h2>
<p>Yes. When Pro launches, stores in India can pay in rupees by UPI or card.</p>
<h2>How do I contact support?</h2>
<p>Email <a href="mailto:support@orderpulsex.com">support@orderpulsex.com</a>. Include your WordPress, WooCommerce and OrderPulseX versions and the result of the <a href="${P}/store-health-check">store health check</a>.</p>
`,
        },
      ],
    },
  ],
}
