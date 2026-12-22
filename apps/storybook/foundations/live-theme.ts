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
  syncLiveColorScheme()
}

// Live themes arrive as plain CSS without a color-scheme, and setLiveTheme removes the
// bundled .dark class. Components' defaults use light-dark(), so set the scheme from how
// light the live theme's background is. Call this after every live CSS update.
export function syncLiveColorScheme() {
  const root = document.documentElement
  if (!root.dataset.bezelTheme) return clearLiveColorScheme()
  const lightness = backgroundLightness(getComputedStyle(root).getPropertyValue('--background'))
  root.style.colorScheme = lightness === null ? '' : lightness < 0.5 ? 'dark' : 'light'
}

/** Bundled contexts set their scheme through their own classes. */
export function clearLiveColorScheme() {
  document.documentElement.style.removeProperty('color-scheme')
}

/** Perceived lightness from 0 to 1 of a CSS color, or null when it can't be read. */
function backgroundLightness(value: string): number | null {
  const color = value.trim()
  if (!color) return null
  const probe = document.createElement('span')
  probe.style.color = color
  document.body.append(probe)
  const resolved = getComputedStyle(probe).color
  probe.remove()
  const oklch = /^oklch\(\s*([\d.]+)(%?)/.exec(resolved) ?? /^oklch\(\s*([\d.]+)(%?)/.exec(color)
  if (oklch) return Number(oklch[1]) / (oklch[2] ? 100 : 1)
  const rgb = /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/.exec(resolved)
  if (!rgb) return null
  const [r, g, b] = rgb.slice(1, 4).map((channel) => Number(channel) / 255)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
