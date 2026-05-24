import {
  Subscription,
  CreateSubscriptionInput,
  UpdateSubscriptionInput,
} from '../../types';

export interface ISubscriptionRepository {
  getAll(filters?: {
    category?: string;
    subscription_type?: string;
  }): Promise<Subscription[]>;
  getById(id: number): Promise<Subscription | null>;
  create(input: CreateSubscriptionInput): Promise<Subscription>;
  update(
    id: number,
    input: UpdateSubscriptionInput,
  ): Promise<Subscription | null>;
  delete(id: number): Promise<boolean>;
  updateLastFetched(id: number): Promise<Subscription | null>;
}
