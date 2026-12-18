'use client';

import { DEFAULT_PARENT_ORIGINS, isOriginAllowed, startLivePreviewReceiver } from '@bezel-labs/crystal';
import { resolveInitialContext } from '@bezel-labs/loupe';
import { CONTEXTS } from '@bezel-labs/tritium';
import { scopeLiveThemes } from '@tritium/storybook/foundations/live-theme';
import { readActiveContext } from '@tritium/storybook/foundations/token-environment';
import { useEffect } from 'react';
import { applyContext, syncContexts, type Theme } from './use-context';

const extraOrigins = (process.env.NEXT_PUBLIC_LIVE_PREVIEW_ORIGINS ?? '').split(',').filter(Boolean);
const allowedOrigins = [...DEFAULT_PARENT_ORIGINS, ...extraOrigins];
if (process.env.NODE_ENV === 'development') allowedOrigins.push('http://localhost:4207');

function isTheme(value: unknown): value is Theme {
  const theme = value as Partial<Theme> | null;
  return typeof theme?.id === 'string' && /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(theme.id) && typeof theme.label === 'string';
}

export function LivePreview() {
  useEffect(() => {
    if (window.parent === window) return;
    let names: readonly string[] = CONTEXTS;
    let hasProjectList = false;
    let pending: string | undefined = resolveInitialContext();

    function select(event: MessageEvent) {
      if (event.source !== window.parent || !isOriginAllowed(event.origin, allowedOrigins)) return;
      if (event.data?.type !== 'radium-context:set') return;
      const name = event.data.context === '$root' ? 'default' : event.data.context;
      if (typeof name !== 'string' || !/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(name)) return;
      const themes: unknown = event.data.themes;
      if (Array.isArray(themes) && themes.every(isTheme)) {
        hasProjectList = true;
        names = [...new Set(['default', ...themes.map(({ id }) => id)])];
        syncContexts(names, name, themes);
        return;
      }
      pending = names.includes(name) ? undefined : name;
      applyContext(name);
    }

    const receiver = startLivePreviewReceiver({
      allowedOrigins,
      onApply() {
        const cssNames = scopeLiveThemes();
        if (hasProjectList) return;
        names = cssNames;
        syncContexts(names, pending ?? readActiveContext());
        pending = undefined;
      },
    });
    window.addEventListener('message', select);
    window.parent.postMessage({ type: 'radium-context:ready' }, '*');
    return () => {
      window.removeEventListener('message', select);
      receiver.stop();
    };
  }, []);
  return null;
}
