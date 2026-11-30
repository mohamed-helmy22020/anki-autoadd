import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { defineConfig } from 'wxt';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
dotenv.config({ path: path.join(rootDir, '.env') });

const appServerUrl = process.env.APP_SERVER_URL || 'http://localhost:5011';
const appServerOrigin = new URL(appServerUrl).origin;

export default defineConfig({
  modules: ['@wxt-dev/module-react'],
  manifest: {
    name: 'Anki Autoadd',
    version: '1.0.0',
    permissions: ['storage', 'contextMenus'],
    host_permissions: [`${appServerOrigin}/*`],
  },
  vite: () => ({
    define: {
      __APP_SERVER_URL__: JSON.stringify(appServerUrl),
    },
  }),
});
