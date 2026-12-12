'use client';

import { DEFAULT_PARENT_ORIGINS, startLivePreviewReceiver } from '@bezel-labs/crystal';
import { useEffect } from 'react';

// Extra hosts allowed to stream tokens in (comma-separated), e.g. a local Bezel app.
const extraOrigins = (process.env.NEXT_PUBLIC_LIVE_PREVIEW_ORIGINS ?? '').split(',').filter(Boolean);

/**
 * Lets Bezel restyle this page live. When Bezel embeds the site, it posts the edited tokens as CSS
 * (and any new Google Fonts); the receiver validates them and injects a <style> that overrides
 * variables.css until the page reloads. Same receiver Storybook runs.
 */
export function LivePreview() {
  useEffect(() => {
    const receiver = startLivePreviewReceiver({ allowedOrigins: [...DEFAULT_PARENT_ORIGINS, ...extraOrigins] });
    return () => receiver.stop();
  }, []);
  return null;
}
