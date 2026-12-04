import { createLivePreviewRelay } from '@bezel-labs/crystal';
import { addons } from 'storybook/manager-api';

// Open on the website page when the URL doesn't ask for anything else.
const url = new URL(window.location.href);
if (!url.searchParams.has('path')) {
  url.searchParams.set('path', '/story/pages-ledger-website--default');
  window.history.replaceState(null, '', url);
}

// Full-page demos have no controls, so give them the height of the addon panel.
addons.setConfig({
  layoutCustomisations: {
    showPanel: ({ storyId }, defaultValue) => (storyId?.startsWith('pages-') ? false : defaultValue),
  },
});

// Bezel embeds this Storybook; the manager forwards live-preview messages
// one hop down to the preview iframe, where the receiver (preview.tsx) applies them.
createLivePreviewRelay({
  allowedOrigins: ['https://app.bezel.new'],
  getTargetWindow: () =>
    (document.getElementById('storybook-preview-iframe') as HTMLIFrameElement | null)?.contentWindow,
  targetOrigin: window.location.origin,
});
