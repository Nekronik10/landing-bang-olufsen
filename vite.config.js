import { defineConfig } from 'vite';
import vituum from 'vituum';
import pug from '@vituum/vite-plugin-pug';

export default defineConfig(({ command }) => ({
  base: command === 'build' ? './' : '/',
  publicDir: 'public',
  plugins: [
    vituum({
      imports: { paths: [] },
      pages: {
        dir: './src/pages',
        root: './src',
        normalizeBasePath: true,
      },
    }),
    pug({
      root: './src',

      options: { doctype: 'html' },
    }),
  ],
  build: {
    outDir: 'dist',
    emptyOutDir: true,

    modulePreload: { polyfill: false },
  },
}));
