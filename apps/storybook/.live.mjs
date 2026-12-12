import { chromium } from 'playwright';
const B = 'https://deploy-preview-14--tritium-lib.netlify.app';
const b = await chromium.launch();
for (const path of ['/', '/storybook?path=/docs/foundations-colors--docs', '/storybook/?path=/docs/components-button--docs']) {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const failed = []; p.on('response', (r) => r.status() >= 400 && failed.push(`${r.status()} ${new URL(r.url()).pathname}`));
  await p.goto(B + path, { waitUntil: 'networkidle' });
  await p.waitForTimeout(4000);
  let what;
  if (path === '/') what = 'title: ' + (await p.title()) + ' | wordmark: ' + (await p.locator('.hero__wordmark').count());
  else {
    const heading = await p.frameLocator('#storybook-preview-iframe').locator('.sbdocs-title, h1:visible').first().innerText().catch(() => 'none');
    what = 'sidebar: ' + (await p.locator('#storybook-explorer-tree').count()) + ' | docs heading: ' + heading;
  }
  console.log(path, '|', what, '| failed:', failed.slice(0, 3).join(', ') || 'none');
  await p.close();
}
await b.close();
