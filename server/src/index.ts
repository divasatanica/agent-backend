import { createApp } from './app';
import { PORT } from './config';

const app = createApp();

const server = app.listen(PORT, () => {
  console.log(`[Server] Listening on http://localhost:${PORT}`);
});
server.ref?.();
// Bun's Node HTTP compatibility layer may let the process exit even with an open
// Express listener, so keep one timer referenced for container runtime stability.
const keepAliveTimer = setInterval(() => {}, 2 ** 30);

function shutdown(signal: string) {
  console.log(`[Server] Received ${signal}, shutting down`);
  clearInterval(keepAliveTimer);
  server.close(() => process.exit(0));
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
