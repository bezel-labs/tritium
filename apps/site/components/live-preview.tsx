'use client';

import { DEFAULT_PARENT_ORIGINS, isOriginAllowed, startLivePreviewReceiver } from '@bezel-labs/crystal';
import { scopeLiveThemes, syncLiveColorScheme } from '@tritium/storybook/foundations/live-theme';
import { useEffect } from 'react';
import { bindTheme, selector } from './use-context';

const extraOrigins = (process.env.NEXT_PUBLIC_LIVE_PREVIEW_ORIGINS ?? '').split(',').filter(Boolean);
const allowedOrigins = [...DEFAULT_PARENT_ORIGINS, ...extraOrigins];
if (process.env.NODE_ENV === 'development') allowedOrigins.push('http://localhost:4207');

export function LivePreview() {
  useEffect(() => {
    const unbind = bindTheme();
    const disconnect = selector.connect((origin) => isOriginAllowed(origin, allowedOrigins));
    const receiver = startLivePreviewReceiver({
      allowedOrigins,
      onApply: () => {
        selector.setFallbackThemes(scopeLiveThemes());
        // A live update can change the selected theme's background without changing the
        // selection, so re-read the scheme after every update.
        syncLiveColorScheme();
      },
    });
    return () => {
      receiver.stop();
      disconnect();
      unbind();
    };
  }, []);
  return null;
}
