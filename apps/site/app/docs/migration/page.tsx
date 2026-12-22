import type { Metadata } from 'next';
import Link from 'next/link';
import { CodePanel, CodeTabs } from '@/components/code-panel';
import { DocAlert, NextSteps } from '@/components/doc-blocks';
import { DocPage } from '@/components/doc-page';
import { DocTable } from '@/components/doc-table';
import { Step, Steps } from '@/components/doc-steps';
import { highlight } from '@/lib/highlight';
import { addCommands, registryMeta } from '@/lib/registry';

export const metadata: Metadata = { title: 'Migrating from npm' };

const IMPORTS_BEFORE = `import { Button, Toaster, toast } from '@bezel-labs/tritium';`;
const IMPORTS_AFTER = `import { Button } from '@/components/tritium/button/button';
import { Toaster } from '@/components/tritium/toast/toast';
import { toast } from '@/components/tritium/toast/toast-queue';`;
const TOKENS_BEFORE = `import '@bezel-labs/tritium/variables.css';
import tokens from '@bezel-labs/tritium/design-tokens.json';`;
const TOKENS_AFTER = `import '@/components/tritium/bezel/variables.css';
import tokens from '@/components/tritium/design-tokens.json';`;
const STYLES = `/* 0.4: global class names */
.tritium-kbd { font-weight: 600; }
.tritium-button--outline { border-radius: 999px; }

/* Now: data attributes, which every component and part carries */
[data-slot='kbd'] { font-weight: 600; }
[data-slot='button'][data-variant='outline'] { border-radius: 999px; }`;
const REMOVE = [
  { id: 'npm', label: 'npm', code: 'npm uninstall @bezel-labs/tritium' },
  { id: 'pnpm', label: 'pnpm', code: 'pnpm remove @bezel-labs/tritium' },
  { id: 'yarn', label: 'yarn', code: 'yarn remove @bezel-labs/tritium' },
  { id: 'bun', label: 'bun', code: 'bun remove @bezel-labs/tritium' },
];

