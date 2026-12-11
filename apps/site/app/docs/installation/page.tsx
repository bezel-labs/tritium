import type { Metadata } from 'next';
import { CodePanel, CodeTabs } from '@/components/code-panel';
import { NextSteps } from '@/components/doc-blocks';
import { DocPage } from '@/components/doc-page';
import { Step, Steps } from '@/components/doc-steps';
import { highlight } from '@/lib/highlight';

export const metadata: Metadata = { title: 'Installation' };

const PACKAGES = '@bezel-labs/tritium react-aria-components @internationalized/date';
const INSTALL = [
  { id: 'npm', label: 'npm', code: `npm install ${PACKAGES}` },
  { id: 'pnpm', label: 'pnpm', code: `pnpm add ${PACKAGES}` },
  { id: 'yarn', label: 'yarn', code: `yarn add ${PACKAGES}` },
  { id: 'bun', label: 'bun', code: `bun add ${PACKAGES}` },
];
const TOKENS = `// Tritium's own tokens
import '@bezel-labs/tritium/variables.css';`;
const USAGE = `import '@bezel-labs/tritium/variables.css';
import { Button, TextField } from '@bezel-labs/tritium';

export function SignUp() {
  return (
    <form>
      <TextField label="Email" name="email" type="email" isRequired />
      <Button type="submit">Sign up</Button>
    </form>
  );
}`;
const THEME = `// Each Bezel context is a class on <html>; "default" is plain :root.
document.documentElement.classList.toggle('dark', isDark);`;

export default async function InstallationPage() {
  const [install, tokens, usage, theme] = await Promise.all([
    Promise.all(INSTALL.map(async (tab) => ({ ...tab, html: await highlight(tab.code, 'bash') }))),
    highlight(TOKENS),
    highlight(USAGE),
    highlight(THEME),
  ]);
  return (
    <DocPage
      toc={[
        { id: 'install', label: 'Install' },
        { id: 'load-the-design-tokens', label: 'Load the design tokens' },
        { id: 'use-components', label: 'Use components' },
        { id: 'themes-and-fonts', label: 'Themes and fonts' },
        { id: 'next-steps', label: 'Next steps' },
      ]}
    >
      <header className="doc-header">
        <h1>Installation</h1>
        <p className="doc-lead">
          Add Tritium to a React 19 app built with Vite, Next.js or any bundler that handles CSS imports from packages.
        </p>
      </header>

      <Steps>
        <Step id="install" title="Install">
          <CodeTabs label="Package manager" tabs={install} />
          <p>
            <code>react</code>, <code>react-dom</code>, <code>react-aria-components</code> and{' '}
            <code>@internationalized/date</code> are peer dependencies, so your app installs them and everything shares
            one copy.
          </p>
        </Step>

        <Step id="load-the-design-tokens" title="Load the design tokens">
          <p>
            Components read their colors, typography, spacing and other values from CSS variables. Import one file of
            them near your app&apos;s root.
          </p>
          <CodePanel code={TOKENS} html={tokens} label="App root" />
          <p>
            To use your own tokens, import the <code>variables.css</code> that Bezel Kit generates for your app instead.
            Its variable names must match the ones in Tritium&apos;s <code>design-tokens.json</code>, so start your tokens
            from that file. Import one of the two, not both.
          </p>
        </Step>

        <Step id="use-components" title="Use components">
          <CodePanel code={USAGE} html={usage} label="sign-up.tsx" />
          <p>Each component brings its own CSS, and your bundler includes only the components you import.</p>
        </Step>

        <Step id="themes-and-fonts" title="Themes and fonts">
          <p>
            Themes and fonts also come from the tokens. Switch themes the way your Bezel setup does, for example a{' '}
            <code>dark</code> class on <code>&lt;html&gt;</code>, and load the fonts your tokens name.
          </p>
          <CodePanel code={THEME} html={theme} label="theme.ts" />
        </Step>
      </Steps>

      <h2 id="next-steps">Next steps</h2>
      <NextSteps
        steps={[
          { href: '/foundations/colors', title: 'Foundations', text: 'The colors, type, spacing and radii your Bezel tokens define.' },
          { href: '/components/accordion', title: 'Components', text: 'Every component, live, with its examples and code.' },
        ]}
      />
    </DocPage>
  );
}
