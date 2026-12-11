import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { DocPage, slugify } from '@/components/doc-page';
import { ChartStrip, PaletteChart, SemanticRoles, TokenRows, type NamedToken, type Ramp, type RoleData } from '@/components/foundations/colors';
import { ShapeTiles, SpacingRuler } from '@/components/foundations/dimensions';
import { ContextToggle } from '@/components/foundations/live';
import { FamilySpecimens, ScaleRows, TypeSpecimens, type TypeStyle } from '@/components/foundations/type';
import { FOUNDATIONS } from '@/lib/nav';
import { groupsUnder, leaf, tokensUnder, type TokenEntry } from '@/lib/tokens';

type Section = { heading: string; text?: string; body: ReactNode };
type Foundation = { title: string; lead: string; sections: () => Section[] };

const isStep = (token: TokenEntry) => /^\d+$/.test(leaf(token));
/** A token's role name: its first export name that isn't a raw palette step. */
const roleName = (token: TokenEntry) => token.names.find((n) => !/^neutral-\d+$/.test(n)) ?? token.names[0];

function colorSections(): Section[] {
  const roles: RoleData[] = groupsUnder('semantic', 'color')
    .filter((g) => g.tokens.some((t) => leaf(t) === 'default') && g.tokens.some((t) => leaf(t) === 'foreground'))
    .map((g) => ({
      role: g.name,
      states: g.tokens.filter((t) => leaf(t) !== 'foreground').map((t) => ({ label: leaf(t), name: t.names[0] })),
      foreground: g.tokens.find((t) => leaf(t) === 'foreground')?.names[0],
    }));

  // Interface colors: the neutral tokens that feed UI roles, then the subtle, state and overlay tokens.
  const neutralRoles = tokensUnder('base', 'color', 'neutral').filter((t) => !isStep(t) || t.names.length > 1);
  const ordered = [
    ...neutralRoles.filter((t) => !isStep(t)),
    ...neutralRoles.filter(isStep).reverse(),
    ...tokensUnder('semantic', 'color', 'subtle'),
    ...tokensUnder('semantic', 'color', 'state'),
    ...tokensUnder('semantic', 'color', 'overlay'),
  ];
  const surfaces: NamedToken[] = ordered.map((t) => {
    const name = roleName(t);
    return { name, aliases: t.names.filter((n) => n !== name) };
  });

  const chart = tokensUnder('semantic', 'color', 'chart').map((t) => t.names[0]);

  const ramps: Ramp[] = groupsUnder('base', 'color')
    .map((g) => ({
      hue: g.name,
      steps: g.tokens.filter(isStep).map((t) => ({
        step: leaf(t),
        name: t.names.find((n) => n.endsWith(`-${leaf(t)}`)) ?? t.names[0],
      })),
    }))
    .filter((r) => r.steps.length > 0);

  return [
    {
      heading: 'Semantic colors',
      text: 'Each role on its own fill, with its foreground on it and the pair’s contrast measured live. Hover, active and default states sit below.',
      body: <SemanticRoles roles={roles} />,
    },
    {
      heading: 'Interface colors',
      text: 'The colors the page and its components are built from: grounds, text, borders, surfaces and states. Several variables can share one token.',
      body: <TokenRows tokens={surfaces} />,
    },
    { heading: 'Chart colors', text: 'Series colors, in order.', body: <ChartStrip names={chart} /> },
    {
      heading: 'Palette',
      text: 'The base hues the semantic colors are built from. Read across for one hue, down for one step.',
      body: <PaletteChart ramps={ramps} />,
    },
  ];
}

function typographySections(): Section[] {
  // Largest first: display leads, then the file's own order (9xl down to lg).
  const displayFirst = <T,>(items: T[], isDisplay: (item: T) => boolean) => [
    ...items.filter(isDisplay),
    ...items.filter((item) => !isDisplay(item)),
  ];
  const styles: TypeStyle[] = displayFirst(groupsUnder('semantic', 'typography'), (g) => g.name === 'display').map((g) => ({
    style: g.name,
    vars: Object.fromEntries(g.tokens.map((t) => [leaf(t), t.names[0]])),
  }));
  const families = tokensUnder('base', 'typography', 'font-family').map((t) => ({ role: leaf(t), name: t.names[0] }));
  const scale = (group: string) => tokensUnder('base', 'typography', group).map((t) => ({ label: leaf(t), name: t.names[0] }));
  return [
    { heading: 'Type styles', text: 'Each style set in itself, largest first, with its size, line height and weight.', body: <TypeSpecimens styles={styles} /> },
    { heading: 'Families', body: <FamilySpecimens families={families} /> },
    { heading: 'Sizes', body: <ScaleRows items={displayFirst(scale('font-size'), (i) => i.label === 'display')} property="fontSize" /> },
    { heading: 'Weights', body: <ScaleRows items={scale('font-weight')} property="fontWeight" /> },
    { heading: 'Line heights', body: <ScaleRows items={scale('line-height')} property="lineHeight" /> },
  ];
}

/** A dimension scale in value order, smallest first. */
const dimension = (category: string, group: string) =>
  tokensUnder('base', category, group)
    .toSorted((a, b) => (a.amount ?? 0) - (b.amount ?? 0))
    .map((t) => ({ label: leaf(t), name: t.names[0], empty: t.amount === 0 }));

const PAGES: Record<(typeof FOUNDATIONS)[number]['slug'], Foundation> = {
  colors: {
    title: 'Colors',
    lead: 'Every color token from the Bezel token file. Values are read live from the page, so they follow the context. Select any swatch to copy its variable.',
    sections: colorSections,
  },
  typography: {
    title: 'Typography',
    lead: 'The type styles and the base tokens they are built from, set with the live variables. Select any specimen to copy its variable.',
    sections: typographySections,
  },
  spacing: {
    title: 'Spacing',
    lead: 'The spacing scale (--size-*), each step drawn at its real length. Select a row to copy its variable.',
    sections: () => [{ heading: 'Size scale', body: <SpacingRuler items={dimension('spacing', 'size')} /> }],
  },
  'border-radius': {
    title: 'Border radius',
    lead: 'The corner radius scale (--radius-*), each drawn on a tile. Select a tile to copy its variable.',
    sections: () => [{ heading: 'Radius scale', body: <ShapeTiles items={dimension('border', 'radius')} mode="radius" /> }],
  },
  'border-width': {
    title: 'Border width',
    lead: 'The border width tokens (--border-*), each drawn on a tile. Select a tile to copy its variable.',
    sections: () => [{ heading: 'Width scale', body: <ShapeTiles items={dimension('border', 'width')} mode="width" /> }],
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return FOUNDATIONS.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: PAGES[slug as keyof typeof PAGES]?.title };
}

export default async function FoundationPage({ params }: Props) {
  const { slug } = await params;
  const page = PAGES[slug as keyof typeof PAGES];
  if (!page) notFound();
  const sections = page.sections();

  return (
    <DocPage toc={sections.map((s) => ({ id: slugify(s.heading), label: s.heading }))}>
      <header className="doc-header">
        <h1>{page.title}</h1>
        <p className="doc-lead">{page.lead}</p>
        <ContextToggle />
      </header>
      {sections.map((section) => (
        <section key={section.heading} className="foundation-section">
          <h2 id={slugify(section.heading)}>{section.heading}</h2>
          {section.text && <p>{section.text}</p>}
          {section.body}
        </section>
      ))}
    </DocPage>
  );
}
