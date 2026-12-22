import type { Preview } from '@storybook/react-vite'
import { addons } from 'storybook/preview-api'
import { loadGoogleFonts, startLivePreviewReceiver } from '@bezel-labs/crystal'
import { resolveInitialContext, DEFAULT_CONTEXT } from '@bezel-labs/loupe'
import { Controls, Description, Heading, Stories, Title } from '@storybook/addon-docs/blocks'
import '@bezel-labs/tritium/variables.css'
import './preview.css'
import { CONTEXTS, FONTS } from '@bezel-labs/tritium'
import { scopeLiveThemes, setLiveTheme, syncLiveColorScheme } from '../foundations/live-theme'
import { readActiveContext } from '../foundations/token-environment'
import { applyContext } from '../foundations/apply-context'
import { isNoTokens, setNoTokens, withTokensVisible } from '../foundations/no-tokens'

// Load the fonts Bezel generated (packages/tritium/src/bezel/fonts.ts). Re-runs on HMR when `npm run tokens`
// rewrites that file; the crystal receiver below also handles live font changes from Bezel.
loadGoogleFonts(FONTS.map(({ family, weights }) => ({ family, weights: [...weights] })))

// Receives live token CSS from Bezel (relayed by .storybook/manager.ts).
// The manager re-posts each message to this iframe, so the message arrives with the
// manager's origin (this same origin), not Bezel's. Allow both.
startLivePreviewReceiver({
  allowedOrigins: ['https://app.bezel.new', window.location.origin],
  onApply() {
    scopeLiveThemes()
    // No tokens mode ignores live updates: it keeps the context and scheme it had when it was
    // turned on, and only masks any token names the update added. Leaving the mode reapplies
    // the context, which picks up the latest live theme.
    if (isNoTokens()) return setNoTokens(true)
    setLiveTheme(readActiveContext())
    syncLiveColorScheme()
  },
})

// The decorator below only runs for stories rendered into this document. Docs pages with no inline
// story (the Foundations MDX pages) need the context too,
// so apply it on load and whenever the toolbar changes.
applyContext(resolveInitialContext({ contexts: [...CONTEXTS] }))
addons.getChannel().on('globalsUpdated', ({ globals }: { globals: { context?: string; tokens?: string } }) => {
  withTokensVisible(() => globals.context && applyContext(globals.context), globals.tokens === 'none')
})

// Group props into collapsible sections in every docs table, like react-aria.adobe.com.
// First matching rule wins. Props that match nothing (isPending, isDisabled, children…)
// stay at the top, ungrouped. The array order is also the section order.
const categoryRules: [category: string, test: (name: string) => boolean][] = [
  ['Events', (name) => /^on[A-Z]/.test(name)],
  ['Styling', (name) => ['style', 'className'].includes(name)],
  ['Forms', (name) => /^form/.test(name) || ['name', 'value', 'type'].includes(name)],
  ['Accessibility', (name) => name.startsWith('aria-')],
  [
    'Advanced',
    (name) =>
      [
        'id', 'slot', 'render', 'autoFocus', 'excludeFromTabOrder', 'preventFocusOnPress',
        // Global HTML attributes and React internals that come along with ComponentProps<>.
        'dir', 'lang', 'hidden', 'inert', 'translate', 'suppressHydrationWarning', 'ref', 'key',
      ].includes(name),
  ],
];

const categoryOrder = categoryRules.map(([category]) => category);
const rankOf = (category?: string) => (category ? categoryOrder.indexOf(category) : -1);

const preview: Preview = {
  // URL ?context= / ?globals=context:<name> → localStorage → "default".
  initialGlobals: { context: resolveInitialContext({ contexts: [...CONTEXTS] }), tokens: 'bezel' },
  globalTypes: {
    context: {
      description: 'Bezel context',
      toolbar: {
        title: 'Context',
        icon: 'paintbrush',
        items: CONTEXTS.map((value) => ({ value, title: value })),
        dynamicTitle: true,
      },
    },
    tokens: {
      description: 'Load Bezel tokens, or show the hard-coded defaults an app without them gets',
      toolbar: {
        title: 'Tokens',
        icon: 'contrast',
        items: [
          { value: 'bezel', title: 'Bezel tokens' },
          { value: 'none', title: 'No tokens (defaults)' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, { globals }) => {
      withTokensVisible(() => applyContext(globals.context ?? DEFAULT_CONTEXT), globals.tokens === 'none')
      return <Story />
    },
  ],
  argTypesEnhancers: [
    ({ argTypes }) =>
      Object.fromEntries(
        Object.entries(argTypes)
          .map(([name, argType]) => {
            const category =
              argType.table?.category ?? categoryRules.find(([, test]) => test(name))?.[0];
            return [
              name,
              category && !argType.table?.category
                ? { ...argType, table: { ...argType.table, category } }
                : argType,
            ] as const;
          })
          // Ungrouped props first, then sections in categoryRules order (sort is stable).
          .sort(([, a], [, b]) => rankOf(a.table?.category) - rankOf(b.table?.category)),
      ),
  ],
  parameters: {
    docs: {
      // Every component docs page: examples first, then the props table (autodocs puts the
      // props table first).
      page: () => (
        <>
          <Title />
          <Description />
          <Stories title="Examples" includePrimary />
          <Heading>Props</Heading>
          <Controls />
        </>
      ),
    },
    options: {
      storySort: {
        order: [
          'Foundations',
          ['Colors', 'Typography', 'Spacing', 'Border Radius', 'Border Width'],
          'Pages',
          ['Auth', 'Dashboard', 'Marketing'],
          'Components',
        ],
      },
    },

    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    a11y: {
      // Report accessibility violations in the test UI without failing the run.
      test: 'todo'
    }
  },
};

export default preview;