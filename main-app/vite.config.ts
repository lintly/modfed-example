import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';
import { SHARED_DEPENDENCIES } from './mf.shared';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const appOrigin = env.VITE_APP_ORIGIN || 'http://localhost:3000';
  const operatorUrl = env.VITE_REMOTE_OPERATOR_URL || 'http://localhost:3001';
  const diagnosticsUrl = env.VITE_REMOTE_DIAGNOSTICS_URL || 'http://localhost:3002';

  return {
    base: '/',
    server: {
      port: 3000,
      strictPort: true,
      cors: true,
      origin: appOrigin,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
        'Access-Control-Allow-Headers': '*',
      },
    },
    preview: {
      port: 3000,
      strictPort: true,
      cors: true,
    },
    build: {
      target: 'esnext',
      cssCodeSplit: false,
    },
    plugins: [
      react(),
      federation({
        name: 'main_app',
        filename: 'remoteEntry.js',
        dts: false,
        remotes: {
          operator_app: {
            type: 'module',
            name: 'operator_app',
            entry: `${operatorUrl.replace(/\/+$/, '')}/remoteEntry.js`,
          },
          diagnostics_app: {
            type: 'module',
            name: 'diagnostics_app',
            entry: `${diagnosticsUrl.replace(/\/+$/, '')}/remoteEntry.js`,
          },
        },
        shared: SHARED_DEPENDENCIES,
      }),
    ],
  };
});
