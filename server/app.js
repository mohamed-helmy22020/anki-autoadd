import express from 'express';
import { errorHandler } from './errors.js';
import { api } from './routes/index.js';
import { mountClient } from './static.js';

export function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.use(express.json({ limit: '100kb' }));
  app.use('/api', api);
  mountClient(app);
  app.use(errorHandler);

  return app;
}
