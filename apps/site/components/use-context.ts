'use client';

import { CONTEXTS } from '@bezel-labs/tritium';
import { setLiveTheme } from '@tritium/storybook/foundations/live-theme';
import { useSyncExternalStore } from 'react';
import { CONTEXT_STORAGE_KEY } from '@/lib/site';

export type Theme = { id: string; label: string };
let labels = new Map<string, string>();
export function contextLabel(name: string) {
  return labels.get(name) ?? name.charAt(0).toUpperCase() + name.slice(1);
}

let contexts: readonly string[] = CONTEXTS;
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-bezel-theme'] });
  return () => {
    listeners.delete(onChange);
    observer.disconnect();
  };
}

export function useContexts() {
  return useSyncExternalStore(subscribe, () => contexts, () => CONTEXTS);
}

export function readContext() {
  const live = document.documentElement.dataset.bezelTheme;
  if (live) return live;
  const classes = document.documentElement.classList;
  return contexts.find((name) => name !== 'default' && classes.contains(name)) ?? 'default';
}

export function useActiveContext() {
  return useSyncExternalStore(subscribe, readContext, () => 'default');
}

export function applyContext(context: string) {
  if (!contexts.includes(context)) return;
  if (document.documentElement.dataset.bezelTheme) return setLiveTheme(context);
  const classes = document.documentElement.classList;
  contexts.forEach((name) => name !== 'default' && classes.toggle(name, name === context));
  if (window.parent !== window) return;
  try {
    window.localStorage.setItem(CONTEXT_STORAGE_KEY, context);
  } catch {
    // Storage unavailable in private mode.
  }
}

/** Replace the full project list, removing a renamed or deleted theme's class as well. */
export function syncContexts(next: readonly string[], selected: string, themes: Theme[] = []) {
  labels = new Map(themes.map(({ id, label }) => [id, label]));
  contexts = next;
  setLiveTheme(next.includes(selected) ? selected : 'default');
  listeners.forEach((notify) => notify());
}
