import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';
import { SHARED_DEPENDENCIES } from './mf.shared';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const appOrigin = env.VITE_APP_ORIGIN || 'http://localhost:3001';

  return {
    base: `${appOrigin.replace(/\/+$/, '')}/`,
    server: {
      port: 3001,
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
      port: 3001,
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
        name: 'operator_app',
        filename: 'remoteEntry.js',
        dts: false,
        exposes: {
          './Operator': './src/components/Operator.tsx',
        },
        shared: SHARED_DEPENDENCIES,
      }),
    ],
  };
});
