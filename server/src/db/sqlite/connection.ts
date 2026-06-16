import { Database } from 'bun:sqlite';
import { mkdirSync } from 'fs';
import { dirname, isAbsolute, resolve } from 'path';
import { PROJECT_ROOT, SQLITE_DB_PATH } from '../../config';

let _db: Database | null = null;

export function getConnection(): Database {
  if (!_db) {
    const dbPath = isAbsolute(SQLITE_DB_PATH)
      ? SQLITE_DB_PATH
      : resolve(PROJECT_ROOT, SQLITE_DB_PATH);

    mkdirSync(dirname(dbPath), { recursive: true });
    console.log(`Opening SQLite database at: ${dbPath}`);
    _db = new Database(dbPath, { create: true });
    _db.exec('PRAGMA journal_mode = WAL;');
    _db.exec('PRAGMA busy_timeout = 5000;');
  }
  return _db;
}
