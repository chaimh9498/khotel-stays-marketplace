import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import { existsSync, readdirSync } from 'node:fs';

const root = fileURLToPath(new URL('.', import.meta.url));
const directoryInputs = (directory, prefix) => {
  const absolute = `${root}${directory}`;
  if (!existsSync(absolute)) return {};
  return Object.fromEntries(readdirSync(absolute, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(`${absolute}/${entry.name}/index.html`))
    .map((entry) => [`${prefix}-${entry.name}`, `${absolute}/${entry.name}/index.html`]));
};

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        home: `${root}index.html`,
        whyKhotel: `${root}why-khotel.html`,
        mironVillas: `${root}homes/miron/villas/index.html`,
        mironVillaTemplate: `${root}homes/miron/villas/property-template/index.html`,
        ...directoryInputs('properties', 'property'),
        ...directoryInputs('stays', 'destination')
      }
    }
  }
});
