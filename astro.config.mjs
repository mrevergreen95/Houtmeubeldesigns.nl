// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  srcDir: './demo', publicDir: './demo/assets',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
    resolve: { alias: {'@': fileURLToPath(new URL('./src', import.meta.url))} },
  },
});
