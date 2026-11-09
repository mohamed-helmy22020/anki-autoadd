import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { config } from './config.js';
import { api } from './routes/api.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDist = path.resolve(__dirname, '..', 'client', 'dist');

const app = express();

app.disable('x-powered-by');
app.use(express.json({ limit: '100kb' }));

app.use('/api', api);

const hasClientBuild = fs.existsSync(path.join(clientDist, 'index.html'));

if (hasClientBuild) {
  app.use(express.static(clientDist));
  app.get('*', (req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res
      .status(503)
      .type('text/plain')
      .send(
        'Client build not found.\n\n' +
          'For development run `npm run dev` (React on http://localhost:3000).\n' +
          'For production run `npm run build` and then `npm start`.',
      );
  });
}

// Central error handler. Keep upstream messages intact: they are written for
// humans and make a missing LibreTranslate / Anki-Connect obvious.
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);

  const status = Number.isInteger(error.status) ? error.status : 500;
  const message =
    status >= 500 && !error.status
      ? 'Unexpected server error.'
      : error.message || 'Unexpected server error.';

  if (status >= 500) {
    console.error(`[${req.method} ${req.originalUrl}]`, error);
  }

  res.status(status).json({
    error: message,
    ...(error.details ? { details: error.details } : {}),
  });
});

app.listen(config.port, () => {
  console.log(`Anki Autoadd API listening on http://localhost:${config.port}`);
  console.log(`  LibreTranslate: ${config.libreTranslate.url}`);
  console.log(`  Anki-Connect:   ${config.ankiConnect.url}/api/v1`);
  console.log(
    hasClientBuild
      ? `  Serving client build from ${clientDist}`
      : '  No client build found. Use `npm run dev` or run `npm run build`.',
  );
});
