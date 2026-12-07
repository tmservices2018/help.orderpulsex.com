#!/usr/bin/env node
// Create an admin account, or reset the password of an existing one.
// Usage: npm run create-admin -- you@example.com "Your Name"
// The password is asked for interactively so it never lands in your shell history.
import fs from 'node:fs'
import readline from 'node:readline/promises'
import mysql from 'mysql2/promise'
import bcrypt from 'bcryptjs'

if (fs.existsSync('.env')) process.loadEnvFile('.env')
const [email, name = 'Admin'] = process.argv.slice(2)
if (!email) {
  console.error('Usage: npm run create-admin -- you@example.com "Your Name"')
  process.exit(1)
}
if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is not set (check .env).')
  process.exit(1)
}

const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
const password = await rl.question('New password (at least 10 characters): ')
rl.close()
if (password.length < 10) {
  console.error('Password too short.')
  process.exit(1)
}

const db = await mysql.createConnection(process.env.DATABASE_URL)
const [tables] = await db.query("SHOW TABLES LIKE 'users'")
if (!tables.length) {
  console.error('The users table does not exist yet. Start the site once (npm start) so it can create its tables, then run this again.')
  process.exit(1)
}
const hash = await bcrypt.hash(password, 12)
await db.query(
  `INSERT INTO users (email, name, password_hash, role) VALUES (?, ?, ?, 'admin')
   ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash), role = 'admin'`,
  [email.trim().toLowerCase(), name, hash],
)
await db.query('DELETE FROM sessions WHERE user_id = (SELECT id FROM users WHERE email = ?)', [email.trim().toLowerCase()])
await db.end()
console.log(`Done. ${email} can now sign in at /admin as an admin.`)
