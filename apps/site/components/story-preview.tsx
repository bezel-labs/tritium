'use client';

import { composeStories } from '@storybook/react';
import { STORY_LOADERS } from '@tritium/storybook/stories/loaders';
import { Component, Suspense, use, type ComponentType, type ReactNode } from 'react';
import { Spinner, Tab, TabList, TabPanel, Tabs } from '@bezel-labs/tritium';
import { CodePanel } from './code-panel';

type StoriesModule = Parameters<typeof composeStories>[0];
type Composed = Record<string, ComponentType>;

// One import per story file, shared by every example on the page.
const cache = new Map<string, Promise<Composed>>();
function loadStories(slug: string) {
  let promise = cache.get(slug);
  if (!promise) {
    const load = STORY_LOADERS[slug];
    if (!load) throw new Error(`No stories for ${slug}`);
    promise = load().then((mod) => composeStories(mod as StoriesModule) as unknown as Composed);
    cache.set(slug, promise);
  }
  return promise;
}

function LiveStory({ slug, exportName }: { slug: string; exportName: string }) {
  const Story = use(loadStories(slug))[exportName];
  return Story ? <Story /> : null;
}

class StoryErrorBoundary extends Component<{ children: ReactNode }, { error?: Error }> {
  state: { error?: Error } = {};
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  render() {
    if (this.state.error) return <p className="component-preview__error">This example could not render here. Open it in Storybook.</p>;
    return this.props.children;
  }
}

/** A live story with Preview and Code tabs, like the shadcn/ui and HeroUI docs. */
export function ComponentPreview({
  slug,
  exportName,
  code,
  html,
}: {
  slug: string;
  exportName: string;
  code: string;
  html: string;
}) {
  return (
    <Tabs className="component-preview">
      <TabList aria-label="Example view" className="component-preview__tabs">
        <Tab id="preview">Preview</Tab>
        <Tab id="code">Code</Tab>
      </TabList>
      <TabPanel id="preview" className="component-preview__canvas">
        <StoryErrorBoundary>
          <Suspense fallback={<Spinner />}>
            <LiveStory slug={slug} exportName={exportName} />
          </Suspense>
        </StoryErrorBoundary>
      </TabPanel>
      <TabPanel id="code" className="component-preview__code">
        <CodePanel code={code} html={html} label={`${slug}.tsx`} />
      </TabPanel>
    </Tabs>
  );
}
