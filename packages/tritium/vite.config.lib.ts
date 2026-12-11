// Builds the npm package into dist/. Storybook and its tests live in apps/storybook.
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
  const dir = path.join(src, 'components');
  const cssFiles = () =>
    readdirSync(dir, { recursive: true, encoding: 'utf8' }).filter((file) => file.endsWith('.css'));
  return {
    name: 'tritium-copy-component-css',
    // The CSS is copied, not bundled, so watch mode (npm run dev) has to be told to watch it.
    buildStart() {
      for (const file of cssFiles()) this.addWatchFile(path.join(dir, file));
    },
    generateBundle() {
      for (const file of cssFiles()) {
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
    // Watch mode (npm run dev) keeps the .d.ts files and variables.css from the full build.
    emptyOutDir: !process.argv.includes('--watch'),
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
        // Components use hooks and browser APIs. Marking their files as client
        // code lets React Server Components frameworks (Next.js App Router)
        // render them from server components. The entry and the generated token
        // data (CONTEXTS, FONTS) stay plain modules, so server code can read them.
        banner: (chunk) => (chunk.fileName.startsWith('components/') ? "'use client';" : ''),
      },
    },
  },
});
