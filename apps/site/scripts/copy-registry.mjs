// Copies the library's built shadcn registry into public/r, so the static export serves it at /r/.
// public/r is recreated each time, so a component that was removed doesn't stay downloadable.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.resolve(siteDir, '../../packages/tritium/dist/r');
const target = path.join(siteDir, 'public/r');

if (!fs.existsSync(path.join(source, 'registry.json'))) {
  console.error(`No registry at ${source}. Build the library first: npm run build -w @bezel-labs/tritium`);
  process.exit(1);
}
fs.rmSync(target, { recursive: true, force: true });
fs.cpSync(source, target, { recursive: true });
console.log(`Copied ${fs.readdirSync(target).length} registry files to public/r.`);
