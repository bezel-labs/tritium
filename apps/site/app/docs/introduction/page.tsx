import type { Metadata } from 'next';
import { DocAlert, NextSteps } from '@/components/doc-blocks';
import { DocPage } from '@/components/doc-page';
import { AccessIcon, CssIcon, TokenIcon } from '@/components/icons';

export const metadata: Metadata = { title: 'Introduction' };

const BUILT_FROM = [
  {
    term: 'React Aria Components',
    text: 'Behavior: keyboard navigation, focus management, screen reader support and internationalization.',
    icon: AccessIcon,
    tone: 'primary',
  },
  {
    term: 'Plain CSS',
    text: 'One CSS Module per component, installed next to it with the shadcn CLI. No Tailwind, and the source is yours to edit.',
    icon: CssIcon,
    tone: 'secondary',
  },
  {
    term: 'Bezel design tokens',
    text: 'Every color, size, radius and font, as CSS variables. Switch the theme in the header to see every component follow along.',
    icon: TokenIcon,
    tone: 'foreground',
  },
] as const;

export default function IntroductionPage() {
  return (
    <DocPage
      toc={[
        { id: 'what-it-is', label: 'What it is' },
        { id: 'how-it-is-built', label: 'How it is built' },
        { id: 'status', label: 'Status' },
        { id: 'next-steps', label: 'Next steps' },
      ]}
    >
      <header className="doc-header">
        <h1>Introduction</h1>
        <p className="doc-lead">
          Tritium is a React component library built on React Aria Components, plain CSS and Bezel design tokens.
        </p>
      </header>

      <h2 id="what-it-is">What it is</h2>
      <p>
        A set of accessible components modeled on the shadcn/ui component set: buttons, fields, menus, dialogs,
        tables, charts and the rest. Every page on this site, the landing page included, is built with them.
      </p>

      <h2 id="how-it-is-built">How it is built</h2>
      <dl className="doc-facts">
        {BUILT_FROM.map(({ term, text, icon: Icon, tone }) => (
          <div key={term} className="doc-facts__row">
            <span className="principles__icon doc-facts__icon" data-tone={tone} aria-hidden="true">
              <Icon width={20} height={20} />
            </span>
            <dt>{term}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>

      <h2 id="status">Status</h2>
      <DocAlert title="Early stage (0.1.x)">Tritium is at an early stage, so expect breaking changes.</DocAlert>

      <h2 id="next-steps">Next steps</h2>
      <NextSteps
        steps={[
          { href: '/docs/installation', title: 'Installation', text: 'Add components with the shadcn CLI and theme them with CSS variables.' },
          { href: '/foundations/colors', title: 'Foundations', text: 'The colors, type, spacing and radii your Bezel tokens define.' },
          { href: '/components/accordion', title: 'Components', text: 'Every component, live, with its examples and code.' },
        ]}
      />
    </DocPage>
  );
}
