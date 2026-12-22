import { STORIES } from '@tritium/storybook/stories/registry';

export type NavItem = { href: string; label: string };
export type NavSection = { label: string; items: NavItem[] };

export const FOUNDATIONS = [
  { slug: 'colors', label: 'Colors' },
  { slug: 'typography', label: 'Typography' },
  { slug: 'spacing', label: 'Spacing' },
  { slug: 'border-radius', label: 'Border radius' },
  { slug: 'border-width', label: 'Border width' },
] as const;

export const COMPONENTS = [...STORIES].sort((a, b) => a.title.localeCompare(b.title));

export const NAV: NavSection[] = [
  {
    label: 'Getting started',
    items: [
      { href: '/docs/introduction', label: 'Introduction' },
      { href: '/docs/installation', label: 'Installation' },
      { href: '/docs/migration', label: 'Migrating from npm' },
      { href: '/docs/code-of-conduct', label: 'Code of conduct' },
    ],
  },
  { label: 'Foundations', items: FOUNDATIONS.map(({ slug, label }) => ({ href: `/foundations/${slug}`, label })) },
  { label: 'Components', items: COMPONENTS.map(({ slug, title }) => ({ href: `/components/${slug}`, label: title })) },
];
