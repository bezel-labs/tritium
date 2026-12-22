'use client';

import { createThemeSelector } from '@bezel-labs/loupe';
import { CONTEXTS } from '@bezel-labs/tritium';
import { clearLiveColorScheme, setLiveTheme } from '@tritium/storybook/foundations/live-theme';
import { useSyncExternalStore } from 'react';
import { CONTEXT_STORAGE_KEY } from '@/lib/site';

export const selector = createThemeSelector(CONTEXTS);
const serverSnapshot = { ...selector.getSnapshot(), selected: 'default' };

export function useTheme() {
  return useSyncExternalStore(selector.subscribe, selector.getSnapshot, () => serverSnapshot);
}

export function bindTheme() {
  return selector.subscribe(({ selected, live }) => {
    if (live) return setLiveTheme(selected);
    clearLiveColorScheme();
    const classes = document.documentElement.classList;
    CONTEXTS.forEach((name) => name !== 'default' && classes.toggle(name, name === selected));
    if (window.parent !== window) return;
    try {
      window.localStorage.setItem(CONTEXT_STORAGE_KEY, selected);
    } catch {
      // Storage can be unavailable in private mode.
    }
  });
}
