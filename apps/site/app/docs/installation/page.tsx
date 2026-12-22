import type { Metadata } from 'next';
import Link from 'next/link';
import { CodePanel, CodeTabs } from '@/components/code-panel';
import { NextSteps } from '@/components/doc-blocks';
import { DocTable } from '@/components/doc-table';
import { DocPage } from '@/components/doc-page';
import { Step, Steps } from '@/components/doc-steps';
import { highlight } from '@/lib/highlight';
import { addCommands, registryMeta, shadcnCommands } from '@/lib/registry';

export const metadata: Metadata = { title: 'Installation' };

// shadcn requires a tailwind block in components.json. Tritium doesn't use Tailwind, so an app
// without it can leave `config` empty; the CLI only reads it for Tailwind-based items.
const COMPONENTS_JSON = `{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": false,
  "tsx": true,
  "tailwind": { "config": "", "css": "src/index.css", "baseColor": "neutral", "cssVariables": true },
  "aliases": {
    "components": "@/components",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks",
    "utils": "@/lib/utils"
  },
  "registries": {
    "@tritium": "https://tritium.bezel.new/r/{name}.json"
  }
}`;
const TSCONFIG = `{
  "compilerOptions": {
    "paths": { "@/*": ["./src/*"] }
  }
}`;
const VITE_CONFIG = `import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, './src') },
  },
});`;
const REGISTRIES = `"registries": {
  "@tritium": "https://tritium.bezel.new/r/{name}.json"
}`;
const USAGE = `import { Button } from '@/components/tritium/button/button';
import { TextField } from '@/components/tritium/text-field/text-field';

export function SignUp() {
  return (
    <form>
      <TextField label="Email" name="email" type="email" isRequired />
      <Button type="submit">Sign up</Button>
    </form>
  );
}`;
const OWN_THEME = `/* app.css: any variable you set restyles every component that reads it. */
:root {
  --primary: oklch(0.55 0.2 260);
  --primary-foreground: oklch(0.98 0 0);
  --radius-md: 6px;
}

.dark {
  --background: oklch(0.15 0 0);
  --foreground: oklch(0.98 0 0);
}`;
const TOKENS = `// Near your app's root, once.
import '@/components/tritium/bezel/variables.css';`;
const THEME = `// Each Bezel context is a class on <html>; "default" is plain :root.
document.documentElement.classList.toggle('dark', isDark);`;
const COMPONENT_OVERRIDE = `/* Component variables are set on the component, so a rule needs more than one class to win. */
.checkout [data-slot='button'] {
  --tritium-button-height: 48px;
}`;

const KIND_LABEL = {
  inherited: 'On that part or any ancestor',
  component: 'On that part, with a more specific selector or style',
} as const;

