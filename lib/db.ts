import 'server-only'
import mysql from 'mysql2/promise'
import bcrypt from 'bcryptjs'
import { syncContent, contentVersion } from './seed'

/**
 * Tables are created on first start, so a fresh, empty MySQL database is all that is needed.
 * Works with MySQL 8+ and MariaDB 10.5+.
 */
const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS users (
    id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    email         VARCHAR(191) NOT NULL UNIQUE,
    name          VARCHAR(100) NOT NULL,
    password_hash VARCHAR(100) NOT NULL,
    role          ENUM('admin','editor') NOT NULL DEFAULT 'editor',
    created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    last_login_at DATETIME NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS sessions (
    token_hash CHAR(64) PRIMARY KEY,
    user_id    INT UNSIGNED NOT NULL,
    expires_at DATETIME NOT NULL,
    INDEX (expires_at),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS products (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    slug        VARCHAR(100) NOT NULL UNIQUE,
    name        VARCHAR(100) NOT NULL,
    tagline     VARCHAR(200) NOT NULL DEFAULT '',
    description VARCHAR(500) NOT NULL DEFAULT '',
    platform    VARCHAR(80)  NOT NULL DEFAULT '',
    accent      VARCHAR(7)   NOT NULL DEFAULT '#0a9b83',
    status      ENUM('live','coming_soon','hidden') NOT NULL DEFAULT 'live',
    website_url VARCHAR(300) NOT NULL DEFAULT '',
    sort        INT NOT NULL DEFAULT 0,
    created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS categories (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    product_id  INT UNSIGNED NOT NULL,
    slug        VARCHAR(100) NOT NULL,
    name        VARCHAR(100) NOT NULL,
    description VARCHAR(250) NOT NULL DEFAULT '',
    icon        VARCHAR(30)  NOT NULL DEFAULT 'book',
    sort        INT NOT NULL DEFAULT 0,
    UNIQUE KEY product_slug (product_id, slug),
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS articles (
    id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    product_id   INT UNSIGNED NOT NULL,
    category_id  INT UNSIGNED NULL,
    slug         VARCHAR(150) NOT NULL,
    title        VARCHAR(200) NOT NULL,
    excerpt      VARCHAR(300) NOT NULL DEFAULT '',
    body_html    MEDIUMTEXT NOT NULL,
    body_text    MEDIUMTEXT NOT NULL,
    status       ENUM('draft','published') NOT NULL DEFAULT 'draft',
    featured     TINYINT(1) NOT NULL DEFAULT 0,
    sort         INT NOT NULL DEFAULT 0,
    views        INT UNSIGNED NOT NULL DEFAULT 0,
    helpful_yes  INT UNSIGNED NOT NULL DEFAULT 0,
    helpful_no   INT UNSIGNED NOT NULL DEFAULT 0,
    author_id    INT UNSIGNED NULL,
    created_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    published_at DATETIME NULL,
    UNIQUE KEY product_slug (product_id, slug),
    INDEX cat_status (category_id, status, sort),
    FULLTEXT KEY ft_all (title, excerpt, body_text),
    FULLTEXT KEY ft_title (title),
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
    FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE SET NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS feedback (
    id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    article_id INT UNSIGNED NOT NULL,
    helpful    TINYINT(1) NOT NULL,
    reason     VARCHAR(60) NOT NULL DEFAULT '',
    comment    TEXT NOT NULL,
    email      VARCHAR(191) NOT NULL DEFAULT '',
    status     ENUM('new','done') NOT NULL DEFAULT 'new',
    ip_hash    CHAR(64) NOT NULL DEFAULT '',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX status_created (status, created_at),
    INDEX ip_created (ip_hash, created_at),
    FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS product_images (
    id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    product_id INT UNSIGNED NOT NULL,
    url        VARCHAR(300) NOT NULL,
    alt        VARCHAR(200) NOT NULL DEFAULT '',
    caption    VARCHAR(200) NOT NULL DEFAULT '',
    sort       INT NOT NULL DEFAULT 0,
    INDEX product_sort (product_id, sort),
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS settings (
    name  VARCHAR(100) PRIMARY KEY,
    value MEDIUMTEXT NOT NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS searches (
    id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    query      VARCHAR(200) NOT NULL,
    results    INT NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX (created_at)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
]

/** Columns added after the first release. MySQL 8 has no ADD COLUMN IF NOT EXISTS, so each is checked first. */
const COLUMNS: [table: string, column: string, definition: string][] = [
  ['products', 'edited_in_admin', 'TINYINT(1) NOT NULL DEFAULT 0'],
  ['products', 'og_image', "VARCHAR(300) NOT NULL DEFAULT ''"],
  ['categories', 'edited_in_admin', 'TINYINT(1) NOT NULL DEFAULT 0'],
  ['articles', 'edited_in_admin', 'TINYINT(1) NOT NULL DEFAULT 0'],
  ['articles', 'meta_title', "VARCHAR(200) NOT NULL DEFAULT ''"],
  ['articles', 'meta_description', "VARCHAR(300) NOT NULL DEFAULT ''"],
  ['articles', 'og_image', "VARCHAR(300) NOT NULL DEFAULT ''"],
  ['articles', 'keywords', "VARCHAR(300) NOT NULL DEFAULT ''"],
  ['products', 'meta_title', "VARCHAR(200) NOT NULL DEFAULT ''"],
  ['products', 'meta_description', "VARCHAR(300) NOT NULL DEFAULT ''"],
  ['products', 'keywords', "VARCHAR(300) NOT NULL DEFAULT ''"],
  ['categories', 'meta_title', "VARCHAR(200) NOT NULL DEFAULT ''"],
  ['categories', 'meta_description', "VARCHAR(300) NOT NULL DEFAULT ''"],
  ['categories', 'keywords', "VARCHAR(300) NOT NULL DEFAULT ''"],
  ['products', 'download_url', "VARCHAR(300) NOT NULL DEFAULT ''"],
  ['products', 'download_label', "VARCHAR(80) NOT NULL DEFAULT ''"],
]

type Param = string | number | null | boolean | Date

function createPool() {
  const url = process.env.DATABASE_URL
  if (!url) throw new Error('DATABASE_URL is not set. Example: mysql://help:password@127.0.0.1:3306/orderpulsex_help')
  const pool = mysql.createPool({
    uri: url,
    connectionLimit: Number(process.env.DB_POOL_SIZE || 10),
    charset: 'utf8mb4_unicode_ci',
    dateStrings: true, // keep DATETIME as 'YYYY-MM-DD HH:MM:SS' (UTC)
    decimalNumbers: true,
    timezone: 'Z',
  })
  // Store and compare every timestamp in UTC, whatever the server's own time zone is.
  pool.pool.on('connection', (conn) => {
    conn.query("SET time_zone = '+00:00'")
  })
  return pool
}

const g = globalThis as unknown as { __helpPool?: mysql.Pool; __helpReady?: Promise<void> }

function pool(): mysql.Pool {
  if (!g.__helpPool) g.__helpPool = createPool()
  return g.__helpPool
}

async function ready() {
  if (!g.__helpReady) {
    g.__helpReady = migrate().catch((e) => {
      g.__helpReady = undefined
      throw e
    })
  }
  return g.__helpReady
}

async function migrate() {
  const p = pool()
  for (const sql of SCHEMA) await p.query(sql)
  const [have] = (await p.query(
    'SELECT TABLE_NAME AS t, COLUMN_NAME AS c FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE()',
  )) as unknown as [{ t: string; c: string }[]]
  const existing = new Set(have.map((r) => `${r.t}.${r.c}`))
  for (const [table, column, def] of COLUMNS) {
    if (!existing.has(`${table}.${column}`)) await p.query(`ALTER TABLE ${table} ADD COLUMN ${column} ${def}`)
  }
  const [[u]] = (await p.query('SELECT COUNT(*) AS n FROM users')) as unknown as [{ n: number }[]]
  if (u.n === 0 && process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
    await p.query('INSERT INTO users (email, name, password_hash, role) VALUES (?, ?, ?, ?)', [
      process.env.ADMIN_EMAIL.trim().toLowerCase(),
      process.env.ADMIN_NAME || 'Admin',
      await bcrypt.hash(process.env.ADMIN_PASSWORD, 12),
      'admin',
    ])
  }
  const [[pr]] = (await p.query('SELECT COUNT(*) AS n FROM products')) as unknown as [{ n: number }[]]
  if (pr.n === 0 && process.env.SEED_CONTENT !== 'false') {
    const conn = await p.getConnection()
    try {
      await conn.beginTransaction()
      await syncContent(conn)
      await conn.commit()
    } catch (e) {
      await conn.rollback()
      throw e
    } finally {
      conn.release()
    }
  } else if (process.env.SEED_CONTENT !== 'false') await syncAfterUpdate(p)
}

/**
 * First start after a deployment that brought other built-in articles: the same as pressing Admin → Built-in articles →
 * "Update built-in articles", so anything edited in the admin is left alone. Runs once per set of articles. If it fails,
 * the site opens with the articles it has, and the button is still there.
 */
async function syncAfterUpdate(p: mysql.Pool) {
  const version = contentVersion()
  let conn: mysql.PoolConnection | undefined
  try {
    conn = await p.getConnection()
    const [[have]] = (await conn.query("SELECT value FROM settings WHERE name = 'seed_version'")) as unknown as [{ value: string }[]]
    if (have?.value === version) return
    await conn.beginTransaction()
    const r = await syncContent(conn)
    await conn.query("INSERT INTO settings (name, value) VALUES ('seed_version', ?) ON DUPLICATE KEY UPDATE value = VALUES(value)", [version])
    await conn.commit()
    console.log(`Built-in articles: ${r.added} added, ${r.updated} updated, ${r.skipped.length} edited in the admin and left alone`)
  } catch (e) {
    await conn?.rollback().catch(() => {})
    console.error('Built-in articles not updated:', e instanceof Error ? e.message : e)
  } finally {
    conn?.release()
  }
}

/** Run a query and return all rows. */
export async function q<T = Record<string, unknown>>(sql: string, params: Param[] = []): Promise<T[]> {
  await ready()
  const [rows] = await pool().query(sql, params)
  return rows as T[]
}

/** Run a query and return the first row, if any. */
export async function one<T = Record<string, unknown>>(sql: string, params: Param[] = []): Promise<T | undefined> {
  return (await q<T>(sql, params))[0]
}

/** Run an INSERT, UPDATE or DELETE. */
export async function exec(sql: string, params: Param[] = []): Promise<{ insertId: number; affectedRows: number }> {
  await ready()
  const [res] = await pool().query(sql, params)
  return res as mysql.ResultSetHeader
}

/** Run several statements in one transaction. */
export async function transaction<T>(fn: (conn: mysql.PoolConnection) => Promise<T>): Promise<T> {
  await ready()
  const conn = await pool().getConnection()
  try {
    await conn.beginTransaction()
    const out = await fn(conn)
    await conn.commit()
    return out
  } catch (e) {
    await conn.rollback()
    throw e
  } finally {
    conn.release()
  }
}

export const isDuplicate = (e: unknown) => (e as { code?: string })?.code === 'ER_DUP_ENTRY'
