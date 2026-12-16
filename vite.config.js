import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: `${root}index.html`,
        whyKhotel: `${root}why-khotel.html`
      }
    }
  }
});
