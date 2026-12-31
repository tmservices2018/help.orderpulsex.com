import { proSetupSeo } from './pro-setup'
import { proFeatureSeo } from './pro-features'

/**
 * SEO title (under 60 characters), meta description (about 150 to 160) and focus keywords for every built-in page.
 * Keys: 'product', 'product/category/slug' or 'product/article-slug'. Titles are used as written, without a suffix.
 */

export const SEO: Record<string, [title: string, description: string, keywords: string]> = {
  /* ---------------- OrderPulseX ---------------- */
  orderpulsex: [
    'OrderPulseX Help: WooCommerce Failed Payment Recovery',
    'Guides for OrderPulseX, the free WooCommerce plugin that catches failed payments, shows the exact reason and wins the sale back with a recovery email.',
    'OrderPulseX help, WooCommerce failed payment recovery, WooCommerce failed orders plugin, payment recovery email',
  ],
  'orderpulsex/category/getting-started': [
    'Get Started with OrderPulseX for WooCommerce',
    'Install OrderPulseX, check the requirements and set up email, the sales alarm and the error log. Your WooCommerce failed payments appear in minutes.',
    'install OrderPulseX, OrderPulseX setup, WooCommerce failed payment plugin setup',
  ],
  'orderpulsex/category/failed-payments': [
    'WooCommerce Failed Payments: Reasons and Alerts',
    'See every failed or unfinished WooCommerce payment, the plain reason and the gateway’s exact message, the money at risk and owner alerts with OrderPulseX.',
    'WooCommerce failed payments, why WooCommerce payment failed, failed order alerts, pending payment orders',
  ],
  'orderpulsex/category/recovery': [
    'Recover Failed WooCommerce Orders | OrderPulseX',
    'Win back failed WooCommerce orders with a recovery email, a payment link that always works and a saved cart for returning customers. Free with OrderPulseX.',
    'recover failed WooCommerce orders, WooCommerce recovery email, WooCommerce saved cart, payment link',
  ],
  'orderpulsex/category/email-setup': [
    'OrderPulseX Email Setup: SMTP and Deliverability',
    'Send OrderPulseX recovery emails and alerts through WordPress mail or your own SMTP server, send a test email and fix emails that don’t arrive.',
    'OrderPulseX SMTP, WooCommerce recovery email not sending, WordPress SMTP setup',
  ],
  'orderpulsex/category/store-monitoring': [
    'WooCommerce Store Monitoring with OrderPulseX',
    'Sales alarm, error log, payment gateway health, the order page box and Cash on delivery results: catch a broken WooCommerce checkout before it costs a day.',
    'WooCommerce monitoring, WooCommerce sales alarm, WooCommerce error log, payment gateway health',
  ],
  'orderpulsex/category/reports': [
    'OrderPulseX Reports: Sales, Failed and Recovered',
    'Track WooCommerce sales, failed payments, recovered sales and recovery rate for today, 7 days or any date range, compared with the period before.',
    'WooCommerce recovery reports, failed payment report, recovery rate',
  ],
  'orderpulsex/category/team-privacy': [
    'OrderPulseX Access, Privacy and Performance',
    'Who can change OrderPulseX settings, what data stays on your WooCommerce store, the optional error reports, and why the plugin won’t slow your shop.',
    'OrderPulseX privacy, OrderPulseX permissions, WooCommerce plugin performance, GDPR',
  ],
  'orderpulsex/category/troubleshooting': [
    'OrderPulseX Troubleshooting and FAQ',
    'Fix common OrderPulseX problems: pending payment orders, customers who can’t pay, late background jobs and emails. Plus the health check and FAQs.',
    'OrderPulseX troubleshooting, OrderPulseX FAQ, WooCommerce pending payment, wp-cron',
  ],

  'orderpulsex/what-is-orderpulsex': [
    'What Is OrderPulseX? Free WooCommerce Payment Recovery',
    'OrderPulseX is a free WooCommerce plugin that catches failed payments, shows the exact reason and helps you win the sale back with one recovery email.',
    'what is OrderPulseX, WooCommerce failed payment plugin, free WooCommerce payment recovery',
  ],
  'orderpulsex/system-requirements': [
    'OrderPulseX Requirements: WordPress, PHP and WooCommerce',
    'OrderPulseX needs WordPress 6.2 or newer, PHP 7.4 or newer and an active WooCommerce, with HPOS supported. See what else helps it run well.',
    'OrderPulseX requirements, WooCommerce plugin PHP version, HPOS compatible',
  ],
  'orderpulsex/install-and-activate': [
    'Install and Set Up OrderPulseX in 6 Steps',
    'Install OrderPulseX from Plugins → Add New, then set up email, the sales alarm and the error log. No account or sign-up needed for the free plugin.',
    'install OrderPulseX, OrderPulseX setup guide, WooCommerce plugin install',
  ],
  'orderpulsex/summary-dashboard': [
    'OrderPulseX Dashboard Explained, Section by Section',
    'A section-by-section tour of the OrderPulseX Dashboard with screenshots: what needs attention, safeguards, revenue at risk, gateway health and trends.',
    'OrderPulseX dashboard, WooCommerce money at risk, payment gateway health',
  ],
  'orderpulsex/free-and-pro': [
    'Is OrderPulseX Free? Free Version and Pro Explained',
    'Every feature in the free OrderPulseX plugin works in full with no cap, trial or sign-up. Pro is a separate plugin with WhatsApp, SMS and follow-ups.',
    'OrderPulseX free, OrderPulseX Pro, free WooCommerce recovery plugin',
  ],
  'orderpulsex/failed-orders-list': [
    'WooCommerce Failed Orders List | OrderPulseX',
    'See every WooCommerce order that failed to pay, with the order number, reason, amount, time, payment gateway and customer ID, plus one recovery step.',
    'WooCommerce failed orders, failed orders list, WooCommerce failed payment report',
  ],
  'orderpulsex/not-completed-payments': [
    'WooCommerce Pending Payment Orders: Not Completed',
    'Orders left at Pending payment when a customer closes the payment window are listed under Failed orders → Not completed after 30 minutes, with alerts.',
    'WooCommerce pending payment, unpaid orders, abandoned payment, not completed payments',
  ],
  'orderpulsex/why-payments-fail': [
    'Why WooCommerce Payments Fail: Reason and Gateway Message',
    'Each failed WooCommerce order shows a plain-language reason next to the payment gateway’s exact message, so you can tell a customer problem from a store one.',
    'why WooCommerce payment failed, payment failure reason, gateway error message, card declined',
  ],
  'orderpulsex/revenue-at-risk': [
    'Revenue at Risk This Month | OrderPulseX Dashboard',
    'The OrderPulseX Dashboard shows the value of this month’s WooCommerce orders that failed or weren’t completed, from your own orders, nothing estimated.',
    'WooCommerce revenue at risk, failed payment value, lost sales WooCommerce',
  ],
  'orderpulsex/payment-failed-alerts': [
    'WooCommerce Payment Failed Alerts for Store Owners',
    'Get an email (at most one every 10 minutes) and an admin pop-up when a WooCommerce payment fails, with the order, amount, reason and what to do next.',
    'WooCommerce payment failed notification, failed order email alert, store owner alerts',
  ],
  'orderpulsex/send-a-recovery-email': [
    'Send a WooCommerce Failed Payment Recovery Email',
    'Send one recovery email per failed WooCommerce order, signed with your store name, with a “Complete my order” button that finishes the same order.',
    'WooCommerce failed payment recovery email, recover failed order, complete my order email',
  ],
  'orderpulsex/payment-link': [
    'How the OrderPulseX Recovery Link Works',
    'The recovery link opens the order’s payment page, or refills the cart and goes to checkout if it can’t be paid. The failed order then counts as recovered.',
    'WooCommerce payment link, order pay link, recovery link, fresh checkout',
  ],
  'orderpulsex/saved-cart': [
    'Saved Cart for Returning WooCommerce Customers',
    'When a customer whose payment failed returns within 7 days, the same products are already in their WooCommerce cart. Once per order, never after payment.',
    'WooCommerce restore cart, saved cart failed payment, orpx_restore cookie',
  ],
  'orderpulsex/customer-lookup': [
    'Look Up a Customer’s Failed WooCommerce Orders',
    'Find one customer’s failed WooCommerce orders by customer ID in OrderPulseX, then create an order for them. Contact details are for administrators only.',
    'WooCommerce customer failed orders, customer lookup, create order for customer',
  ],
  'orderpulsex/set-up-email-sending': [
    'Set Up OrderPulseX Email: WordPress Mail or SMTP',
    'Choose WordPress mail or your own SMTP server under OrderPulseX → Settings → Email and send a test email, so recovery emails and alerts reach the inbox.',
    'OrderPulseX SMTP setup, WooCommerce email SMTP, send test email WordPress',
  ],
  'orderpulsex/emails-not-arriving': [
    'Recovery Emails or Alerts Not Arriving? Fix It',
    'Recovery emails or alerts not arriving? Set up SMTP, send a test, use a From address on your own domain and check Errors for the mail server’s message.',
    'WooCommerce emails not sending, recovery email not received, SMTP error WordPress',
  ],
  'orderpulsex/sales-alarm': [
    'WooCommerce Sales Alarm: Alert When Orders Stop',
    'Set trading hours and how many hours without a completed order count as a sales stop. OrderPulseX emails you once, so a broken checkout is caught fast.',
    'WooCommerce no orders alert, sales stopped alert, checkout broken alert',
  ],
  'orderpulsex/error-log': [
    'WooCommerce Error Log: Find What Broke Checkout',
    'Save every PHP, fatal, checkout and email error on your WooCommerce site, see which plugin or theme caused it, the page and the cart lines for checkout errors.',
    'WooCommerce error log, checkout error, PHP fatal error WordPress, which plugin caused error',
  ],
  'orderpulsex/payment-gateway-health': [
    'WooCommerce Payment Gateway Health | OrderPulseX',
    'See how each WooCommerce payment method is doing on the OrderPulseX Dashboard, spot a failing gateway fast and know the steps to fix it.',
    'WooCommerce payment gateway health, gateway failures, payment method errors',
  ],
  'orderpulsex/order-page-box': [
    'The OrderPulseX Box on the WooCommerce Order Page',
    'Beside each WooCommerce order, the OrderPulseX box shows the payment status, reason, reminders sent and the link to the order that replaced a failed one.',
    'WooCommerce order page, order meta box, failed order details',
  ],
  'orderpulsex/cash-on-delivery-report': [
    'WooCommerce Cash on Delivery Report: Delivered or Lost',
    'See your WooCommerce Cash on delivery orders of the last 30 days: how many were delivered, still open or lost (cancelled, refunded or failed) and their value.',
    'WooCommerce COD report, cash on delivery orders, COD lost orders',
  ],
  'orderpulsex/reports': [
    'WooCommerce Recovery Reports: Sales, Failed, Recovered',
    'OrderPulseX Reports show sales, failed payments, recovered sales and recovery rate for today, 7 days or a custom range, compared with the period before.',
    'WooCommerce recovery report, failed payments report, recovery rate',
  ],
  'orderpulsex/recovered-order-notices': [
    'Recovered Orders: Sales You Won Back | OrderPulseX',
    'See failed WooCommerce orders that were paid later under Recovered: how much you won back, from which gateway, and how soon after the recovery email.',
    'recovered order notification, WooCommerce recovered sales, recovered orders',
  ],
  'orderpulsex/team-roles': [
    'OrderPulseX Permissions: Administrators vs Store Managers',
    'Administrators change OrderPulseX settings, the connection and email. Store managers use failed orders, errors, reports and recovery, without contact details.',
    'OrderPulseX permissions, WooCommerce shop manager access, user roles',
  ],
  'orderpulsex/privacy-and-data': [
    'OrderPulseX Privacy: Customer Data Stays on Your Store',
    'Failed orders, errors and reports stay in your WordPress database. OrderPulseX never sends customer data. See the optional calls, the cookie and promo cards.',
    'OrderPulseX privacy, WooCommerce GDPR plugin, customer data, cookies',
  ],
  'orderpulsex/error-reports': [
    'OrderPulseX Error Reports: What Is and Isn’t Sent',
    'Optional and off by default: what OrderPulseX error reports send, what is never sent, and when. Nothing leaves your site unless you click.',
    'OrderPulseX error reports, plugin telemetry, external services, privacy',
  ],
  'orderpulsex/performance': [
    'Will OrderPulseX Slow Down My WooCommerce Store?',
    'No. OrderPulseX loads no CSS or JavaScript on your shop pages and makes no outside calls while a page loads. Its work runs in admin and background jobs.',
    'WooCommerce plugin speed, does OrderPulseX slow site, page speed',
  ],
  'orderpulsex/store-health-check': [
    'WooCommerce Store Health Check | OrderPulseX',
    'Check WordPress, WooCommerce (including HPOS), PHP, background jobs and your payment methods from the OrderPulseX Dashboard and Help & support.',
    'WooCommerce health check, HPOS check, WordPress background jobs status',
  ],
  'orderpulsex/pending-payment-not-failed': [
    'Razorpay Payment Failed but Order Shows Pending Payment',
    'Some gateways, like Razorpay, leave an order at Pending payment when the payment window is closed. OrderPulseX lists it under Not completed after 30 minutes.',
    'Razorpay pending payment, WooCommerce order pending not failed, payment window closed',
  ],
  'orderpulsex/customer-cannot-pay': [
    'Customer Can’t Pay from the Recovery Email? Fix It',
    'If the gateway’s button does nothing, turn off express checkouts like Razorpay Magic Checkout and exclude /checkout/ from caching. Help & support checks this.',
    'customer cannot pay WooCommerce, Razorpay Magic Checkout, exclude checkout from cache',
  ],
  'orderpulsex/background-jobs-run-late': [
    'WordPress Background Jobs or Alarms Run Late? Fix wp-cron',
    'OrderPulseX alarms run as WordPress background jobs that start when someone visits. On quiet sites, ask your host to call wp-cron.php every few minutes.',
    'wp-cron late, WordPress cron not running, background jobs WooCommerce',
  ],
  'orderpulsex/supported-gateways': [
    'Which Payment Gateways Does OrderPulseX Support?',
    'OrderPulseX works with WooCommerce gateways that use the normal order flow, including Razorpay. Failed and pending payments are caught; COD is reported apart.',
    'OrderPulseX payment gateways, Razorpay WooCommerce, Stripe WooCommerce failed payments',
  ],
  'orderpulsex/get-help': [
    'Get Help with OrderPulseX: Support Forum and Contact',
    'Ask on the WordPress.org support forum and add the system info from OrderPulseX → Help & support so we can answer faster. Never post passwords or keys.',
    'OrderPulseX support, OrderPulseX contact, WordPress.org support forum',
  ],
  'orderpulsex/faq': [
    'OrderPulseX FAQ: Speed, Data, Limits and Payments',
    'Answers to common OrderPulseX questions: speed, customer data, permissions, usage limits, pending payments, emails, the recovery link and who makes it.',
    'OrderPulseX FAQ, OrderPulseX questions, WooCommerce failed payment FAQ',
  ],

  /* ---------------- NexoraX ---------------- */
  nexorax: [
    'NexoraX Help: AI Chat Assistant for WordPress',
    'Guides for NexoraX, the WordPress AI chat assistant with human handoff, offline messages and your own content as its knowledge base.',
    'NexoraX help, WordPress AI chatbot, AI chat assistant WordPress, live chat human handoff',
  ],
  'nexorax/category/getting-started': [
    'Get Started with NexoraX AI Chat for WordPress',
    'Install NexoraX, connect your AI provider in WordPress Settings > Connectors, run the connection test and add knowledge. Requirements and Dashboard tour.',
    'install NexoraX, NexoraX setup, WordPress AI chatbot setup',
  ],
  'nexorax/category/chat-widget': [
    'NexoraX Chat Widget: Design, Placement and Chats',
    'Set the agent name, store name, avatar and colours, place a floating or inline chat with [nexorax_chat], and learn how each chat session works.',
    'NexoraX chat widget, WordPress chat widget, nexorax_chat shortcode',
  ],
  'nexorax/category/knowledge': [
    'Teach NexoraX: Knowledge Base and Exact Answers',
    'Control what the NexoraX assistant knows: your site content, Knowledge Base entries, documents, exact answers and assistant instructions.',
    'NexoraX knowledge base, AI chatbot training WordPress, chatbot answers',
  ],
  'nexorax/category/team-inbox': [
    'NexoraX Support Inbox, Handoff and Offline Messages',
    'Hand chats to your team in the NexoraX Support Inbox, manage availability, collect offline messages and gather ratings and transcripts.',
    'NexoraX Support Inbox, chatbot human handoff, offline messages WordPress',
  ],
  'nexorax/category/customers-orders': [
    'NexoraX Customer Verification and WooCommerce Orders',
    'Verify guests with an email one-time code and let customers pick a recent WooCommerce order in chat, with server-side ownership checks and HPOS support.',
    'NexoraX WooCommerce, chatbot order status, customer verification OTP',
  ],
  'nexorax/category/privacy-security': [
    'NexoraX Privacy and Security',
    'What NexoraX sends to your AI provider and ipbase.com, how chats are secured, and what happens to data when you deactivate or delete the plugin.',
    'NexoraX privacy, AI chatbot security, external services, data removal',
  ],
  'nexorax/category/troubleshooting': [
    'NexoraX Troubleshooting and FAQ',
    'Fix common NexoraX problems: chat not showing, debug log and self-test, late background jobs. Plus answers about accounts, API keys and data.',
    'NexoraX troubleshooting, NexoraX FAQ, chatbot not showing WordPress',
  ],

  'nexorax/what-is-nexorax': [
    'What Is NexoraX? AI Chat Assistant for WordPress',
    'NexoraX adds an AI chat assistant to WordPress that answers from your own content, hands chats to your team and takes offline messages. Bring your own AI.',
    'what is NexoraX, WordPress AI chatbot plugin, AI customer support WordPress',
  ],
  'nexorax/system-requirements': [
    'NexoraX Requirements: WordPress 7.0 and PHP 8.1',
    'NexoraX needs WordPress 7.0 or newer for Settings > Connectors, PHP 8.1 or newer and an AI provider API key. WooCommerce is optional, with HPOS support.',
    'NexoraX requirements, WordPress 7.0 Connectors, PHP 8.1 plugin',
  ],
  'nexorax/install-and-set-up': [
    'Install and Set Up NexoraX in 5 Steps',
    'Install NexoraX, connect your AI provider in Settings > Connectors, run the connection test, add knowledge and review the chat widget options.',
    'install NexoraX, NexoraX setup guide, WordPress AI chatbot install',
  ],
  'nexorax/connect-your-ai-provider': [
    'Connect Your AI Provider to NexoraX (WordPress Connectors)',
    'Connect your AI provider and API key in WordPress Settings > Connectors, then test it in NexoraX → Settings. NexoraX never stores your key.',
    'NexoraX API key, WordPress Connectors AI, connect OpenAI WordPress, connect Anthropic WordPress',
  ],
  'nexorax/dashboard': [
    'NexoraX Dashboard: Setup Checklist and Customer Questions',
    'A tour of the NexoraX Dashboard: quick actions, Needs attention, status cards, the setup checklist and the customer questions your visitors ask.',
    'NexoraX dashboard, chatbot setup checklist, customer questions',
  ],
  'nexorax/chat-widget-settings': [
    'NexoraX Chat Widget Settings: Name, Avatar and Colours',
    'Set the agent name, store name, gender, avatar or uploaded picture, chat button size, logo and brand colours under NexoraX → Settings → Chat widget.',
    'NexoraX chat widget settings, chatbot avatar, chat widget colours',
  ],
  'nexorax/add-chat-to-a-page': [
    'NexoraX Floating Chat or Inline [nexorax_chat] Shortcode',
    'Use the resizable floating chat widget on every page, or place an inline chat on any page with the [nexorax_chat] shortcode. Keyboard accessible.',
    'nexorax_chat shortcode, inline chat WordPress, floating chat widget',
  ],
  'nexorax/how-a-chat-works': [
    'How a NexoraX Chat Works: Sessions, Expiry and Handoff',
    'Every NexoraX chat starts fresh, expires after 90 seconds of inactivity by default, can be handed to a person and keeps passwords and card numbers from the AI.',
    'NexoraX chat session, chatbot inactivity timeout, talk to a person',
  ],
  'nexorax/what-the-assistant-answers-from': [
    'What the NexoraX AI Assistant Answers From',
    'NexoraX answers from your site content first, ranked by relevance with source links, then labelled general knowledge. Drafts and private pages are never used.',
    'NexoraX answers, AI chatbot site content, chatbot knowledge sources',
  ],
  'nexorax/knowledge-base': [
    'NexoraX Knowledge Base: Entries, Pages and Documents',
    'Add manual entries, select pages and attach .docx, .pdf, .txt or .md documents under NexoraX → Knowledge Base to teach the assistant about your business.',
    'NexoraX knowledge base, train AI chatbot documents, chatbot PDF',
  ],
  'nexorax/answers': [
    'Add Exact Answers to the NexoraX Assistant',
    'Give the NexoraX assistant one exact reply to a question. Keywords fill in from the question automatically, and each answer is approved straight away.',
    'NexoraX answers, chatbot canned responses, exact answer AI chatbot',
  ],
  'nexorax/assistant-instructions': [
    'NexoraX Assistant Instructions: Tone and Behaviour',
    'Tell the NexoraX assistant how to behave, its tone, focus and what to avoid, with the rich text editor under Settings → Assistant instructions.',
    'NexoraX assistant instructions, chatbot system prompt, AI chatbot tone',
  ],
  'nexorax/support-inbox': [
    'NexoraX Support Inbox: Accept Chats and Human Handoff',
    'When a visitor asks for a person, the first team member to accept takes the chat. Reply, return it to the AI or close it from the NexoraX Support Inbox.',
    'NexoraX Support Inbox, chatbot human handoff, live chat WordPress',
  ],
  'nexorax/team-availability': [
    'NexoraX Team Availability and Online/Offline Switch',
    'Team members are available while a NexoraX admin page is open and they’re switched on. Use the Online / Offline switch and per-day working hours.',
    'NexoraX availability, live chat online offline, team working hours',
  ],
  'nexorax/offline-messages': [
    'NexoraX Offline Messages When Your Team Is Away',
    'When your team is away, NexoraX tries to help first, then collects the visitor’s name, email, mobile and purpose as an offline message to follow up.',
    'NexoraX offline messages, chatbot leave a message, contact form chat',
  ],
  'nexorax/ratings-and-transcripts': [
    'NexoraX Chat Ratings and Emailed Transcripts',
    'Visitors rate a NexoraX chat from 1 to 5 stars and can email themselves a transcript. Transcripts need an active SMTP mail plugin and a test email.',
    'NexoraX chat rating, chat transcript email, customer satisfaction chat',
  ],
  'nexorax/customer-verification': [
    'NexoraX Customer Verification with Email One-Time Codes',
    'Guests verify with a hashed, single-use, rate-limited email one-time code before NexoraX shows any order details. Logged-in customers are recognised.',
    'NexoraX OTP verification, chatbot customer verification, email one-time code',
  ],
  'nexorax/woocommerce-help': [
    'WooCommerce Order Help in NexoraX Chat',
    'Let customers pick a recent WooCommerce order in the NexoraX chat, with server-side ownership checks, guest verification and HPOS support.',
    'NexoraX WooCommerce orders, chatbot order status WooCommerce, HPOS',
  ],
  'nexorax/external-services': [
    'External Services NexoraX Uses and What Is Sent',
    'NexoraX sends chat messages to your AI provider, optionally IP addresses to ipbase.com for country flags, and alerts through your site’s email service.',
    'NexoraX external services, AI chatbot data sharing, ipbase',
  ],
  'nexorax/visitor-country-flags': [
    'NexoraX Visitor Country Flags with ipbase.com',
    'Optional and off by default: show each visitor’s country and city in the NexoraX Support Inbox using ipbase.com. IP addresses are kept up to 10 minutes.',
    'NexoraX visitor location, ipbase country lookup, chat visitor country',
  ],
  'nexorax/security': [
    'How NexoraX Keeps Chats Secure',
    'Hashed visitor tokens, rate limits, prepared queries, encrypted keys and sensitive details kept from the AI: how NexoraX protects your site and visitors.',
    'NexoraX security, AI chatbot security WordPress, chat data protection',
  ],
  'nexorax/data-removal': [
    'NexoraX Data on Deactivation or Deletion',
    'Deactivating NexoraX never deletes data. Deleting the Free edition removes all NexoraX tables and settings. Here’s what to save before you delete it.',
    'NexoraX uninstall, delete plugin data, deactivate NexoraX',
  ],
  'nexorax/chat-not-showing': [
    'NexoraX Chat Not Showing to Customers? Fix It',
    'The NexoraX public chat appears only after the AI is set up. Until then only administrators see it. Connect your provider and run the connection test.',
    'NexoraX chat not showing, chatbot not visible WordPress, AI not set up',
  ],
  'nexorax/debug-and-self-test': [
    'NexoraX Debug Log and Self-Test',
    'Record errors with steps to fix, run a self-test that uses no AI tokens and copy a log for developers under NexoraX → Settings → Debug.',
    'NexoraX debug, chatbot error log, self-test',
  ],
  'nexorax/background-jobs': [
    'NexoraX Background Jobs and WordPress Cron',
    'NexoraX background jobs run on WordPress cron. On quiet sites or where cron is off, add a real cron job that loads wp-cron.php every minute.',
    'NexoraX cron, wp-cron every minute, WordPress background jobs',
  ],
  'nexorax/faq': [
    'NexoraX FAQ: Accounts, API Keys, Costs and Data',
    'Does NexoraX need an account? Where is my API key stored? Who pays for the AI? What happens to data on deletion? Quick answers to common questions.',
    'NexoraX FAQ, NexoraX API key storage, AI chatbot cost',
  ],

  /* ---------------- Coming soon ---------------- */
  'cod-shieldx': [
    'COD ShieldX Help: Coming Soon',
    'Help articles for COD ShieldX, a WooCommerce Cash on Delivery plugin by Kelvora Enterprises, will be published here when it launches.',
    'COD ShieldX, WooCommerce cash on delivery plugin',
  ],
  reachx: [
    'ReachX Help: Coming Soon',
    'Help articles for ReachX, a WordPress plugin by Kelvora Enterprises, will be published here when it launches. Contact support with any questions.',
    'ReachX, ReachX help',
  ],

  /* ---------------- OrderPulseX Pro ---------------- */
  'orderpulsex-pro': [
    'OrderPulseX Pro Help: WhatsApp, SMS and Recovery',
    'Guides for OrderPulseX Pro, the WooCommerce plugin that wins back failed payments with WhatsApp, SMS, email reminders, a customer help box and Pay again.',
    'OrderPulseX Pro help, WooCommerce WhatsApp recovery, WooCommerce SMS reminders',
  ],
  'orderpulsex-pro/category/getting-started': [
    'Get Started with OrderPulseX Pro',
    'See what OrderPulseX Pro adds for WooCommerce, install it, activate your license and move over from the free plugin with all your settings and history.',
    'install OrderPulseX Pro, OrderPulseX Pro setup, connect license',
  ],
  'orderpulsex-pro/category/recover-orders': [
    'Recover WooCommerce Orders with OrderPulseX Pro',
    'Win back failed WooCommerce orders with automatic recovery emails, a 2nd and 3rd reminder, a customer help box and a Pay again button for cancelled orders.',
    'recover WooCommerce orders, automatic recovery email, pay again button',
  ],
  'orderpulsex-pro/category/messages-alerts': [
    'WhatsApp, SMS and Alerts in OrderPulseX Pro',
    'Set up WhatsApp, SMS and email for WooCommerce payment recovery, ask customers for consent at checkout, choose your own alerts and check what was sent.',
    'WooCommerce WhatsApp, WooCommerce SMS, payment failed alerts',
  ],
  'orderpulsex-pro/category/orders-reports': [
    'Orders and Reports in OrderPulseX Pro',
    'Work through failed WooCommerce orders, clear orders stuck on hold, compare payment methods and export your recovery reports as CSV or a printable PDF.',
    'WooCommerce failed orders, stuck orders, recovery reports, export CSV',
  ],
  'orderpulsex-pro/category/your-store': [
    'Store Holiday and Style in OrderPulseX Pro',
    'Pause WooCommerce orders during a break while customers can still browse, and match the OrderPulseX Pro help box and admin screens to your own brand.',
    'WooCommerce holiday mode, pause orders, help box style',
  ],
  'orderpulsex-pro/category/license-billing': [
    'OrderPulseX Pro License, Renewal and Updates',
    'Plans by number of websites, license keys, staging copies, automatic renewal, what happens when a license ends, and how to update OrderPulseX Pro.',
    'OrderPulseX Pro license, renewal, license key, plugin update',
  ],
  'orderpulsex-pro/category/help': [
    'OrderPulseX Pro Privacy, Support and FAQ',
    'See which data stays on your WooCommerce store, how to write to the OrderPulseX team from WordPress, and quick answers to common questions about Pro.',
    'OrderPulseX Pro support, privacy, FAQ',
  ],
  'orderpulsex-pro/what-is-orderpulsex-pro': [
    'What Is OrderPulseX Pro for WooCommerce?',
    'OrderPulseX Pro has everything in the free plugin plus WhatsApp, SMS, reminders in your own words, a customer help box, Pay again and longer reports.',
    'OrderPulseX Pro, WooCommerce payment recovery plugin, OrderPulseX free vs Pro',
  ],
  'orderpulsex-pro/install-and-connect': [
    'Install OrderPulseX Pro and Activate Your License',
    'Step by step: download OrderPulseX Pro from your account, upload it in WordPress, enter your license key to activate it and check the first settings.',
    'install OrderPulseX Pro, activate license, OrderPulseX Activator',
  ],
  'orderpulsex-pro/move-from-free': [
    'Move from Free OrderPulseX to Pro',
    'Upgrade from the free OrderPulseX plugin to Pro without losing settings, reports or history. See what happens to the free plugin and how to go back.',
    'upgrade OrderPulseX to Pro, OrderPulseX free to Pro',
  ],
  'orderpulsex-pro/recovery-emails': [
    'Automatic WooCommerce Recovery Emails and Reminders',
    'Send WooCommerce recovery emails automatically when a payment fails. Choose the time, write your own text, and add a 2nd and 3rd reminder in OrderPulseX Pro.',
    'WooCommerce recovery email, automatic payment reminder, failed payment email',
  ],
  'orderpulsex-pro/customer-help-box': [
    'Failed Payment Help Box for WooCommerce Customers',
    'Show customers a friendly note when a WooCommerce payment fails, with a link to try again and buttons for WhatsApp, phone and email. How to set it up.',
    'WooCommerce failed payment message, customer help box, WhatsApp button',
  ],
  'orderpulsex-pro/pay-again': [
    'Pay Again for Cancelled WooCommerce Orders',
    'Let customers pay again for a cancelled, unpaid WooCommerce order from My account. One click refills the cart at today’s prices and opens the checkout.',
    'WooCommerce pay again cancelled order, pay for cancelled order, order again',
  ],
  'orderpulsex-pro/whatsapp-and-sms': [
    'WooCommerce WhatsApp and SMS for Failed Payments',
    'Connect Meta, Twilio, MSG91 or another provider and send WhatsApp or SMS when a WooCommerce payment fails. Choose who gets it and when, then send a test.',
    'WooCommerce WhatsApp notification, WooCommerce SMS, failed payment WhatsApp',
  ],
  'orderpulsex-pro/phone-and-whatsapp-at-checkout': [
    'Require a Phone or WhatsApp Number at WooCommerce Checkout',
    'Ask for a mobile and WhatsApp number at the WooCommerce checkout, choose which one is required, and contact customers from an order with one click.',
    'WooCommerce WhatsApp number field, require phone number checkout',
  ],
  'orderpulsex-pro/customer-consent': [
    'WhatsApp and SMS Consent at WooCommerce Checkout',
    'Add an unticked consent box to the WooCommerce checkout, so only customers who agree get WhatsApp and SMS. Their answer and the time are saved on the order.',
    'WooCommerce WhatsApp consent, SMS opt-in checkout',
  ],
  'orderpulsex-pro/owner-alerts': [
    'Failed Payment Alerts and the Sales Alarm',
    'Get an email or a pop-up when a WooCommerce payment fails, and a sales alarm when your store stops selling during its normal hours. How to set each one.',
    'WooCommerce failed payment alert, sales alarm, store owner notification',
  ],
  'orderpulsex-pro/email-delivery': [
    'Email Delivery Setup in OrderPulseX Pro',
    'Keep recovery emails out of spam. Connect SendGrid, Brevo, Postmark, Mailgun or an SMTP server to OrderPulseX Pro, send a test and see why one failed.',
    'WooCommerce emails spam, SMTP setup, SendGrid WooCommerce, Brevo',
  ],
  'orderpulsex-pro/messages-sent': [
    'See Every Recovery Message That Was Sent',
    'The Messages sent screen lists each recovery email, WhatsApp, SMS and alert with its result. View the email, send it again or retry a failed message.',
    'recovery message log, WooCommerce WhatsApp log, email log',
  ],
  'orderpulsex-pro/orders-screen': [
    'The Orders Screens in OrderPulseX Pro',
    'What the Failed, Not completed, Recovered, Cash on delivery and Stuck orders tabs show, how priority sorting works and how to find a WooCommerce order.',
    'WooCommerce failed orders list, not completed orders, COD orders',
  ],
  'orderpulsex-pro/stuck-orders': [
    'Clear WooCommerce Orders Stuck On Hold',
    'Find WooCommerce orders left On hold too long, such as bank transfer and cheque. Mark them as Processing, email the customer or cancel several at once.',
    'WooCommerce on hold orders, stuck orders, bulk update orders',
  ],
  'orderpulsex-pro/reports-and-export': [
    'WooCommerce Recovery Reports, CSV and PDF Export',
    'Compare sales, failed payments and recovered orders for up to 90 days, see which payment method recovers best and export the figures as CSV or PDF.',
    'WooCommerce recovery report, export orders CSV, payment method report',
  ],
  'orderpulsex-pro/store-holiday': [
    'WooCommerce Store Holiday: Pause New Orders',
    'Pause WooCommerce orders while you are away. Let customers browse, show your own message, plan the start date and reopen by itself on the date you set.',
    'WooCommerce holiday mode, pause WooCommerce orders, close store',
  ],
  'orderpulsex-pro/colours-and-style': [
    'Change Colors and Style in OrderPulseX Pro',
    'Match the customer help box to your theme or brand color, see a live preview for desktop and mobile, and choose how your own admin screens look.',
    'OrderPulseX Pro colors, help box style, admin look',
  ],
  'orderpulsex-pro/plans-and-prices': [
    'OrderPulseX Pro Plans and Prices',
    'Every OrderPulseX Pro plan has every feature. You choose by the number of websites. See the first-year price, the yearly price and how free compares.',
    'OrderPulseX Pro price, OrderPulseX plans, free trial',
  ],
  'orderpulsex-pro/license-keys': [
    'OrderPulseX Pro License Keys and Websites',
    'Find your license key, add another store, use a free key for a staging copy, move your license to a new website and fix a license that does not work.',
    'OrderPulseX license key, staging license, move license',
  ],
  'orderpulsex-pro/renewal-and-expiry': [
    'OrderPulseX Pro Renewal and License End',
    'How automatic renewal works, how to cancel or change your card, and what stops or stays when an OrderPulseX Pro license ends. Your data is not deleted.',
    'OrderPulseX Pro renewal, license expired, cancel auto renewal',
  ],
  'orderpulsex-pro/update-pro': [
    'How to Update OrderPulseX Pro in WordPress',
    'Update OrderPulseX Pro from the WordPress Updates screen, turn on automatic updates, or upload the ZIP from your account without losing settings.',
    'update OrderPulseX Pro, plugin update, replace current with uploaded',
  ],
  'orderpulsex-pro/privacy': [
    'OrderPulseX Pro Privacy: Data Stays on Your Store',
    'Customer names, emails, phones and orders are never sent to OrderPulseX. See what is stored on your store, what is encrypted and what goes to which service.',
    'OrderPulseX Pro privacy, customer data, encrypted settings',
  ],
  'orderpulsex-pro/get-support': [
    'Get Support for OrderPulseX Pro',
    'Write to the OrderPulseX team from Help & support in WordPress and follow the answer under My tickets. See reply times and quick fixes to try first.',
    'OrderPulseX Pro support, contact support, ticket',
  ],
  'orderpulsex-pro/faq': [
    'OrderPulseX Pro FAQ',
    'Answers about a free trial of OrderPulseX Pro, the free plugin, WhatsApp and SMS costs, double payments, licenses on several websites and your data.',
    'OrderPulseX Pro FAQ, OrderPulseX Pro free trial',
  ],
  ...proFeatureSeo,
  ...proSetupSeo,
}
