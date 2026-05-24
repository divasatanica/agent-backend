import Database from "better-sqlite3";
import { resolve } from "path";
import { SQLITE_DB_PATH } from "../../config";

let _db: Database.Database | null = null;

export function getConnection(): Database.Database {
  if (!_db) {
    const dbPath = resolve(process.cwd(), SQLITE_DB_PATH);

    console.log(`Opening SQLite database at: ${dbPath}`);
    _db = new Database(dbPath);
    _db.pragma("journal_mode = WAL");
    _db.pragma("busy_timeout = 5000");
  }
  return _db;
}
