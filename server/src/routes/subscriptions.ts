import { Router, Request, Response, NextFunction } from 'express';
import { getSubscriptionRepo } from '../db';
import { RSSHUB_DOMAIN } from '../config';
import {
  CreateSubscriptionInput,
  Subscription,
  UpdateSubscriptionInput,
} from '../types';

const router = Router();
type SubscriptionType = CreateSubscriptionInput['subscription_type'];
type SubscriptionWithResolvedUrl = Subscription & { resolved_url: string };

function parseRouteId(value: string | string[] | undefined): number | null {
  const raw = Array.isArray(value) ? value[0] : value;

  if (!raw) {
    return null;
  }

  const id = Number.parseInt(raw, 10);
  return Number.isNaN(id) ? null : id;
}

function isSubscriptionType(value: unknown): value is SubscriptionType {
  return value === 'rsshub' || value === 'raw';
}

function resolveUrl(sub: { url: string; subscription_type: string }): string {
  if (sub.subscription_type === 'rsshub') {
    return `${RSSHUB_DOMAIN}${sub.url}`;
  }
  return sub.url;
}

function addResolvedUrl(sub: Subscription): SubscriptionWithResolvedUrl {
  return { ...sub, resolved_url: resolveUrl(sub) };
}

// GET /api/subscriptions
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { category, type } = req.query;
    const repo = getSubscriptionRepo();
    const subs = await repo.getAll({
      category: category as string | undefined,
      subscription_type: type as string | undefined,
    });
    res.json(subs.map(addResolvedUrl));
  } catch (err) {
    next(err);
  }
});

// GET /api/subscriptions/:id
router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseRouteId(req.params.id);
    if (id === null) {
      res.status(400).json({ error: 'Invalid id' });
      return;
    }
    const repo = getSubscriptionRepo();
    const sub = await repo.getById(id);
    if (!sub) {
      res.status(404).json({ error: 'Subscription not found' });
      return;
    }
    res.json(addResolvedUrl(sub));
  } catch (err) {
    next(err);
  }
});

// POST /api/subscriptions
router.post('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { url, title, subscription_type, category } = req.body;

    if (!url || !title || !subscription_type) {
      res
        .status(400)
        .json({ error: 'url, title, and subscription_type are required' });
      return;
    }

    if (!isSubscriptionType(subscription_type)) {
      res
        .status(400)
        .json({ error: 'subscription_type must be "rsshub" or "raw"' });
      return;
    }

    const repo = getSubscriptionRepo();
    const sub = await repo.create({
      url,
      title,
      subscription_type,
      category,
    } satisfies CreateSubscriptionInput);
    res.status(201).json(addResolvedUrl(sub));
  } catch (err: any) {
    if (err.message?.includes('UNIQUE constraint failed')) {
      res.status(409).json({ error: 'URL already subscribed' });
      return;
    }
    next(err);
  }
});

// PUT /api/subscriptions/:id
router.put('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseRouteId(req.params.id);
    if (id === null) {
      res.status(400).json({ error: 'Invalid id' });
      return;
    }

    const { url, title, subscription_type, category } = req.body;

    if (
      subscription_type !== undefined &&
      !isSubscriptionType(subscription_type)
    ) {
      res
        .status(400)
        .json({ error: 'subscription_type must be "rsshub" or "raw"' });
      return;
    }

    const repo = getSubscriptionRepo();
    const sub = await repo.update(id, {
      url,
      title,
      subscription_type,
      category,
    } satisfies UpdateSubscriptionInput);

    if (!sub) {
      res.status(404).json({ error: 'Subscription not found' });
      return;
    }

    res.json(addResolvedUrl(sub));
  } catch (err: any) {
    if (err.message?.includes('UNIQUE constraint failed')) {
      res.status(409).json({ error: 'URL already subscribed' });
      return;
    }
    next(err);
  }
});

// DELETE /api/subscriptions/:id
router.delete(
  '/:id',
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = parseRouteId(req.params.id);
      if (id === null) {
        res.status(400).json({ error: 'Invalid id' });
        return;
      }

      const repo = getSubscriptionRepo();
      const deleted = await repo.delete(id);

      if (!deleted) {
        res.status(404).json({ error: 'Subscription not found' });
        return;
      }

      res.json({ deleted: true });
    } catch (err) {
      next(err);
    }
  },
);

// POST /api/subscriptions/:id/fetch
router.post(
  '/:id/fetch',
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = parseRouteId(req.params.id);
      if (id === null) {
        res.status(400).json({ error: 'Invalid id' });
        return;
      }

      const repo = getSubscriptionRepo();
      const sub = await repo.updateLastFetched(id);

      if (!sub) {
        res.status(404).json({ error: 'Subscription not found' });
        return;
      }

      res.json(addResolvedUrl(sub));
    } catch (err) {
      next(err);
    }
  },
);

export default router;
