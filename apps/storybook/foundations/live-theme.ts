import { DEFAULT_STYLE_ID } from '@bezel-labs/crystal'
import { CONTEXTS } from '@bezel-labs/tritium'

// Live themes belong to the embedded project. A name such as "dark" must never
// activate the library's own .dark palette, even when only one token differs.
export const liveSelector = (name: string) => `[data-bezel-theme="${name}"]`

export function scopeLiveThemes() {
  const sheet = document.querySelector<HTMLStyleElement>(`style#${DEFAULT_STYLE_ID}`)?.sheet
  const names = new Set(['default'])
  for (const rule of Array.from(sheet?.cssRules ?? [])) {
    if (!(rule instanceof CSSStyleRule)) continue
    const match = /^\.([a-zA-Z][a-zA-Z0-9_-]*)$/.exec(rule.selectorText)
    if (!match) continue
    names.add(match[1])
    rule.selectorText = liveSelector(match[1])
  }
  return [...names]
}

export function setLiveTheme(name: string) {
  const root = document.documentElement
  for (const bundled of CONTEXTS) {
    if (bundled !== 'default') root.classList.remove(bundled)
  }
  if (root.dataset.bezelTheme !== name) root.dataset.bezelTheme = name
}
