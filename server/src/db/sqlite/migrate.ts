import { Database } from 'bun:sqlite';

export function runMigrations(db: Database): void {
  // Ensure the subscriptions table exists (idempotent)
  db.exec(`
    CREATE TABLE IF NOT EXISTS subscriptions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      url TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      category TEXT,
      last_fetched DATETIME,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Fix: add subscription_type column if missing
  // my-tg-agent's DDL omits this but addSubscription() writes to it
  const cols = db.query('PRAGMA table_info(subscriptions)').all() as Array<{
    cid: number;
    name: string;
    type: string;
  }>;
  const hasSubscriptionType = cols.some((c) => c.name === 'subscription_type');

  if (!hasSubscriptionType) {
    db.exec(
      "ALTER TABLE subscriptions ADD COLUMN subscription_type TEXT DEFAULT 'raw'",
    );
  }
}
