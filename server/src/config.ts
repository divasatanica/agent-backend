import dotenv from 'dotenv';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, '../../.env'), override: true });

export const PORT = parseInt(process.env.PORT || '3001', 10);
export const SQLITE_DB_PATH = process.env.SQLITE_DB_PATH || '../my-tg-agent/tg-bot.db';
export const RSSHUB_DOMAIN = process.env.RSSHUB_DOMAIN || 'http://localhost:1200';
