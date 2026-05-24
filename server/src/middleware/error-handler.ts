import type { Request, Response, NextFunction } from 'express';

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  console.error('[Error]', err.message);
  const status =
    'status' in err && typeof (err as any).status === 'number'
      ? (err as any).status
      : 500;
  res.status(status).json({
    error: err.message || 'Internal Server Error',
  });
}
