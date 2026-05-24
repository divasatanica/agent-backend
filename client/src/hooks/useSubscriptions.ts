import { useReducer, useCallback, useEffect } from 'react';
import type { Subscription } from '../types';
import * as api from '../api/subscriptions';

interface State {
  subscriptions: Subscription[];
  loading: boolean;
  error: string | null;
}

type Action =
  | { type: 'loading' }
  | { type: 'loaded'; subscriptions: Subscription[] }
  | { type: 'error'; error: string }
  | { type: 'removed'; id: number };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'loading':
      return { ...state, loading: true, error: null };
    case 'loaded':
      return { subscriptions: action.subscriptions, loading: false, error: null };
    case 'error':
      return { ...state, loading: false, error: action.error };
    case 'removed':
      return {
        ...state,
        subscriptions: state.subscriptions.filter((s) => s.id !== action.id),
      };
    default:
      return state;
  }
}

export function useSubscriptions() {
  const [state, dispatch] = useReducer(reducer, {
    subscriptions: [],
    loading: false,
    error: null,
  });

  const load = useCallback(async () => {
    dispatch({ type: 'loading' });
    try {
      const subs = await api.fetchSubscriptions();
      dispatch({ type: 'loaded', subscriptions: subs });
    } catch (err: any) {
      dispatch({ type: 'error', error: err.message });
    }
  }, []);

  const remove = useCallback(async (id: number) => {
    await api.deleteSubscription(id);
    dispatch({ type: 'removed', id });
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { ...state, load, remove };
}
