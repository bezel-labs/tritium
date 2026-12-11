'use client';

import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CONTEXTS,
  Meter,
  Toggle,
  ToggleGroup,
} from '@bezel-labs/tritium';
import { useEffect, useRef, useState } from 'react';
import { isPreviewing, PreviewControl, primaryContrast, resetPreview, usePreview } from './token-preview';
import { ResetIcon } from '../icons';
import { applyContext } from '../apply-context';
import { contextLabel } from '../theme-switcher';
import { useActiveContext } from '../use-context';

const SEMANTIC = ['primary', 'secondary', 'tertiary', 'success', 'warning', 'destructive'] as const;

/** The semantic colors, painted straight from the Bezel variables, so they follow the context. */
export function SemanticColorsCard() {
  return (
    <Card className="token-card">
      <CardHeader>
        <CardTitle>Semantic colors</CardTitle>
        <CardDescription>From your Bezel token file</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="swatch-grid">
          {SEMANTIC.map((name) => (
            <li key={name}>
              <span className="swatch-grid__chip" style={{ background: `var(--${name})` }} />
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

/** Try a Bezel token edit on this page: the same selection drives the playground below. */
export function TryTokenCard() {
  const changed = isPreviewing(usePreview());
  return (
    <Card className="token-card try-token">
      <CardHeader>
        <span className="try-token__title">
          <Button
            variant="ghost"
            size="xs"
            isIconOnly
            aria-label="Reset to your tokens"
            isDisabled={!changed}
            onPress={resetPreview}
          >
            <ResetIcon width={14} height={14} />
          </Button>
          <CardTitle>Try a token</CardTitle>
        </span>
        <CardDescription>Preview a Bezel edit on this page.</CardDescription>
      </CardHeader>
      <CardContent className="try-token__controls">
        <PreviewControl name="hue" label="Primary" compact />
        <PreviewControl name="corners" label="Corners" compact />
        <PreviewControl name="typeface" label="Type" compact />
      </CardContent>
    </Card>
  );
}

/** Switches the live site context, the same as the header switcher. */
export function ContextCard() {
  const context = useActiveContext();
  return (
    <Card className="token-card">
      <CardHeader>
        <CardTitle>Context</CardTitle>
        <CardDescription>Every component here follows it.</CardDescription>
      </CardHeader>
      <CardContent>
        <ToggleGroup
          aria-label="Context"
          selectionMode="single"
          disallowEmptySelection
          selectedKeys={[context]}
          onSelectionChange={(keys) => {
            const [next] = [...keys];
            if (next != null) applyContext(String(next));
          }}
        >
          {CONTEXTS.map((name) => (
            <Toggle key={name} id={name}>
              {contextLabel(name)}
            </Toggle>
          ))}
        </ToggleGroup>
      </CardContent>
    </Card>
  );
}

/** WCAG contrast of the primary button's text on its fill, measured from the live tokens. */
export function ContrastCard() {
  const context = useActiveContext();
  const preview = usePreview();
  const ref = useRef<HTMLDivElement>(null);
  const [ratio, setRatio] = useState<number | null>(null);

  useEffect(() => {
    // Re-measure on the card itself after the context class or a previewed token lands.
    if (ref.current) setRatio(primaryContrast(ref.current));
  }, [context, preview]);

  const passes = ratio != null && ratio >= 4.5;
  return (
    <Card className="token-card" ref={ref}>
      <CardHeader>
        <CardTitle>Contrast check</CardTitle>
        <CardDescription>Primary button text on its fill</CardDescription>
      </CardHeader>
      <CardContent className="contrast-card">
        <div className="contrast-card__row">
          <Button size="sm">Save</Button>
          <span className="contrast-card__ratio">{ratio == null ? '…' : `${ratio.toFixed(1)}:1`}</span>
          <Badge variant={passes ? 'primary' : 'destructive'}>{passes ? 'AA' : 'Below AA'}</Badge>
        </div>
        <Meter
          aria-label="Contrast ratio out of 21"
          value={ratio ?? 0}
          minValue={1}
          maxValue={21}
          variant={passes ? 'success' : 'destructive'}
          size="sm"
        />
      </CardContent>
    </Card>
  );
}
