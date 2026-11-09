import { createApp } from './app.js';
import { config } from './config/index.js';
import { clientDist, hasClientBuild } from './static.js';

const app = createApp();

app.listen(config.port, () => {
  console.log(`Anki Autoadd API listening on http://localhost:${config.port}`);
  console.log(`  LibreTranslate: ${config.libreTranslate.url}`);
  console.log(`  Anki-Connect:   ${config.ankiConnect.url}/api/v1`);
  console.log(
    hasClientBuild()
      ? `  Serving client build from ${clientDist}`
      : '  No client build found. Use `npm run dev` or run `npm run build`.',
  );
});
