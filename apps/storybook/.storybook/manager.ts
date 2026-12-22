import { createLivePreviewRelay, DEFAULT_PARENT_ORIGINS } from '@bezel-labs/crystal';
import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

// Brands the sidebar with the Tritium logo (public/, from the logo pack), following the OS
// light or dark preference as Storybook's default theme does. The logo goes in brandTitle as an
// <img> so it can have a fixed height: as brandImage, Storybook sizes it from the SVG's own
// width, which fills the whole sidebar.
const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const logo = dark ? './tritium-logo-white.svg' : './tritium-logo-black.svg';
addons.setConfig({
  theme: create({
    base: dark ? 'dark' : 'light',
    brandTitle: `<img src="${logo}" alt="Tritium" style="display:block;height:24px;width:auto">`,
    brandUrl: 'https://tritium.bezel.new',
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
