import { CONTEXTS } from '@bezel-labs/tritium';
import { CONTEXT_STORAGE_KEY } from '@/lib/site';

/** Each Bezel context is a class on <html> (variables.css); "default" is plain :root. */
export function applyContext(context: string) {
  const root = document.documentElement;
  CONTEXTS.forEach((name) => name !== 'default' && root.classList.toggle(name, name === context));
  try {
    window.localStorage.setItem(CONTEXT_STORAGE_KEY, context);
  } catch {
    // Storage unavailable (private mode): the choice just won't persist.
  }
}

/**
 * Runs before first paint (inlined in <head>) so a saved dark context doesn't flash light.
 * Same order as @bezel-labs/loupe's resolveInitialContext: ?context=, then localStorage.
 */
export function contextScript() {
  const contexts = JSON.stringify(CONTEXTS.filter((name) => name !== 'default'));
  const key = JSON.stringify(CONTEXT_STORAGE_KEY);
  return `(function(){try{var c=${contexts};var q=new URLSearchParams(location.search).get('context');var s=q||localStorage.getItem(${key});if(c.indexOf(s)>-1)document.documentElement.classList.add(s)}catch(e){}})()`;
}
