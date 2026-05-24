export interface Subscription {
  id: number;
  url: string;
  title: string;
  category: string;
  subscription_type: string;
  last_fetched: string | null;
  created_at: string;
}

export interface CreateSubscriptionInput {
  url: string;
  title: string;
  subscription_type: 'rsshub' | 'raw';
  category?: string;
}

export interface UpdateSubscriptionInput {
  url?: string;
  title?: string;
  subscription_type?: 'rsshub' | 'raw';
  category?: string;
}
