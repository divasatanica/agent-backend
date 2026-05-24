import Database from 'better-sqlite3';
import { ISubscriptionRepository } from '../interfaces';
import {
  Subscription,
  CreateSubscriptionInput,
  UpdateSubscriptionInput,
} from '../../types';

export class SqliteSubscriptionRepository implements ISubscriptionRepository {
  private db: Database.Database;

  constructor(db: Database.Database) {
    this.db = db;
  }

  async getAll(filters?: {
    category?: string;
    subscription_type?: string;
  }): Promise<Subscription[]> {
    let sql = 'SELECT * FROM subscriptions WHERE 1=1';
    const params: unknown[] = [];

    if (filters?.category) {
      sql += ' AND category = ?';
      params.push(filters.category);
    }
    if (filters?.subscription_type) {
      sql += ' AND subscription_type = ?';
      params.push(filters.subscription_type);
    }

    sql += ' ORDER BY created_at DESC';
    const stmt = this.db.prepare(sql);
    return stmt.all(...params) as Subscription[];
  }

  async getById(id: number): Promise<Subscription | null> {
    const stmt = this.db.prepare('SELECT * FROM subscriptions WHERE id = ?');
    const row = stmt.get(id) as Subscription | undefined;
    return row ?? null;
  }

  async create(input: CreateSubscriptionInput): Promise<Subscription> {
    const stmt = this.db.prepare(
      'INSERT INTO subscriptions (url, title, subscription_type, category) VALUES (?, ?, ?, ?)',
    );
    const result = stmt.run(
      input.url,
      input.title,
      input.subscription_type,
      input.category ?? 'General',
    );
    const created = this.db
      .prepare('SELECT * FROM subscriptions WHERE id = ?')
      .get(result.lastInsertRowid) as Subscription;
    return created;
  }

  async update(
    id: number,
    input: UpdateSubscriptionInput,
  ): Promise<Subscription | null> {
    const existing = await this.getById(id);
    if (!existing) return null;

    const url = input.url ?? existing.url;
    const title = input.title ?? existing.title;
    const subscription_type =
      input.subscription_type ?? existing.subscription_type;
    const category = input.category ?? existing.category;

    const stmt = this.db.prepare(
      'UPDATE subscriptions SET url = ?, title = ?, subscription_type = ?, category = ? WHERE id = ?',
    );
    stmt.run(url, title, subscription_type, category, id);

    return this.getById(id);
  }

  async delete(id: number): Promise<boolean> {
    const stmt = this.db.prepare('DELETE FROM subscriptions WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  }

  async updateLastFetched(id: number): Promise<Subscription | null> {
    const existing = await this.getById(id);
    if (!existing) return null;

    const stmt = this.db.prepare(
      'UPDATE subscriptions SET last_fetched = ? WHERE id = ?',
    );
    stmt.run(new Date().toISOString(), id);

    return this.getById(id);
  }
}
