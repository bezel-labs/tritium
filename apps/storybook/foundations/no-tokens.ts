import { DEFAULT_STYLE_ID } from '@bezel-labs/crystal'
import variablesCss from '@bezel-labs/tritium/variables.css?raw'

// "No tokens" mode shows components the way an app without Bezel's variables.css sees them.
// Rather than removing stylesheets (Storybook's build may merge variables.css with other CSS),
// it sets every Bezel token to `initial`. That makes each one invalid, so every
// var(--token, <default>) in the components uses its hard-coded default. Live themes are
// covered by re-reading their token names after every live update.

const STYLE_ID = 'tritium-no-tokens'
const tokenPattern = /(--[a-zA-Z0-9-]+)\s*:/g

function bundledTokenNames() {
  return [...variablesCss.matchAll(tokenPattern)].map((match) => match[1])
}

function liveTokenNames() {
  const sheet = document.querySelector<HTMLStyleElement>(`style#${DEFAULT_STYLE_ID}`)?.sheet
  const names: string[] = []
  for (const rule of Array.from(sheet?.cssRules ?? [])) {
    if (!(rule instanceof CSSStyleRule)) continue
    for (const property of Array.from(rule.style)) if (property.startsWith('--')) names.push(property)
  }
  return names
}

let enabled = false

/** Whether no-tokens mode is on. While it is, live theme updates are ignored. */
export function isNoTokens() {
  return enabled
}

/** Turns no-tokens mode on or off. Safe to call repeatedly. */
export function setNoTokens(on: boolean) {
  enabled = on
  document.getElementById(STYLE_ID)?.remove()
  if (!on) return
  const names = new Set([...bundledTokenNames(), ...liveTokenNames()])
  names.forEach((name) => name.startsWith('--tritium-') && names.delete(name))
  const declarations = [...names].map((name) => `  ${name}: initial !important;`).join('\n')
  const style = document.createElement('style')
  style.id = STYLE_ID
  // `*` too, so a token redeclared on any element (a live theme scope, a story) is cleared.
  style.textContent = `:root, :root * {\n${declarations}\n}`
  document.head.append(style)
}

/**
 * Runs `apply` with the tokens visible, then restores no-tokens mode. Context and live theme
 * changes read the theme's real --background to pick the color scheme, and the mask would
 * hide it. Everything runs in one task, so nothing paints in between. Re-applying the mask
 * afterwards also picks up token names a live update added.
 */
export function withTokensVisible(apply: () => void, noTokens = enabled) {
  setNoTokens(false)
  apply()
  setNoTokens(noTokens)
}
