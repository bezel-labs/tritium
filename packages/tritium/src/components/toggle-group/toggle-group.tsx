'use client';

import type { ComponentProps } from 'react';
import { ToggleButtonGroup as AriaToggleButtonGroup, composeRenderProps } from 'react-aria-components';
import { cx } from '../_shared/cx';
import { ToggleGroupContext, type ToggleSize, type ToggleVariant } from '../toggle/toggle-context';
import styles from './toggle-group.module.css';

export type ToggleGroupProps = ComponentProps<typeof AriaToggleButtonGroup> & {
  /** Applied to every `Toggle` in the group. */
  variant?: ToggleVariant;
  /** Applied to every `Toggle` in the group. */
  size?: ToggleSize;
};

export function ToggleGroup({ className, variant, size, ...props }: ToggleGroupProps) {
  return (
    <ToggleGroupContext.Provider value={{ variant, size }}>
      <AriaToggleButtonGroup
        data-slot="toggle-group"
        data-variant={variant}
        data-size={size}
        {...props}
        className={composeRenderProps(className, (className) => cx(styles.root, className))}
      />
    </ToggleGroupContext.Provider>
  );
}
