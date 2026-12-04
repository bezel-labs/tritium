import { createLivePreviewRelay, DEFAULT_PARENT_ORIGINS } from '@bezel-labs/crystal';
import { addons } from 'storybook/manager-api';

// Full-page demos have no controls, so give them the height of the addon panel.
addons.setConfig({
  layoutCustomisations: {
    showPanel: ({ storyId }, defaultValue) => (storyId?.startsWith('pages-') ? false : defaultValue),
  },
});

// Forwards live-preview messages from the host app to the preview iframe.
// STORYBOOK_ALLOWED_ORIGINS (comma-separated) trusts extra hosts.
const extraOrigins = (process.env.STORYBOOK_ALLOWED_ORIGINS ?? '').split(',').filter(Boolean);

createLivePreviewRelay({
  allowedOrigins: [...DEFAULT_PARENT_ORIGINS, ...extraOrigins],
  getTargetWindow: () =>
    (document.getElementById('storybook-preview-iframe') as HTMLIFrameElement | null)?.contentWindow,
  targetOrigin: window.location.origin,
});
