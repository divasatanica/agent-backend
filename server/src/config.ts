import dotenv from 'dotenv';
import { existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
export const PROJECT_ROOT = resolve(__dirname, '../..');

const envFile =
  process.env.NODE_ENV === 'production' ? '.env.production' : '.env';
const envPath = resolve(PROJECT_ROOT, envFile);

if (existsSync(envPath)) {
  dotenv.config({ path: envPath, override: true });
}

export const PORT = parseInt(process.env.PORT || '3001', 10);
export const SQLITE_DB_PATH =
  process.env.SQLITE_DB_PATH ||
  (process.env.NODE_ENV === 'production'
    ? '/data/tg-bot.db'
    : '../my-tg-agent/tg-bot.db');
export const RSSHUB_DOMAIN = process.env.RSSHUB_DOMAIN || 'http://localhost:1200';
