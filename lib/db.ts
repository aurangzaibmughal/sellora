// lib/db.ts - Dual Database Layer: Supabase PostgreSQL (Production) + SQLite (Local Fallback)
import Database from 'better-sqlite3';
import { Pool } from 'pg';
import path from 'path';
import { existsSync, mkdirSync } from 'fs';

const DB_DIR = process.env.VERCEL ? '/tmp/sellora-data' : path.join(process.cwd(), 'data');
const DB_PATH = path.join(DB_DIR, 'chatbot_saas.db');

export function isPostgres(): boolean {
  const url = process.env.DATABASE_URL || '';
  return Boolean(url && !url.includes('your_supabase') && url.startsWith('postgres'));
}

// Convert SQLite `?` placeholders & `INSERT OR IGNORE` to PostgreSQL syntax
function toPgSql(sql: string): string {
  let idx = 0;
  let converted = sql.replace(/\?/g, () => `$${++idx}`);
  if (/^\s*INSERT\s+OR\s+IGNORE\s+INTO/i.test(converted)) {
    converted = converted.replace(/INSERT\s+OR\s+IGNORE\s+INTO/i, 'INSERT INTO') + ' ON CONFLICT DO NOTHING';
  }
  return converted;
}

// ---------- PostgreSQL (Supabase) ----------
let pgPool: Pool | null = null;
let pgInitialized = false;

async function getPgPool(): Promise<Pool> {
  if (!pgPool) {
    pgPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
      max: 5,
    });
  }
  if (!pgInitialized) {
    pgInitialized = true;
    await pgPool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password_hash TEXT,
        avatar_url TEXT,
        provider TEXT DEFAULT 'credentials',
        google_id TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
      CREATE TABLE IF NOT EXISTS bots (
        id TEXT PRIMARY KEY,
        user_id TEXT,
        name TEXT NOT NULL,
        website_url TEXT NOT NULL,
        bot_color TEXT DEFAULT '#6366f1',
        welcome_message TEXT DEFAULT 'Assalam o Alaikum! Main aapki kaise madad kar sakta hoon? / Hello! How can I help you today?',
        status TEXT DEFAULT 'pending',
        pages_crawled INTEGER DEFAULT 0,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );
      ALTER TABLE bots ADD COLUMN IF NOT EXISTS user_id TEXT;
      CREATE TABLE IF NOT EXISTS knowledge_chunks (
        id TEXT PRIMARY KEY,
        bot_id TEXT NOT NULL REFERENCES bots(id) ON DELETE CASCADE,
        content TEXT NOT NULL,
        source_url TEXT,
        chunk_index INTEGER DEFAULT 0,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
      CREATE TABLE IF NOT EXISTS chat_sessions (
        id TEXT PRIMARY KEY,
        bot_id TEXT NOT NULL REFERENCES bots(id) ON DELETE CASCADE,
        visitor_name TEXT,
        visitor_whatsapp TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
      CREATE TABLE IF NOT EXISTS chat_messages (
        id TEXT PRIMARY KEY,
        session_id TEXT NOT NULL REFERENCES chat_sessions(id) ON DELETE CASCADE,
        bot_id TEXT NOT NULL,
        role TEXT NOT NULL,
        content TEXT NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
      CREATE TABLE IF NOT EXISTS leads (
        id TEXT PRIMARY KEY,
        bot_id TEXT NOT NULL REFERENCES bots(id) ON DELETE CASCADE,
        name TEXT,
        whatsapp TEXT,
        message TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
      CREATE TABLE IF NOT EXISTS contact_messages (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        whatsapp TEXT,
        subject TEXT,
        message TEXT NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `);
  }
  return pgPool;
}

// ---------- SQLite (Local Fallback) ----------
let sqliteDb: Database.Database | null = null;

function getSqliteDb(): Database.Database {
  if (!sqliteDb) {
    if (!existsSync(DB_DIR)) {
      mkdirSync(DB_DIR, { recursive: true });
    }
    sqliteDb = new Database(DB_PATH);
    sqliteDb.pragma('journal_mode = WAL');
    sqliteDb.pragma('foreign_keys = ON');
    sqliteDb.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password_hash TEXT,
        avatar_url TEXT,
        provider TEXT DEFAULT 'credentials',
        google_id TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS bots (
        id TEXT PRIMARY KEY,
        user_id TEXT,
        name TEXT NOT NULL,
        website_url TEXT NOT NULL,
        bot_color TEXT DEFAULT '#6366f1',
        welcome_message TEXT DEFAULT 'Assalam o Alaikum! Main aapki kaise madad kar sakta hoon? / Hello! How can I help you today?',
        status TEXT DEFAULT 'pending',
        pages_crawled INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS knowledge_chunks (
        id TEXT PRIMARY KEY,
        bot_id TEXT NOT NULL,
        content TEXT NOT NULL,
        source_url TEXT,
        chunk_index INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (bot_id) REFERENCES bots(id) ON DELETE CASCADE
      );
      CREATE TABLE IF NOT EXISTS chat_sessions (
        id TEXT PRIMARY KEY,
        bot_id TEXT NOT NULL,
        visitor_name TEXT,
        visitor_whatsapp TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (bot_id) REFERENCES bots(id) ON DELETE CASCADE
      );
      CREATE TABLE IF NOT EXISTS chat_messages (
        id TEXT PRIMARY KEY,
        session_id TEXT NOT NULL,
        bot_id TEXT NOT NULL,
        role TEXT NOT NULL,
        content TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (session_id) REFERENCES chat_sessions(id) ON DELETE CASCADE
      );
      CREATE TABLE IF NOT EXISTS leads (
        id TEXT PRIMARY KEY,
        bot_id TEXT NOT NULL,
        name TEXT,
        whatsapp TEXT,
        message TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (bot_id) REFERENCES bots(id) ON DELETE CASCADE
      );
      CREATE TABLE IF NOT EXISTS contact_messages (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        whatsapp TEXT,
        subject TEXT,
        message TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);
    try {
      sqliteDb.exec(`ALTER TABLE bots ADD COLUMN user_id TEXT`);
    } catch {}
  }
  return sqliteDb;
}

// ---------- Unified Async Query API ----------
export async function queryAll<T = any>(sql: string, params: any[] = []): Promise<T[]> {
  if (isPostgres()) {
    const pool = await getPgPool();
    const res = await pool.query(toPgSql(sql), params);
    return res.rows as T[];
  }
  return getSqliteDb().prepare(sql).all(...params) as T[];
}

export async function queryOne<T = any>(sql: string, params: any[] = []): Promise<T | undefined> {
  if (isPostgres()) {
    const pool = await getPgPool();
    const res = await pool.query(toPgSql(sql), params);
    return res.rows[0] as T | undefined;
  }
  return getSqliteDb().prepare(sql).get(...params) as T | undefined;
}

export async function execute(sql: string, params: any[] = []): Promise<void> {
  if (isPostgres()) {
    const pool = await getPgPool();
    await pool.query(toPgSql(sql), params);
    return;
  }
  getSqliteDb().prepare(sql).run(...params);
}
