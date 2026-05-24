export interface Subscription {
  id: number;
  url: string;
  title: string;
  category: string;
  subscription_type: 'rsshub' | 'raw';
  last_fetched: string | null;
  created_at: string;
  resolved_url: string;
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
