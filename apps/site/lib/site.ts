export const GITHUB_URL = 'https://github.com/bezel-labs/tritium';

/** Where the Storybook app runs. Set NEXT_PUBLIC_STORYBOOK_URL for deployed builds. */
export const STORYBOOK_URL = (process.env.NEXT_PUBLIC_STORYBOOK_URL ?? 'http://localhost:6006').replace(/\/$/, '');

/** Storybook's id for a title or story name: lowercase words joined by dashes. */
const toIdPart = (value: string) =>
  value
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase();

/** Link to a component's docs page in Storybook. */
export const storybookDocsUrl = (title: string) => `${STORYBOOK_URL}/?path=/docs/components-${toIdPart(title)}--docs`;

/** Link to one story in Storybook. */
export const storybookStoryUrl = (title: string, exportName: string) =>
  `${STORYBOOK_URL}/?path=/story/components-${toIdPart(title)}--${toIdPart(exportName)}`;

/** Link to a component's source folder on GitHub. */
export const githubComponentUrl = (slug: string) =>
  `${GITHUB_URL}/tree/main/packages/tritium/src/components/${slug}`;

/** localStorage key for the chosen context. @bezel-labs/loupe and Storybook read the same key. */
export const CONTEXT_STORAGE_KEY = 'radium-context';
