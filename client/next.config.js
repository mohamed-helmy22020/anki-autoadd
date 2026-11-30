import path from 'node:path';
import { fileURLToPath } from 'node:url';
import nextEnv from '@next/env';

const { loadEnvConfig } = nextEnv;
const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
loadEnvConfig(rootDir);

const appServerUrl = process.env.APP_SERVER_URL || 'http://localhost:5011';

/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  transpilePackages: ['shared'],
  env: {
    APP_SERVER_URL: appServerUrl,
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${appServerUrl.replace(/\/+$/, '')}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
