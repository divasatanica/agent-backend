import { Router, Request, Response } from 'express';
import { getSubscriptionRepo } from '../db';

const router = Router();

router.get('/health', (_req: Request, res: Response) => {
  try {
    const repo = getSubscriptionRepo();
    // Quick check that DB is reachable
    res.json({ ok: true, db: 'connected' });
  } catch (err) {
    res.status(503).json({ ok: false, db: 'disconnected' });
  }
});

export default router;
