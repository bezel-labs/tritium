export const GITHUB_URL = 'https://github.com/bezel-labs/tritium';

/**
 * Storybook is for local development only (`npm run dev` serves it on :6006). The deployed site
 * has no Storybook, so its links exist only in development.
 */
export const STORYBOOK_URL: string | null = process.env.NODE_ENV === 'development' ? 'http://localhost:6006' : null;

/** Storybook's id for a title or story name: lowercase words joined by dashes. */
const toIdPart = (value: string) =>
  value
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase();

/** Link to a component's docs page in the local Storybook, or null on the deployed site. */
export const storybookDocsUrl = (title: string) =>
  STORYBOOK_URL ? `${STORYBOOK_URL}/?path=/docs/components-${toIdPart(title)}--docs` : null;

/** Link to a component's source folder on GitHub. */
export const githubComponentUrl = (slug: string) =>
  `${GITHUB_URL}/tree/main/packages/tritium/src/components/${slug}`;

/** localStorage key for the chosen context. @bezel-labs/loupe and Storybook read the same key. */
export const CONTEXT_STORAGE_KEY = 'radium-context';
