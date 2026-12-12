// Copies Storybook's static build into the site's export, so it is served at /storybook/.
import { cpSync, existsSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const from = fileURLToPath(new URL('../../storybook/storybook-static', import.meta.url));
const to = fileURLToPath(new URL('../out/storybook', import.meta.url));

if (!existsSync(from)) {
  console.error('Storybook is not built. Run the build through Turbo, which builds @tritium/storybook first.');
  process.exit(1);
}
rmSync(to, { recursive: true, force: true });
cpSync(from, to, { recursive: true });
console.log('Storybook copied to out/storybook');
