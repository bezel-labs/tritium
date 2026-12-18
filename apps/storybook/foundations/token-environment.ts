import { useSyncExternalStore } from 'react'
import { CONTEXTS } from '@bezel-labs/tritium'

/**
 * Live view of the Bezel variables on <html>. The Storybook decorator switches the context by
 * toggling a class on <html>, and Bezel's live preview rewrites <style> tags, so one observer on
 * both tells the documentation views to read their values again.
 */

let version = 0
const listeners = new Set<() => void>()
let observer: MutationObserver | undefined

function notify() {
  version += 1
  listeners.forEach((listener) => listener())
}

export function subscribeTokens(listener: () => void) {
  if (listeners.size === 0) {
    observer = new MutationObserver(notify)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style', 'data-bezel-theme'] })
    observer.observe(document.head, { childList: true, characterData: true, subtree: true })
  }
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) observer?.disconnect()
  }
}

/** Changes whenever the active context or the token CSS changes. Use it to re-read values. */
export function useTokenVersion() {
  return useSyncExternalStore(subscribeTokens, () => version, () => 0)
}

/** The active Bezel context: the class on <html> that matches a known context, else "default". */
export function readActiveContext(): string {
  const live = document.documentElement.dataset.bezelTheme
  if (live) return live
  const classes = document.documentElement.classList
  return CONTEXTS.find((name) => name !== 'default' && classes.contains(name)) ?? 'default'
}

/** The value of a CSS variable as it resolves right now, or `undefined` when it has none. */
export function readToken(cssVar: string): string | undefined {
  const value = getComputedStyle(document.documentElement).getPropertyValue(cssVar).trim()
  return value === '' ? undefined : value
}

let canvas: CanvasRenderingContext2D | null | undefined

/** `[r, g, b, a]` (0-255) for any CSS color the browser understands, or `undefined` if it can't be parsed. */
export function toRgba(color: string): [number, number, number, number] | undefined {
  if (typeof CSS !== 'undefined' && !CSS.supports('color', color)) return undefined
  canvas ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true })
  if (!canvas) return undefined
  canvas.clearRect(0, 0, 1, 1)
  canvas.fillStyle = color
  canvas.fillRect(0, 0, 1, 1)
  const [r, g, b, a] = canvas.getImageData(0, 0, 1, 1).data
  return [r, g, b, a]
}

/** `#rrggbb` (or `#rrggbbaa` when translucent) for a CSS color, or `undefined` if it can't be parsed. */
export function toHex(color: string): string | undefined {
  const rgba = toRgba(color)
  if (!rgba) return undefined
  const [r, g, b, a] = rgba
  return `#${[r, g, b, ...(a < 255 ? [a] : [])].map((n) => n.toString(16).padStart(2, '0')).join('')}`
}

function luminance([r, g, b]: number[]) {
  const [lr, lg, lb] = [r, g, b].map((c) => {
    const v = c / 255
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb
}

function contrast(a: number[], b: number[]) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

/** Whichever of the page's foreground or background variable reads better on the given color. */
export function readableOn(color: string): '--foreground' | '--background' {
  const bg = toRgba(color)
  const fg = toRgba(readToken('--foreground') ?? '')
  const page = toRgba(readToken('--background') ?? '')
  if (!bg || !fg || !page) return '--foreground'
  return contrast(bg, fg) >= contrast(bg, page) ? '--foreground' : '--background'
}
