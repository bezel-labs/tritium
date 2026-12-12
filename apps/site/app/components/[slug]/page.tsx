import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CodePanel } from '@/components/code-panel';
import { Pager } from '@/components/component-pager';
import { DocPage, InlineMarkdown, slugify, type TocItem } from '@/components/doc-page';
import { ArrowUpRight } from '@/components/icons';
import { ComponentPreview } from '@/components/story-preview';
import { highlight } from '@/lib/highlight';
import { COMPONENTS } from '@/lib/nav';
import { githubComponentUrl, storybookDocsUrl } from '@/lib/site';
import { readStorySource } from '@/lib/story-source';

export const dynamicParams = false;

export function generateStaticParams() {
  return COMPONENTS.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = COMPONENTS.find((c) => c.slug === slug);
  return { title: entry?.title };
}

/**
 * Splits a story description into a one-sentence lead and the rest. The split ignores full stops
 * inside `code` spans, so `Button.tsx` or `v1.2` never end the lead.
 */
function splitLead(text: string) {
  let inCode = false;
  for (let i = 0; i < text.length; i += 1) {
    if (text[i] === '`') inCode = !inCode;
    if (!inCode && text[i] === '.' && /\s/.test(text[i + 1] ?? '')) {
      return { lead: text.slice(0, i + 1), rest: text.slice(i + 1).trim() };
    }
  }
  return { lead: text, rest: '' };
}

export default async function ComponentPage({ params }: Props) {
  const { slug } = await params;
  const index = COMPONENTS.findIndex((c) => c.slug === slug);
  const entry = COMPONENTS[index];
  if (!entry) notFound();
  const previous = COMPONENTS[index - 1];
  const next = COMPONENTS[index + 1];

  const source = await readStorySource(slug);
  const [first] = source.stories;
  const importLine = `import { ${source.imports.join(', ')} } from '@bezel-labs/tritium';`;
  const usageCode = first ? `${importLine}\n\n${first.code}` : importLine;
  const [usageHtml, stories] = await Promise.all([
    highlight(usageCode),
    Promise.all(source.stories.map(async (story) => ({ ...story, id: slugify(story.name), html: await highlight(story.code) }))),
  ]);
  const [hero, ...examples] = stories;
  const { lead, rest } = splitLead(source.description ?? '');

  const toc: TocItem[] = [
    { id: 'usage', label: 'Usage' },
    ...(examples.length ? [{ id: 'examples', label: 'Examples' } as TocItem] : []),
    ...examples.map((story) => ({ id: story.id, label: story.name, depth: 3 as const })),
  ];

  return (
    <DocPage toc={toc}>
      <header className="doc-header">
        <h1>{entry.title}</h1>
        {lead && (
          <p className="doc-lead">
            <InlineMarkdown text={lead} />
          </p>
        )}
        {rest && (
          <p className="doc-header__detail">
            <InlineMarkdown text={rest} />
          </p>
        )}
        <div className="doc-header__links">
          {storybookDocsUrl(entry.title) && (
            <a href={storybookDocsUrl(entry.title)!} target="_blank" rel="noreferrer" className="doc-chip">
              Storybook <ArrowUpRight width={14} height={14} />
            </a>
          )}
          <a href={githubComponentUrl(slug)} target="_blank" rel="noreferrer" className="doc-chip">
            Source <ArrowUpRight width={14} height={14} />
          </a>
        </div>
      </header>

      {hero && <ComponentPreview slug={slug} exportName={hero.exportName} code={hero.code} html={hero.html} />}

      <h2 id="usage">Usage</h2>
      <p>
        Import it from the package. New to Tritium? <Link href="/docs/installation">Install it and load the tokens</Link>{' '}
        first.
      </p>
      <CodePanel code={usageCode} html={usageHtml} label={`${slug}.tsx`} />

      {examples.length > 0 && <h2 id="examples">Examples</h2>}
      {examples.map((story) => (
        <section key={story.exportName} className="doc-example">
          <h3 id={story.id}>{story.name}</h3>
          {story.description && (
            <p>
              <InlineMarkdown text={story.description} />
            </p>
          )}
          <ComponentPreview slug={slug} exportName={story.exportName} code={story.code} html={story.html} />
        </section>
      ))}

      <Pager
        previous={previous && { href: `/components/${previous.slug}`, title: previous.title }}
        next={next && { href: `/components/${next.slug}`, title: next.title }}
      />
    </DocPage>
  );
}
