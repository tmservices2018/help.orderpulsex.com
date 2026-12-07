# Deploying to the Hostinger VPS

The help centre is a Node.js (Next.js) app that runs under **PM2**, sits behind **Nginx**, and stores its content in **MySQL**. Uploaded images are saved on the VPS disk.

These steps assume Ubuntu or Debian on the VPS, with a sudo user. Commands that start with `sudo` need admin rights.

## 1. Install what the server needs (once)

Skip anything that is already installed. Check with `node -v`, `pm2 -v`, `nginx -v` and `mysql --version`.

```bash
# Node.js 22 LTS
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs git

# PM2 keeps the site running and restarts it after a reboot
sudo npm install -g pm2
pm2 startup        # run the command it prints, once

# Nginx (skip if you already use it for other sites)
sudo apt-get install -y nginx
```

MySQL 8 or MariaDB 10.5+ both work.

## 2. Create the database (once)

```bash
sudo mysql
```

```sql
CREATE DATABASE orderpulsex_help CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'orderpulsex_help'@'localhost' IDENTIFIED BY 'choose-a-strong-password';
GRANT ALL PRIVILEGES ON orderpulsex_help.* TO 'orderpulsex_help'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

You don't need to create any tables. The site creates them, and fills in the starter articles, the first time it starts.

## 3. Get the code (once)

```bash
sudo mkdir -p /var/www/help.orderpulsex.com /var/www/orderpulsex-help-data/uploads
sudo chown -R $USER:$USER /var/www/help.orderpulsex.com /var/www/orderpulsex-help-data
git clone https://github.com/tmservices2018/help.orderpulsex.com.git /var/www/help.orderpulsex.com
cd /var/www/help.orderpulsex.com
cp .env.example .env
nano .env
```

In `.env`, set:

| Setting | Value |
|---|---|
| `DATABASE_URL` | `mysql://orderpulsex_help:YOUR_DB_PASSWORD@127.0.0.1:3306/orderpulsex_help` |
| `DATA_DIR` | `/var/www/orderpulsex-help-data` |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | The first admin login. Used only when there are no users yet. |
| `SITE_URL` | `https://help.orderpulsex.com` |

If your database password contains `@`, `:` or `/`, write it URL-encoded (for example `@` becomes `%40`).

## 4. Build and start

```bash
npm ci
npm run build
pm2 start deploy/ecosystem.config.cjs
pm2 save
curl -I http://127.0.0.1:3100     # should answer 200
```

## 5. Point Nginx at it

```bash
sudo cp deploy/nginx.conf /etc/nginx/sites-available/help.orderpulsex.com
sudo ln -s /etc/nginx/sites-available/help.orderpulsex.com /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

**HTTPS.** The domain is behind Cloudflare. Either set Cloudflare SSL to **Full (strict)** and install a Cloudflare origin certificate in Nginx, or run `sudo certbot --nginx -d help.orderpulsex.com`. The current 502 error on help.orderpulsex.com means Cloudflare can't reach a working server; it goes away once Nginx serves this site.

## 6. First sign-in

1. Open `https://help.orderpulsex.com/admin` and sign in with `ADMIN_EMAIL` and `ADMIN_PASSWORD`.
2. Go to **My account** and change the password.
3. Remove `ADMIN_PASSWORD` from `.env`.

Lost the admin password? On the server, run `npm run create-admin -- you@example.com "Your Name"`. It asks for a new password.

## Updating the site later

```bash
cd /var/www/help.orderpulsex.com
bash deploy/deploy.sh
```

Articles, products and images are in MySQL and `/var/www/orderpulsex-help-data`, so updates never touch them.

## Backups

Back up two things, for example nightly with cron:

```bash
mysqldump --single-transaction orderpulsex_help | gzip > ~/backups/help-$(date +%F).sql.gz
tar czf ~/backups/help-uploads-$(date +%F).tgz -C /var/www/orderpulsex-help-data uploads
```

## Troubleshooting

- `pm2 logs orderpulsex-help` shows errors from the app.
- **"DATABASE_URL is not set"**: `.env` is missing or not in the app folder.
- **"Access denied for user"**: check the database user and password in `DATABASE_URL`.
- **Images upload but don't show**: check the `alias` path in the Nginx file matches `DATA_DIR/uploads/`.
