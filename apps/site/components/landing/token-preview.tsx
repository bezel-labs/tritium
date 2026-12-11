'use client';

import { Toggle, ToggleGroup } from '@bezel-labs/tritium';
import { useSyncExternalStore, type CSSProperties } from 'react';

/**
 * A preview of Bezel design-guide choices, shared by every control on the landing page (the
 * hero "Try a token" card). The choices are applied as CSS variables to the landing
 * page only; the header, sidebar and the rest of the site keep the real tokens.
 */

type Choice = { id: string; label: string; vars: Record<string, string>; swatch?: string };

/** Primary directions: hues from the Bezel palette. `token` is the real primary. */
export const HUES: Choice[] = [
  { id: 'token', label: 'Your token', vars: {}, swatch: 'var(--site-token-primary)' },
  ...[
    ['digital-blue', 'Blue'],
    ['emerald-green', 'Emerald'],
    ['deep-orange', 'Orange'],
    ['hot-pink', 'Pink'],
  ].map(([hue, label]) => ({ id: hue, label, vars: {}, swatch: `var(--${hue}-600)` })),
];

const PALETTE_STEPS = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'];
const neighbour = (shade: string, offset: number) =>
  PALETTE_STEPS[Math.min(PALETTE_STEPS.length - 1, Math.max(0, PALETTE_STEPS.indexOf(shade) + offset))];

export const CORNERS: Choice[] = [
  {
    id: 'sharp',
    label: 'Sharp',
    vars: { '--radius-sm': 'var(--size-0-5)', '--radius-md': 'var(--size-0-5)', '--radius-lg': 'var(--size-1)', '--radius-xl': 'var(--size-1)' },
  },
  { id: 'token', label: 'Your tokens', vars: {} },
  {
    id: 'round',
    label: 'Round',
    vars: { '--radius-sm': 'var(--size-2)', '--radius-md': 'var(--size-3)', '--radius-lg': 'var(--size-4)', '--radius-xl': 'var(--size-6)' },
  },
];

export const TYPEFACES: Choice[] = [
  { id: 'token', label: 'Sans', vars: {} },
  { id: 'serif', label: 'Serif', vars: { '--font-sans': 'var(--font-serif)' } },
  { id: 'mono', label: 'Mono', vars: { '--font-sans': 'var(--font-mono)' } },
];

export type Selection = {
  hue: string;
  shade: string;
  corners: string;
  typeface: string;
};

const DEFAULT: Selection = { hue: 'token', shade: '600', corners: 'token', typeface: 'token' };
let selection: Selection = DEFAULT;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setPreview<K extends keyof Selection>(key: K, value: Selection[K]) {
  selection = { ...selection, [key]: value };
  listeners.forEach((listener) => listener());
}

/** Back to the real tokens for every choice. */
export function resetPreview() {
  selection = DEFAULT;
  listeners.forEach((listener) => listener());
}

/** Whether anything differs from the real tokens. */
export const isPreviewing = (current: Selection) =>
  current.hue !== 'token' || current.corners !== 'token' || current.typeface !== 'token';

/** The current selection, shared by every control on the page. */
export function usePreview() {
  return useSyncExternalStore(subscribe, () => selection, () => DEFAULT);
}

/** The CSS variables the selection overrides; empty when everything is the real token. */
export function previewVars(current: Selection) {
  const vars: Record<string, string> = {};
  if (current.hue !== 'token') {
    vars['--primary'] = `var(--${current.hue}-${current.shade})`;
    vars['--primary-hover'] = `var(--${current.hue}-${neighbour(current.shade, -1)})`;
    vars['--primary-active'] = `var(--${current.hue}-${neighbour(current.shade, 1)})`;
    vars['--ring'] = `var(--${current.hue}-${neighbour(current.shade, -1)})`;
  }
  Object.assign(vars, CORNERS.find((c) => c.id === current.corners)?.vars ?? {});
  Object.assign(vars, TYPEFACES.find((c) => c.id === current.typeface)?.vars ?? {});
  return vars;
}

export const asStyle = (vars: Record<string, string>) => vars as CSSProperties;

type ChoiceKey = 'hue' | 'corners' | 'typeface';
const OPTIONS: Record<ChoiceKey, Choice[]> = { hue: HUES, corners: CORNERS, typeface: TYPEFACES };

/** One choice of the preview. `compact` shows hue swatches without their names. */
export function PreviewControl({ name, label, compact = false }: { name: ChoiceKey; label: string; compact?: boolean }) {
  const current = usePreview();
  const id = `preview-${name}-${compact ? 'compact' : 'full'}`;
  return (
    <div className={compact ? 'preview-control preview-control--compact' : 'preview-control'}>
      <span className="preview-control__label" id={id}>
        {label}
      </span>
      <ToggleGroup
        aria-labelledby={id}
        selectionMode="single"
        disallowEmptySelection
        size="sm"
        selectedKeys={[current[name]]}
        onSelectionChange={(keys) => {
          const [next] = [...keys];
          if (next != null) setPreview(name, String(next));
        }}
      >
        {OPTIONS[name].map((choice) => (
          <Toggle key={choice.id} id={choice.id} aria-label={compact && choice.swatch ? choice.label : undefined}>
            {choice.swatch && <span className="preview-control__swatch" style={{ background: choice.swatch }} aria-hidden="true" />}
            {!(compact && choice.swatch) && choice.label}
          </Toggle>
        ))}
      </ToggleGroup>
    </div>
  );
}

// ---------- Contrast, measured from the live variables ----------

function resolveRgb(element: HTMLElement, value: string) {
  const probe = document.createElement('span');
  probe.style.color = value;
  probe.style.display = 'none';
  element.appendChild(probe);
  const resolved = getComputedStyle(probe).color;
  probe.remove();
  const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  if (!ctx || !resolved) return null;
  ctx.fillStyle = '#000';
  ctx.fillStyle = resolved;
  ctx.fillRect(0, 0, 1, 1);
  return Array.from(ctx.getImageData(0, 0, 1, 1).data.slice(0, 3));
}

function luminance(rgb: number[]) {
  const [r, g, b] = rgb.map((v) => {
    const x = v / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast between two CSS colors (variables allowed), resolved on an element. */
export function contrastBetween(element: HTMLElement, foreground: string, background: string) {
  const fg = resolveRgb(element, foreground);
  const bg = resolveRgb(element, background);
  if (!fg || !bg) return null;
  const [hi, lo] = [luminance(fg), luminance(bg)].sort((a, b) => b - a);
  return (hi + 0.05) / (lo + 0.05);
}

/** WCAG contrast of --primary-foreground on --primary, as they resolve on an element. */
export const primaryContrast = (element: HTMLElement) =>
  contrastBetween(element, 'var(--primary-foreground)', 'var(--primary)');
