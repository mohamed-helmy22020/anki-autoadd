import { defineConfig } from 'wxt';

export default defineConfig({
  modules: ['@wxt-dev/module-react'],
  manifest: {
    name: 'Anki Autoadd',
    version: '1.0.0',
    permissions: ['storage', 'contextMenus'],
    host_permissions: [
      'http://localhost:3001/*',
      'http://127.0.0.1:3001/*',
    ],
  },
});
