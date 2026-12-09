# Deploying on the VPS (CloudPanel)

The VPS runs Ubuntu with **CloudPanel**. CloudPanel looks after Nginx and SSL. The help centre runs as a CloudPanel **Node.js site**, kept running by **PM2** under the site user, with its content in **MySQL**. No root access is needed.

Throughout, the site user is `orderpulsex-help` and the domain is `help.orderpulsex.com`.

## 1. In CloudPanel (once)

1. **Site.** If it doesn't exist yet: **Sites › Add Site › Create a Node.js Site**. Domain `help.orderpulsex.com`, Node.js version **22**, site user `orderpulsex-help`. Note the **App Port** (default 3000). CloudPanel points Nginx at that port for you.
2. **Database.** **Sites › help.orderpulsex.com › Databases › Add Database.** Choose a database name, user name and password, and note all three.
3. **SSL.** **Sites › help.orderpulsex.com › SSL/TLS › Actions › New Let's Encrypt Certificate.** If it fails because of Cloudflare, temporarily turn off the orange cloud for `help` in Cloudflare DNS, issue the certificate, then turn it back on. In Cloudflare, set SSL/TLS to **Full (strict)**.

## 2. Over SSH as the site user (once)

```bash
ssh orderpulsex-help@YOUR_VPS_IP
node -v                      # should print v22.x (CloudPanel installs it for the site user)
npm install -g pm2           # installs into the site user's own Node, no root needed
```

Get the code. CloudPanel creates the site folder, so it must be empty before cloning:

```bash
cd ~/htdocs
ls -A help.orderpulsex.com   # check what's there; it should be empty or only CloudPanel's placeholder
rm -rf help.orderpulsex.com && git clone https://github.com/tmservices2018/help.orderpulsex.com.git help.orderpulsex.com
mkdir -p ~/data/uploads
cd ~/htdocs/help.orderpulsex.com
cp .env.example .env
nano .env
```

Set these in `.env`, using the database details from CloudPanel:

```
SITE_URL=https://help.orderpulsex.com
DATABASE_URL=mysql://DB_USER:DB_PASSWORD@127.0.0.1:3306/DB_NAME
DATA_DIR=/home/orderpulsex-help/data
ADMIN_EMAIL=you@yourdomain.com
ADMIN_PASSWORD=a-long-admin-password
ADMIN_NAME=Your Name
PORT=3902   # always 3902 (the app is pinned to it)
```

- The app always runs on port **3902**, set in `deploy/ecosystem.config.cjs`. The App Port in CloudPanel must be 3902.
- If the database password contains `@`, `:`, `/` or `#`, write it as `%40`, `%3A`, `%2F` or `%23`.
- Don't create any tables. The site creates them, and adds the starter articles, the first time it starts.

## 3. Build and start

```bash
npm ci
npm run build
pm2 start deploy/ecosystem.config.cjs
pm2 save
curl -I http://127.0.0.1:3000    # use your App Port; should show HTTP/1.1 200
```

Make it start again after the server reboots:

```bash
crontab -e
```

Add this line at the bottom, then save:

```
@reboot /bin/bash -lc 'pm2 resurrect'
```

## 4. First sign-in

1. Open https://help.orderpulsex.com/admin and sign in with `ADMIN_EMAIL` and `ADMIN_PASSWORD`.
2. Change the password under **My account**.
3. Delete the `ADMIN_PASSWORD` line from `.env`.

Lost the admin password? Run `npm run create-admin -- you@example.com "Your Name"` in the site folder. It asks for a new password.

## Updating the site later

```bash
cd ~/htdocs/help.orderpulsex.com
bash deploy/deploy.sh
```

Articles, products and images live in MySQL and `~/data`, so updates never touch them.

## Backups

CloudPanel can back up databases under **Admin Area › Backups** and per site. Also keep a copy of `~/data/uploads`, which holds the uploaded images.

## Troubleshooting

- `pm2 logs orderpulsex-help` shows the app's errors.
- **502 Bad Gateway**: the app isn't running, or `PORT` in `.env` doesn't match the App Port. Check `pm2 status`.
- **"DATABASE_URL is not set"**: `.env` is missing from the site folder.
- **"Access denied for user"**: the database user, password or name in `DATABASE_URL` is wrong.
- **`pm2: command not found`**: run `npm install -g pm2` again as the site user.

## Without CloudPanel

`deploy/nginx.conf` is a plain Nginx config for a server without a panel. Put the app behind it on the same `PORT`, and use certbot for HTTPS.

## Uploading plugin zip files

The admin can upload a plugin `.zip` (up to 50 MB) for a product's Download button. If an upload fails with "too large", raise the limit in CloudPanel: **Sites → help.orderpulsex.com → Vhost**, and inside the `server { … }` block set:

```
client_max_body_size 60m;
```

Save, and CloudPanel reloads Nginx. A link to WordPress.org (or any https address) needs no change.
