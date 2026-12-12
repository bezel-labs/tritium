// Copies Storybook's static build into the site's export, so it is served at /storybook/.
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const BASE = '/storybook/';
const from = fileURLToPath(new URL('../../storybook/storybook-static', import.meta.url));
const to = fileURLToPath(new URL('../out/storybook', import.meta.url));

if (!existsSync(from)) {
  console.error('Storybook is not built. Run the build through Turbo, which builds @tritium/storybook first.');
  process.exit(1);
}
rmSync(to, { recursive: true, force: true });
cpSync(from, to, { recursive: true });

// Storybook links its assets relative to the page (./sb-manager/...). Hosts serve /storybook and
// /storybook/ alike, and without the slash those paths would resolve from the site root. A base
// URL pins them under /storybook/ either way. A page has one <base>: iframe.html already sets
// target="_parent", so that tag gains the href; index.html gets a new one ahead of any asset.
function pinBase(file) {
  const path = `${to}/${file}`;
  let html = readFileSync(path, 'utf8');
  if (/<base\b[^>]*\bhref=/.test(html)) return;
  html = /<base\b/.test(html)
    ? html.replace(/<base\b/, `<base href="${BASE}"`)
    : html.replace(/<head>/, `<head>\n    <base href="${BASE}" />`);
  writeFileSync(path, html);
}
pinBase('index.html');
pinBase('iframe.html');

console.log('Storybook copied to out/storybook');
