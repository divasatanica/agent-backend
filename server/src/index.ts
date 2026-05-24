import { createApp } from './app';
import { PORT } from './config';

const app = createApp();

app.listen(PORT, () => {
  console.log(`[Server] Listening on http://localhost:${PORT}`);
});
