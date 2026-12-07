// PM2 process file. Start with: pm2 start deploy/ecosystem.config.cjs
// The port comes from PORT in .env, so it can match the App Port set in CloudPanel.
const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const envFile = path.join(root, '.env')
if (fs.existsSync(envFile)) process.loadEnvFile(envFile)
const port = process.env.PORT || '3000'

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
