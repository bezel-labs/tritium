import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Docs',
  robots: { index: false },
  alternates: { canonical: '/docs/introduction' },
};

/**
 * /docs has no page of its own. The site ships as static files, so this sends visitors to the
 * first docs page with a meta refresh that works without JavaScript, plus a plain link.
 */
export default function DocsIndexPage() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/docs/introduction" />
      <p>
        Continue to the <Link href="/docs/introduction">introduction</Link>.
      </p>
    </>
  );
}
