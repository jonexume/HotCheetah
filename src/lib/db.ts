import Database from "better-sqlite3";
import path from "path";

const DB_PATH = path.join(process.cwd(), "data", "hotcheetah.db");

let db: Database.Database;

export function getDb(): Database.Database {
  if (!db) {
    const fs = require("fs");
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    db = new Database(DB_PATH);
    db.pragma("journal_mode = WAL");
    db.pragma("foreign_keys = ON");
  }
  return db;
}

export function initializeDb() {
  const db = getDb();
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY, name TEXT, email TEXT UNIQUE NOT NULL, phone TEXT,
      password_hash TEXT, image TEXT, role TEXT DEFAULT 'user',
      preference_category TEXT, created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS addresses (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL, label TEXT DEFAULT 'Home',
      line1 TEXT NOT NULL, line2 TEXT, city TEXT NOT NULL, state TEXT NOT NULL,
      zip TEXT NOT NULL, country TEXT DEFAULT 'US', is_default INTEGER DEFAULT 0,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
    CREATE TABLE IF NOT EXISTS product_tiers (
      id TEXT PRIMARY KEY, name TEXT UNIQUE NOT NULL, slug TEXT UNIQUE NOT NULL,
      description TEXT NOT NULL, price_range TEXT NOT NULL, features TEXT NOT NULL,
      sort_order INTEGER DEFAULT 0, is_active INTEGER DEFAULT 1
    );
    CREATE TABLE IF NOT EXISTS chassis (
      id TEXT PRIMARY KEY, name TEXT NOT NULL, slug TEXT UNIQUE NOT NULL,
      description TEXT NOT NULL, image TEXT, tier_id TEXT NOT NULL,
      category TEXT NOT NULL, size TEXT NOT NULL, is_available INTEGER DEFAULT 1,
      is_premium INTEGER DEFAULT 0, sort_order INTEGER DEFAULT 0,
      FOREIGN KEY (tier_id) REFERENCES product_tiers(id)
    );
    CREATE TABLE IF NOT EXISTS animal_options (
      id TEXT PRIMARY KEY, name TEXT NOT NULL, slug TEXT UNIQUE NOT NULL,
      category TEXT NOT NULL, sub_category TEXT NOT NULL, description TEXT NOT NULL,
      image TEXT, rarity TEXT DEFAULT 'common', is_available INTEGER DEFAULT 1,
      is_premium INTEGER DEFAULT 0, sort_order INTEGER DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS build_configurations (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL, tier_id TEXT NOT NULL,
      chassis_id TEXT, animal_id TEXT, name TEXT DEFAULT 'Untitled Build',
      status TEXT DEFAULT 'draft', speech TEXT, build_type TEXT,
      body_movement TEXT, exterior_finish TEXT, personality TEXT,
      sound_profile TEXT, intelligence TEXT, autonomy TEXT, safety_mode TEXT,
      signature_upgrade TEXT, total_estimate TEXT, progress INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (tier_id) REFERENCES product_tiers(id),
      FOREIGN KEY (chassis_id) REFERENCES chassis(id),
      FOREIGN KEY (animal_id) REFERENCES animal_options(id)
    );
    CREATE TABLE IF NOT EXISTS membership_plans (
      id TEXT PRIMARY KEY, name TEXT UNIQUE NOT NULL, slug TEXT UNIQUE NOT NULL,
      description TEXT NOT NULL, price TEXT NOT NULL, interval TEXT DEFAULT 'monthly',
      features TEXT NOT NULL, tier TEXT DEFAULT 'standard', is_active INTEGER DEFAULT 1,
      sort_order INTEGER DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS user_subscriptions (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL, plan_id TEXT NOT NULL,
      status TEXT DEFAULT 'active', start_date TEXT DEFAULT (datetime('now')),
      end_date TEXT, created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (plan_id) REFERENCES membership_plans(id)
    );
    CREATE TABLE IF NOT EXISTS concierge_requests (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL, build_id TEXT, type TEXT NOT NULL,
      status TEXT DEFAULT 'pending', notes TEXT,
      created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (build_id) REFERENCES build_configurations(id)
    );
    CREATE TABLE IF NOT EXISTS feature_packages (
      id TEXT PRIMARY KEY, name TEXT NOT NULL, slug TEXT UNIQUE NOT NULL,
      description TEXT NOT NULL, category TEXT NOT NULL, price TEXT,
      tier TEXT DEFAULT 'all', is_available INTEGER DEFAULT 1, sort_order INTEGER DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS favorites (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL, animal_id TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (animal_id) REFERENCES animal_options(id),
      UNIQUE(user_id, animal_id)
    );
  `);
  return db;
}

export function generateId(): string {
  return crypto.randomUUID();
}