export default async function InstallationPage() {
  const meta = registryMeta();
  const localVariables = meta.localVariables.filter((v) => v.kind !== 'internal');
  const [init, componentsJson, tsconfig, viteConfig, registries, add, addAll, usage, ownTheme, tokensAdd, tokens, theme, override] = await Promise.all([
    Promise.all(shadcnCommands('init').map(async (tab) => ({ ...tab, html: await highlight(tab.code, 'bash') }))),
    highlight(COMPONENTS_JSON, 'json'),
    highlight(TSCONFIG, 'json'),
    highlight(VITE_CONFIG),
    highlight(REGISTRIES, 'json'),
    Promise.all(addCommands(['button', 'text-field']).map(async (tab) => ({ ...tab, html: await highlight(tab.code, 'bash') }))),
    Promise.all(addCommands(['all']).map(async (tab) => ({ ...tab, html: await highlight(tab.code, 'bash') }))),
    highlight(USAGE),
    highlight(OWN_THEME, 'css'),
    Promise.all(addCommands(['tokens']).map(async (tab) => ({ ...tab, html: await highlight(tab.code, 'bash') }))),
    highlight(TOKENS),
    highlight(THEME),
    highlight(COMPONENT_OVERRIDE, 'css'),
  ]);
  return (
    <DocPage
      toc={[
        { id: 'set-up-shadcn', label: 'Set up shadcn' },
        { id: 'add-the-registry', label: 'Add the registry' },
        { id: 'add-components', label: 'Add components' },
        { id: 'use-components', label: 'Use components' },
        { id: 'theming', label: 'Theming' },
        { id: 'theme-variables', label: 'Theme variables', depth: 3 },
        { id: 'component-variables', label: 'Component variables', depth: 3 },
        { id: 'themes-and-fonts', label: 'Themes and fonts', depth: 3 },
        { id: 'next-steps', label: 'Next steps' },
      ]}
    >
      <header className="doc-header">
        <h1>Installation</h1>
        <p className="doc-lead">
          Add Tritium components to a React 19 app with the shadcn CLI. You get the source in your project, ready to
          edit, and nothing to keep up to date as a package.
        </p>
        <p className="doc-header__detail">
          Tritium needs a bundler that supports CSS Modules, which Vite and Next.js do. It doesn&apos;t need Tailwind,
          Bezel or any other Bezel package: components render in a neutral theme on their own and take on any design
          through CSS variables.
        </p>
      </header>

      <Steps>
        <Step id="set-up-shadcn" title="Set up shadcn">
          <p>
            The CLI reads <code>components.json</code> to know where your components go. If your project already has one,
            skip to the next step. In a project that uses Tailwind, run <code>init</code>:
          </p>
          <CodeTabs label="Package manager" tabs={init} />
          <p>
            Without Tailwind, create <code>components.json</code> yourself. The CLI requires the <code>tailwind</code>{' '}
            block but Tritium doesn&apos;t use it, so <code>config</code> stays empty.
          </p>
          <CodePanel code={COMPONENTS_JSON} html={componentsJson} label="components.json" />
          <p>
            The examples on this site import from <code>@/components</code>, so point the <code>@/</code> alias at your
            source folder for TypeScript and your bundler. In a Vite project, add the paths to{' '}
            <code>tsconfig.json</code> and <code>tsconfig.app.json</code>, and the alias to <code>vite.config.ts</code>.
            Next.js projects have the alias already. If your <code>components</code> alias points somewhere else, use
            that path in place of <code>@/components</code>.
          </p>
          <CodePanel code={TSCONFIG} html={tsconfig} label="tsconfig.json and tsconfig.app.json" />
          <CodePanel code={VITE_CONFIG} html={viteConfig} label="vite.config.ts" />
        </Step>

        <Step id="add-the-registry" title="Add the registry">
          <p>
            Add Tritium&apos;s registry to <code>components.json</code>, next to anything already there. The file above
            already has it.
          </p>
          <CodePanel code={REGISTRIES} html={registries} label="components.json" />
        </Step>

        <Step id="add-components" title="Add components">
          <p>
            Add the components you want. The CLI also adds the other Tritium components they build on, the shared
            helpers, and their npm dependencies such as <code>react-aria-components</code>.
          </p>
          <CodeTabs label="Package manager" tabs={add} />
          <p>Or add every component at once:</p>
          <CodeTabs label="Package manager" tabs={addAll} />
          <p>
            Adding more components later skips the shared files you already have. If you changed one of them, the CLI
            asks before replacing it, and keeps your version unless you say yes.
          </p>
        </Step>

        <Step id="use-components" title="Use components">
          <p>
            Each component lives in its own folder under <code>components/tritium</code>, with its CSS Module next to it.
            Import it from there. The source is yours to change.
          </p>
          <CodePanel code={USAGE} html={usage} label="sign-up.tsx" />
        </Step>
      </Steps>

      <h2 id="theming">Theming</h2>
      <p>
        Components read colors, type, spacing, radii and motion from CSS variables, each with a neutral default like
        shadcn/ui&apos;s. With no variables defined they render in black, white and gray. Define any variable and every
        component that reads it follows. You can:
      </p>
      <ul>
        <li>
          <strong>Write your own.</strong> Set the variables from the table below in your own CSS. No other setup is
          needed.
        </li>
        <li>
          <strong>Use your Bezel tokens.</strong> If your app uses{' '}
          <a href="https://www.npmjs.com/package/@bezel-labs/bezel-kit">Bezel Kit</a>, import the{' '}
          <code>variables.css</code> it generates. Its variable names are the ones below.
        </li>
        <li>
          <strong>Use Tritium&apos;s own tokens.</strong> Add the optional <code>@tritium/tokens</code> item and import
          its <code>variables.css</code> once. Use one source of tokens, not two.
        </li>
      </ul>
      <CodePanel code={OWN_THEME} html={ownTheme} label="app.css" />
      <CodeTabs label="Package manager" tabs={tokensAdd} />
      <CodePanel code={TOKENS} html={tokens} label="App root" />

      <h3 id="theme-variables">Theme variables</h3>
      <p>
        The {meta.themeVariables.length} variables components read, with the value each falls back to when it
        isn&apos;t set.
      </p>
      <DocTable
        label="Theme variables"
        columns={['Variable', 'Default']}
        rows={meta.themeVariables.map((v) => ({ id: v.name, cells: [{ code: v.name }, { code: v.defaults.join(' | ') }] }))}
      />

      <h3 id="component-variables">Component variables</h3>
      <p>
        Some components also read <code>--tritium-*</code> variables of their own, for one part&apos;s size or colors.
        Each is set on the part named below, by its <code>data-slot</code>. The part&apos;s own CSS sets it too, so your
        rule needs a more specific selector, or put the variable in the part&apos;s <code>style</code> prop. Variables
        a component sets for a variant or as its state changes are left out: they aren&apos;t meant to be overridden.
      </p>
      <CodePanel code={COMPONENT_OVERRIDE} html={override} label="app.css" />
      <DocTable
        label="Component variables"
        columns={['Variable', 'Set on', 'How']}
        rows={localVariables.map((v) => ({
          id: v.name,
          cells: [
            { code: v.name },
            { code: v.slots.join(', ') },
            KIND_LABEL[v.kind as keyof typeof KIND_LABEL],
          ],
        }))}
      />

      <h3 id="themes-and-fonts">Themes and fonts</h3>
      <p>
        Dark mode and other themes are more variables under a class. Tritium&apos;s tokens, and Bezel&apos;s, put each
        context in a class on <code>&lt;html&gt;</code>. Load the fonts your tokens name yourself; without them,
        components use the system font stack.
      </p>
      <CodePanel code={THEME} html={theme} label="theme.ts" />

      <h2 id="next-steps">Next steps</h2>
      <NextSteps
        steps={[
          { href: '/components/accordion', title: 'Components', text: 'Every component, live, with its install command and code.' },
          { href: '/foundations/colors', title: 'Foundations', text: "The colors, type, spacing and radii Tritium's tokens define." },
          { href: '/docs/migration', title: 'Migrating from npm', text: 'Moving an app off the @bezel-labs/tritium package.' },
        ]}
      />
      <p>
        Coming from the npm package? <Link href="/docs/migration">Follow the migration guide</Link>.
      </p>
    </DocPage>
  );
}
