# OrderPulseX Help Centre

The knowledge base at **help.orderpulsex.com**, with its own admin for writing and organising articles.

- **Public site**: a help centre for every product (OrderPulseX, NexoraX, COD ShieldX, ReachX and any you add), with search on every page, category pages, article pages with a table of contents, "Was this helpful?" feedback and related articles.
- **Admin** at `/admin`: sign in, write articles in a visual editor (headings, lists, tables, links, tip/note/warning boxes, image upload by button, paste or drag and drop), save drafts, preview, publish, and organise products and categories. Admins also manage the team.
- **Insights** on the dashboard: views, helpfulness, top searches, and searches that found nothing (ideas for new articles).

Built with Next.js 16, React 19, MySQL and Tiptap.

## Run it locally

You need Node.js 20.12+ and a MySQL (or MariaDB) database.

```bash
npm install
cp .env.example .env.local   # then set DATABASE_URL, ADMIN_EMAIL, ADMIN_PASSWORD
                             # and DATA_DIR=./data for local uploads
npm run dev
```

Open http://localhost:3000 for the help centre and http://localhost:3000/admin for the admin. On first start the app creates its tables and adds the starter articles.

## Deploy

See [DEPLOY.md](DEPLOY.md) for the CloudPanel VPS set-up with PM2 and MySQL.

## How content is organised

**Product → Category → Article.** Each product has its own page at `/<product>`, categories at `/<product>/category/<category>`, and articles at `/<product>/<article>`.

| Role | Can do |
|---|---|
| Editor | Write, edit, publish and delete articles; manage categories |
| Admin | Everything an editor can, plus add and edit products and manage the team |

## Prices in articles

Never type a plan price in an article. Pick **Plan price…** in the editor toolbar instead: it inserts a placeholder such as `{{pro.yearly}}` that always shows the current price from the admin panel (Plans and prices), in rupees for readers in India and US dollars elsewhere. A changed price shows within a minute. The code is in `lib/prices.ts`.

## Project layout

```
app/(site)/        public help centre pages
app/admin/         admin pages (login, dashboard, articles, products, team)
app/api/           search, view and feedback tracking, image upload
components/        shared UI, the rich-text editor and admin forms
lib/db.ts          MySQL connection and table set-up
lib/content.ts     queries for the public site, including search
lib/admin-actions.ts  everything the admin saves
lib/seed/          the starter articles, one file per product
deploy/            PM2, Nginx and deploy script
```
