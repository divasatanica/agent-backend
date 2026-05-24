import { getConnection } from './sqlite/connection';
import { SqliteSubscriptionRepository } from './sqlite/subscription.repo';
import { runMigrations } from './sqlite/migrate';
import { ISubscriptionRepository } from './interfaces';

let _repo: ISubscriptionRepository | null = null;

export function getSubscriptionRepo(): ISubscriptionRepository {
  if (!_repo) {
    const db = getConnection();
    runMigrations(db);
    _repo = new SqliteSubscriptionRepository(db);
  }
  return _repo;
}
