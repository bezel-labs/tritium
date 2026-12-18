'use client';

import { Toggle, ToggleGroup } from '@bezel-labs/tritium';
import { readToken, toRgba, useTokenVersion } from '@tritium/storybook/foundations/token-environment';
import { useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react';
import { Button as AriaButton } from 'react-aria-components';
import { contextLabel } from '../theme-switcher';
import { applyContext, useActiveContext, useContexts } from '../use-context';

const subscribeNothing = () => () => {};

/**
 * Values are read from the live CSS variables, which only exist in the browser. Renders the
 * fallback on the server and the children once mounted, re-rendering when tokens change.
 */
export function Live({ children, fallback = null }: { children: () => ReactNode; fallback?: ReactNode }) {
  const mounted = useSyncExternalStore(subscribeNothing, () => true, () => false);
  useTokenVersion();
  return <>{mounted ? children() : fallback}</>;
}

export { readToken };

/** `#rrggbb` for a variable's current value, or undefined. */
export function hexOf(name: string) {
  const rgba = toRgba(readToken(`--${name}`) ?? '');
  if (!rgba) return undefined;
  const [r, g, b, a] = rgba;
  return `#${[r, g, b, ...(a < 255 ? [a] : [])].map((n) => n.toString(16).padStart(2, '0')).join('')}`;
}

function luminance([r, g, b]: number[]) {
  const [lr, lg, lb] = [r, g, b].map((c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
}

/** WCAG contrast between two variables, or undefined when either doesn't resolve. */
export function contrastOf(foreground: string, background: string) {
  const fg = toRgba(readToken(`--${foreground}`) ?? '');
  const bg = toRgba(readToken(`--${background}`) ?? '');
  if (!fg || !bg) return undefined;
  const [hi, lo] = [luminance(fg), luminance(bg)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** A swatch, bar or tile that copies `var(--name)` when pressed, and says so. */
export function CopyToken({
  name,
  className,
  style,
  children,
}: {
  name: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <AriaButton
      className={className ? `copy-token ${className}` : 'copy-token'}
      style={style}
      aria-label={`Copy var(--${name})`}
      onPress={async () => {
        await navigator.clipboard.writeText(`var(--${name})`);
        setCopied(true);
        setTimeout(() => setCopied(false), 1200);
      }}
    >
      {children}
      <span className="copy-token__flash" data-visible={copied || undefined} aria-live="polite">
        {copied ? 'Copied' : ''}
      </span>
    </AriaButton>
  );
}

/** Switch the context from the page itself; everything on it re-reads its values. */
export function ContextToggle() {
  const contexts = useContexts();
  const context = useActiveContext();
  return (
    <div className="context-toggle">
      <span className="context-toggle__label">Viewing</span>
      <ToggleGroup
        aria-label="Context"
        selectionMode="single"
        disallowEmptySelection
        size="sm"
        selectedKeys={[context]}
        onSelectionChange={(keys) => {
          const [next] = [...keys];
          if (next != null) applyContext(String(next));
        }}
      >
        {contexts.map((name) => (
          <Toggle key={name} id={name}>
            {contextLabel(name)}
          </Toggle>
        ))}
      </ToggleGroup>
    </div>
  );
}
