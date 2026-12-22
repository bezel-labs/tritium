'use client';

import { useContext, type ComponentProps } from 'react';
import { ToggleButton as AriaToggleButton, composeRenderProps } from 'react-aria-components';
import { cx } from '../_shared/cx';
import { ToggleGroupContext, type ToggleSize, type ToggleVariant } from './toggle-context';
import styles from './toggle.module.css';

export type { ToggleSize, ToggleVariant };

export type ToggleProps = ComponentProps<typeof AriaToggleButton> & {
  /** Inside a `ToggleGroup`, the group's variant is used unless this is set. */
  variant?: ToggleVariant;
  /** Heights match Button. Inside a `ToggleGroup`, the group's size is used unless this is set. */
  size?: ToggleSize;
  /** Renders a square toggle for a single icon. It needs an `aria-label`. */
  isIconOnly?: boolean;
};

const SIZE_CLASS = { sm: 'sizeSm', lg: 'sizeLg' } as const;

export function Toggle({
  className,
  variant,
  size,
  isIconOnly = false,
  ...props
}: ToggleProps) {
  const group = useContext(ToggleGroupContext);
  const resolvedVariant = variant ?? group.variant ?? 'default';
  const resolvedSize = size ?? group.size ?? 'default';
  const base = cx(
    styles.root,
    resolvedVariant === 'outline' && styles.outline,
    resolvedSize !== 'default' && styles[SIZE_CLASS[resolvedSize]],
    isIconOnly && styles.iconOnly,
  );
  return (
    <AriaToggleButton
      data-slot="toggle"
      data-variant={resolvedVariant}
      data-size={resolvedSize}
      {...props}
      className={composeRenderProps(className, (className) => cx(base, className))}
    />
  );
}
