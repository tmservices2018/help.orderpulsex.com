#!/usr/bin/env bash
# Pull the latest code, build and restart, without taking the site down.
# Run on the VPS from the app folder:  bash deploy/deploy.sh
#
# The new version is built into .next-new while the current one keeps serving.
# It is swapped in only after a successful build, and the app is checked after the restart.
# If the new version doesn't answer, the previous one is put back automatically.
set -euo pipefail
# The whole script is one block, so bash reads it fully before git pull can change this file.
{
cd "$(dirname "$0")/.."

APP=orderpulsex-help
# Always 3902, the App Port of the CloudPanel site (fixed in deploy/ecosystem.config.cjs too).
PORT=3902
echo "App port: ${PORT}"

say() { printf '\n\033[1m==> %s\033[0m\n' "$*"; }

check() {
  # Wait up to 60 seconds for the app to answer on its port.
  for _ in $(seq 1 30); do
    code=$(curl -s -o /dev/null -w '%{http_code}' "http://127.0.0.1:${PORT}/" || true)
    if [ "$code" = "200" ]; then return 0; fi
    sleep 2
  done
  return 1
}

restart() {
  # delete + start (not reload) so PM2 always takes the port and settings from the config file,
  # never ones it remembered from an older start.
  pm2 delete "$APP" >/dev/null 2>&1 || true
  pm2 start deploy/ecosystem.config.cjs --update-env
}

say "Pulling the latest code"
OLD_LOCK=$(sha1sum package-lock.json | cut -d' ' -f1)
git pull --ff-only
NEW_LOCK=$(sha1sum package-lock.json | cut -d' ' -f1)

if [ ! -d node_modules ] || [ "$OLD_LOCK" != "$NEW_LOCK" ]; then
  say "Installing packages"
  npm ci
else
  say "Packages unchanged, skipping install"
fi

say "Building (the live site keeps running)"
rm -rf .next-new
NEXT_DIST_DIR=.next-new npm run build

say "Switching to the new build"
rm -rf .next-old
[ -d .next ] && mv .next .next-old
mv .next-new .next
restart

say "Checking the site on port ${PORT}"
if check; then
  pm2 save >/dev/null
  rm -rf .next-old
  echo "Deployed $(git rev-parse --short HEAD). The site answers on port ${PORT}."
else
  echo "The new version did not answer on port ${PORT}. Recent logs:"
  pm2 logs "$APP" --lines 40 --nostream || true
  if [ -d .next-old ]; then
    say "Putting the previous version back"
    rm -rf .next && mv .next-old .next
    restart
    check && echo "The previous version is running again." || echo "The previous version did not start either. Check PORT in .env and pm2 status."
  fi
  exit 1
fi

exit 0
}
