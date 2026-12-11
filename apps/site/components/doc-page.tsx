import type { ReactNode } from 'react';
import { DocToc } from './doc-toc';

export type TocItem = { id: string; label: string; depth?: 2 | 3 };

/** A docs article with an "On this page" list on wide screens. */
export function DocPage({ children, toc }: { children: ReactNode; toc?: TocItem[] }) {
  return (
    <div className="doc-page">
      <article className="doc-page__article">{children}</article>
      {toc && toc.length > 0 && <DocToc items={toc} />}
    </div>
  );
}

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Inline `code` spans in story descriptions, which are written in Markdown. */
export function InlineMarkdown({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`)/g).map((part, index) =>
        part.startsWith('`') && part.endsWith('`') ? <code key={index}>{part.slice(1, -1)}</code> : part,
      )}
    </>
  );
}
