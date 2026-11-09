import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const clientDist = path.resolve(__dirname, '..', 'client', 'dist');

export function hasClientBuild() {
  return fs.existsSync(path.join(clientDist, 'index.html'));
}

export function mountClient(app) {
  if (!hasClientBuild()) {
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
    return;
  }

  app.use(express.static(clientDist));
  app.get('*', (req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}
