'use client';

import { CONTEXTS } from '@bezel-labs/tritium';
import { useSyncExternalStore } from 'react';

/** The active Bezel context: the class on <html> that names one, else "default". */
function readContext() {
  const classes = document.documentElement.classList;
  return CONTEXTS.find((name) => name !== 'default' && classes.contains(name)) ?? 'default';
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  return () => observer.disconnect();
}

/**
 * The live context, shared by every control that switches it (header, hero card). Each one
 * writes the <html> class through applyContext; this reads it back, so they never disagree.
 */
export function useActiveContext() {
  return useSyncExternalStore(subscribe, readContext, () => 'default');
}
