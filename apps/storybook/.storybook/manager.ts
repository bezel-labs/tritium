import { createLivePreviewRelay, DEFAULT_PARENT_ORIGINS } from '@bezel-labs/crystal';

// Forwards live-preview messages from the host app to the preview iframe.
// STORYBOOK_ALLOWED_ORIGINS (comma-separated) trusts extra hosts.
const extraOrigins = (process.env.STORYBOOK_ALLOWED_ORIGINS ?? '').split(',').filter(Boolean);

if (window.location.hostname === 'localhost') extraOrigins.push('http://localhost:4207');

createLivePreviewRelay({
  allowedOrigins: [...DEFAULT_PARENT_ORIGINS, ...extraOrigins],
  getTargetWindow: () =>
    (document.getElementById('storybook-preview-iframe') as HTMLIFrameElement | null)?.contentWindow,
  targetOrigin: window.location.origin,
});
