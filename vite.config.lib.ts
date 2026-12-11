// Builds the npm package into dist/. Storybook and the tests use vite.config.ts.
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

const root = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(root, 'src');

// Component CSS stays as separate files next to each component's JS, and the
// JS keeps its `import './x.css'`, so the app's bundler only loads the CSS of
// the components it uses.
function copyComponentCss(): Plugin {
  return {
    name: 'tritium-copy-component-css',
    generateBundle() {
      const dir = path.join(src, 'components');
      for (const file of readdirSync(dir, { recursive: true, encoding: 'utf8' })) {
        if (!file.endsWith('.css')) continue;
        this.emitFile({
          type: 'asset',
          fileName: path.posix.join('components', file.split(path.sep).join('/')),
          source: readFileSync(path.join(dir, file)),
        });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), copyComponentCss()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    copyPublicDir: false,
    sourcemap: true,
    lib: {
      entry: path.join(src, 'index.ts'),
      formats: ['es'],
    },
    rollupOptions: {
      // Packages are peer dependencies, and CSS files are copied as they are.
      external: (id) => id.endsWith('.css') || !(id.startsWith('.') || path.isAbsolute(id)),
      output: {
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].js',
        // Components use hooks and browser APIs. Marking every file as client
        // code lets React Server Components frameworks (Next.js App Router)
        // render them from server components.
        banner: "'use client';",
      },
    },
  },
});