export default async function MigrationPage() {
  const { importRoot, migration } = registryMeta();

  // One row per module: the old exports it holds, its new import path and the item that installs it.
  const modules = new Map<string, { item: string; symbols: string[] }>();
  for (const entry of migration.moved) {
    const row = modules.get(entry.module) ?? { item: entry.item, symbols: [] };
    row.symbols.push(entry.typeOnly ? `type ${entry.symbol}` : entry.symbol);
    modules.set(entry.module, row);
  }
  const rows = [...modules].sort(([a], [b]) => a.localeCompare(b));

  const [add, importsBefore, importsAfter, tokensAdd, tokensBefore, tokensAfter, styles, remove] = await Promise.all([
    Promise.all(addCommands(['button', 'toast']).map(async (tab) => ({ ...tab, html: await highlight(tab.code, 'bash') }))),
    highlight(IMPORTS_BEFORE),
    highlight(IMPORTS_AFTER),
    Promise.all(addCommands(['tokens']).map(async (tab) => ({ ...tab, html: await highlight(tab.code, 'bash') }))),
    highlight(TOKENS_BEFORE),
    highlight(TOKENS_AFTER),
    highlight(STYLES, 'css'),
    Promise.all(REMOVE.map(async (tab) => ({ ...tab, html: await highlight(tab.code, 'bash') }))),
  ]);

  return (
    <DocPage
      toc={[
        { id: 'install-with-shadcn', label: 'Install with shadcn' },
        { id: 'replace-the-token-files', label: 'Replace the token files' },
        { id: 'remove-the-package', label: 'Remove the package' },
        { id: 'styling-overrides', label: 'Styling overrides' },
        { id: 'where-each-export-went', label: 'Where each export went' },
        { id: 'next-steps', label: 'Next steps' },
      ]}
    >
      <header className="doc-header">
        <h1>Migrating from npm</h1>
        <p className="doc-lead">
          Tritium is no longer published as <code>@bezel-labs/tritium</code>. Components now install with the shadcn
          CLI, as source you own.
        </p>
        <p className="doc-header__detail">
          The last npm release, {migration.baselineVersion}, stays available, so existing installs keep building. You
          can move over one component at a time, with the package and installed components side by side until the last
          import is gone, as long as parts that work together move together.
        </p>
      </header>

      <Steps>
        <Step id="install-with-shadcn" title="Install with shadcn">
          <p>
            <Link href="/docs/installation">Set up the registry</Link>, then add the components your app imports. Find
            each one in the <a href="#where-each-export-went">table below</a>.
          </p>
          <CodeTabs label="Package manager" tabs={add} />
          <p>Replace each package import with an import from the installed file.</p>
          <CodePanel code={IMPORTS_BEFORE} html={importsBefore} label="Before" />
          <CodePanel code={IMPORTS_AFTER} html={importsAfter} label="After" />
          <DocAlert title="Move parts that work together at the same time">
            The installed files and the package each have their own state. A component&apos;s parts, and anything that
            shares a queue or context, must all come from one or the other. <code>toast()</code> from the installed{' '}
            <code>toast-queue</code> shows nothing under the package&apos;s <code>Toaster</code>, and the installed{' '}
            <code>useSidebar</code> throws inside the package&apos;s <code>SidebarProvider</code>. Move{' '}
            <code>Toaster</code> and <code>toast</code> together, <code>SidebarProvider</code> and{' '}
            <code>useSidebar</code> together, and each component together with all of its parts.
          </DocAlert>
        </Step>

        <Step id="replace-the-token-files" title="Replace the token files">
          <p>
            The package&apos;s{' '}
            {migration.subpathExports.map((subpath, index) => (
              <span key={subpath}>
                {index > 0 && ' and '}
                <code>{subpath}</code>
              </span>
            ))}{' '}
            exports are now local
            files from the optional <code>@tritium/tokens</code> item, along with <code>CONTEXTS</code> and{' '}
            <code>FONTS</code>. If you use your own Bezel tokens, keep importing those instead. Load shared styles once.
          </p>
          <CodeTabs label="Package manager" tabs={tokensAdd} />
          <CodePanel code={TOKENS_BEFORE} html={tokensBefore} label="Before" />
          <CodePanel code={TOKENS_AFTER} html={tokensAfter} label="After" />
        </Step>

        <Step id="remove-the-package" title="Remove the package">
          <p>
            Once nothing imports <code>@bezel-labs/tritium</code>, remove it. Then build and compare the UI, each theme
            and keyboard behavior against the version you had.
          </p>
          <CodeTabs label="Package manager" tabs={remove} />
        </Step>
      </Steps>

      <h2 id="styling-overrides">Styling overrides</h2>
      <DocAlert title="Global class names are gone">
        Version {migration.baselineVersion} styled components with global <code>.tritium-*</code> classes. Components now
        use CSS Modules, so those classes no longer exist and rules that target them silently stop applying.
      </DocAlert>
      <p>
        Rewrite each rule to select the component&apos;s <code>data-slot</code>, and its <code>data-variant</code> or{' '}
        <code>data-size</code> for a variant. Every <code>className</code> you pass is still applied. Because the source
        is now in your project, you can also edit the component&apos;s CSS Module directly.
      </p>
      <CodePanel code={STYLES} html={styles} label="app.css" />

      <h2 id="where-each-export-went">Where each export went</h2>
      <p>
        Every export of {migration.baselineVersion}, grouped by the file you now import it from (under{' '}
        <code>{importRoot}</code>) and the item that installs it.
        {migration.added.length > 0 && (
          <>
            {' '}
            New since then: <code>{migration.added.join(', ')}</code>.
          </>
        )}
      </p>
      <DocTable
        label="Where each export went"
        columns={['Import from', 'Install', 'Exports']}
        rows={rows.map(([module, row]) => ({
          id: module,
          cells: [{ code: module }, { code: `@tritium/${row.item}` }, row.symbols.join(', ')],
        }))}
      />
      {migration.removed.length > 0 && (
        <ul>
          {migration.removed.map((entry) => (
            <li key={entry.symbol}>
              <code>{entry.symbol}</code>: {entry.note}
            </li>
          ))}
        </ul>
      )}

      <h2 id="next-steps">Next steps</h2>
      <NextSteps
        steps={[
          { href: '/docs/installation', title: 'Installation', text: 'Set up the registry, add components and theme them.' },
          { href: '/components/accordion', title: 'Components', text: 'Every component, live, with its install command and code.' },
        ]}
      />
    </DocPage>
  );
}
