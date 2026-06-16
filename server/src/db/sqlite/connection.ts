import Database from 'better-sqlite3';
import { mkdirSync } from 'fs';
import { dirname, isAbsolute, resolve } from 'path';
import { PROJECT_ROOT, SQLITE_DB_PATH } from '../../config';

let _db: Database.Database | null = null;

export function getConnection(): Database.Database {
  if (!_db) {
    const dbPath = isAbsolute(SQLITE_DB_PATH)
      ? SQLITE_DB_PATH
      : resolve(PROJECT_ROOT, SQLITE_DB_PATH);

    mkdirSync(dirname(dbPath), { recursive: true });
    console.log(`Opening SQLite database at: ${dbPath}`);
    _db = new Database(dbPath);
    _db.pragma('journal_mode = WAL');
    _db.pragma('busy_timeout = 5000');
  }
  return _db;
}
