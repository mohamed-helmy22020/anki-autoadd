import { Router } from 'express';
import { config } from '../config/index.js';

export const configRouter = Router();

configRouter.get('/', (req, res) => {
  res.json({
    defaults: {
      ...config.defaults,
      // The client stores tags as one comma-separated string.
      tags: config.defaults.tags.join(', '),
    },
  });
});
