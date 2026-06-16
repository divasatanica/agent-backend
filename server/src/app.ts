import express from 'express';
import cors from 'cors';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import healthRouter from './routes/health';
import subscriptionsRouter from './routes/subscriptions';
import { requestLogger } from './middleware/request-logger';
import { errorHandler } from './middleware/error-handler';

const __dirname = dirname(fileURLToPath(import.meta.url));
const isProduction = process.env.NODE_ENV === 'production';

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use(requestLogger());

  app.use('/api', healthRouter);
  app.use('/api/subscriptions', subscriptionsRouter);

  // In production, serve the built client
  if (isProduction) {
    const clientDist = resolve(__dirname, '../../client/dist');
    app.use(express.static(clientDist));
    // SPA fallback: all non-API routes serve index.html
    app.get('/{*path}', (_req, res) => {
      res.sendFile(resolve(clientDist, 'index.html'));
    });
  }

  app.use(errorHandler);

  return app;
}
