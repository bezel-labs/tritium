'use client';

import type { ComponentProps, ReactNode } from 'react';
import { Button as AriaButton, composeRenderProps } from 'react-aria-components';
import { cx } from '../_shared/cx';
import { Spinner } from '../spinner/spinner';
import styles from './button.module.css';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'destructive'
  | 'outline'
  | 'ghost'
  | 'link';

export type ButtonSize = 'xs' | 'sm' | 'default' | 'lg';

export type ButtonProps = ComponentProps<typeof AriaButton> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Content shown before the label, usually an icon. While pending, the spinner replaces it. */
  startContent?: ReactNode;
  /** Content shown after the label, usually an icon. */
  endContent?: ReactNode;
  /** Renders a square button for a single icon. It needs an `aria-label`. */
  isIconOnly?: boolean;
  /** Stretches the button to the full width of its container. */
  isFullWidth?: boolean;
};

const SIZE_CLASS = { xs: 'sizeXs', sm: 'sizeSm', lg: 'sizeLg' } as const;

export function Button({
  className,
  children,
  variant = 'primary',
  size = 'default',
  startContent,
  endContent,
  isIconOnly = false,
  isFullWidth = false,
  ...props
}: ButtonProps) {
  const base = cx(
    styles.root,
    styles[variant],
    size !== 'default' && styles[SIZE_CLASS[size]],
    isIconOnly && styles.iconOnly,
    isFullWidth && styles.fullWidth,
  );
  return (
    <AriaButton
      data-slot="button"
      data-variant={variant}
      data-size={size}
      {...props}
      // While pending, a spinner takes the place of the start icon (or of the icon in an
      // icon-only button). The label stays so the width doesn't jump.
      children={composeRenderProps(children, (children, { isPending }) => {
        const spinner = <Spinner label={null} />;
        if (isIconOnly) return isPending ? spinner : children;
        return (
          <>
            {isPending ? (
              spinner
            ) : (
              startContent && (
                <span data-slot="button-start" className={styles.content}>
                  {startContent}
                </span>
              )
            )}
            {children}
            {endContent && (
              <span data-slot="button-end" className={styles.content}>
                {endContent}
              </span>
            )}
          </>
        );
      })}
      className={composeRenderProps(className, (className) => cx(base, className))}
    />
  );
}
