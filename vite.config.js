import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        home: `${root}index.html`,
        whyKhotel: `${root}why-khotel.html`,
        mironVillas: `${root}homes/miron/villas/index.html`,
        mironVillaTemplate: `${root}homes/miron/villas/property-template/index.html`
      }
    }
  }
});
