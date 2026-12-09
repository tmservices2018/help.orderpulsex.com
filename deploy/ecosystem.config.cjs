// PM2 process file. Start with: pm2 start deploy/ecosystem.config.cjs
// The help centre always runs on port 3902, the App Port of the CloudPanel site.
// It is fixed here on purpose: PORT in .env or the shell is ignored, so a deploy can never move it.
const path = require('node:path')

const root = path.join(__dirname, '..')
const port = '3902'

module.exports = {
  apps: [
    {
      name: 'orderpulsex-help',
      cwd: root,
      script: 'node_modules/next/dist/bin/next',
      args: `start -p ${port} -H 127.0.0.1`,
      env: { NODE_ENV: 'production', PORT: port },
      instances: 1,
      autorestart: true,
      max_memory_restart: '512M',
      time: true,
    },
  ],
}
