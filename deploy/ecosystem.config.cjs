// PM2 process file. Start with: pm2 start deploy/ecosystem.config.cjs
module.exports = {
  apps: [
    {
      name: 'orderpulsex-help',
      cwd: __dirname + '/..',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3100 -H 127.0.0.1',
      env: { NODE_ENV: 'production' },
      instances: 1,
      autorestart: true,
      max_memory_restart: '512M',
      time: true,
    },
  ],
}
