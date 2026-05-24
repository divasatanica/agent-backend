import { api } from './client';
import type {
  Subscription,
  CreateSubscriptionInput,
  UpdateSubscriptionInput,
} from '../types';

export async function fetchSubscriptions(params?: {
  category?: string;
  type?: string;
}): Promise<Subscription[]> {
  const searchParams = new URLSearchParams();
  if (params?.category) searchParams.set('category', params.category);
  if (params?.type) searchParams.set('type', params.type);
  const qs = searchParams.toString();
  return api.get<Subscription[]>(`/subscriptions${qs ? `?${qs}` : ''}`);
}

export async function fetchSubscription(
  id: number,
): Promise<Subscription> {
  return api.get<Subscription>(`/subscriptions/${id}`);
}

export async function createSubscription(
  input: CreateSubscriptionInput,
): Promise<Subscription> {
  return api.post<Subscription>('/subscriptions', input);
}

export async function updateSubscription(
  id: number,
  input: UpdateSubscriptionInput,
): Promise<Subscription> {
  return api.put<Subscription>(`/subscriptions/${id}`, input);
}

export async function deleteSubscription(id: number): Promise<void> {
  return api.delete(`/subscriptions/${id}`);
}
