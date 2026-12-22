import { createLivePreviewRelay, DEFAULT_PARENT_ORIGINS } from '@bezel-labs/crystal';
import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

// Brands the sidebar with the Tritium logo (public/, from the logo pack), following the OS
// light or dark preference as Storybook's default theme does.
const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
addons.setConfig({
  theme: create({
    base: dark ? 'dark' : 'light',
    brandTitle: 'Tritium',
    brandUrl: 'https://tritium.bezel.new',
    brandImage: dark ? './tritium-logo-white.svg' : './tritium-logo-black.svg',
    brandTarget: '_self',
  }),
});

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
