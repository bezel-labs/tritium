export const GITHUB_URL = 'https://github.com/bezel-labs/tritium';

export const STORYBOOK_URL = process.env.NODE_ENV === 'development' ? 'http://localhost:6006/' : '/storybook/';

export const storybookDocsUrl = (slug: string) => `${STORYBOOK_URL}?path=/docs/components-${slug}--docs`;

/** Link to a component's source folder on GitHub. */
export const githubComponentUrl = (slug: string) =>
  `${GITHUB_URL}/tree/main/packages/tritium/src/components/${slug}`;

/** localStorage key for the chosen context. @bezel-labs/loupe and Storybook read the same key. */
export const CONTEXT_STORAGE_KEY = 'radium-context';

/** The Bezel API, which takes Tritium Pro waitlist sign-ups on POST /email/waitlist. */
export const BEZEL_API_URL = process.env.NEXT_PUBLIC_BEZEL_API_URL ?? 'https://api.bezel.new';
