import { CONTEXTS } from '@bezel-labs/tritium'

/** Each Bezel context maps to a class on <html> (variables.css); "default" is plain :root. */
export function applyContext(context: string) {
  const root = document.documentElement
  CONTEXTS.forEach((name) => name !== 'default' && root.classList.toggle(name, name === context))
  try {
    window.localStorage.setItem('radium-context', context) // key loupe reads on next load
  } catch {
    // storage unavailable (private mode, sandboxed iframe) — selection just won't persist
  }
}
