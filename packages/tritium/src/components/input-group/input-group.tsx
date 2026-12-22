'use client';

import type { ComponentProps } from 'react';
import { Group, composeRenderProps } from 'react-aria-components';
import { cx } from '../_shared/cx';
import { focusInput } from '../input/focus-input';
import { InputGroupContext } from '../input/input-group-context';
import type { InputSize } from '../input/input';
import styles from './input-group.module.css';

export type InputGroupProps = ComponentProps<typeof Group> & {
  /** Height and text size of the whole group, matching Input. */
  size?: InputSize;
};

const SIZE_CLASS = { sm: 'sizeSm', lg: 'sizeLg' } as const;

/**
 * Draws one field box around an `Input` and any number of `InputGroupAddon`s. Use it when
 * Input's `startContent` and `endContent` are not enough, for example several addons on a side.
 */
export function InputGroup({ className, size = 'default', ...props }: InputGroupProps) {
  const base = cx(styles.root, size !== 'default' && styles[SIZE_CLASS[size]]);
  return (
    <InputGroupContext.Provider value={true}>
      <Group
        data-slot="input-group"
        data-size={size}
        onMouseDown={focusInput}
        {...props}
        className={composeRenderProps(className, (className) => cx(base, className))}
      />
    </InputGroupContext.Provider>
  );
}

export type InputGroupAddonProps = ComponentProps<'span'>;

/** Text, an icon, a Kbd or a small button next to the input. Place it before or after the `Input`. */
export function InputGroupAddon({ className, ...props }: InputGroupAddonProps) {
  return <span data-slot="input-group-addon" {...props} className={cx(styles.addon, className)} />;
}
