'use client';

import { useContext, useState, type ComponentProps, type ReactNode } from 'react';
import { OTPInput, OTPInputContext, REGEXP_ONLY_DIGITS } from 'input-otp';
import { cx } from '../_shared/cx';
import styles from './input-otp.module.css';

export { REGEXP_ONLY_DIGITS };

export type InputOTPProps = Omit<ComponentProps<typeof OTPInput>, 'render' | 'children'> & {
  /** Content of the field: `InputOTPGroup`s and `InputOTPSeparator`s holding `InputOTPSlot`s. */
  children?: ReactNode;
  /** Marks the field as invalid. */
  isInvalid?: boolean;
};

/**
 * A one-time-code field drawn as separate boxes over a single real input, built on `input-otp`.
 * Typing, pasting, backspace, arrow keys and the browser's SMS autofill all work. Set
 * `maxLength` and give it an `aria-label`. Use `pattern={REGEXP_ONLY_DIGITS}` for numeric codes.
 */
export function InputOTP({
  className,
  containerClassName,
  children,
  isInvalid,
  value,
  defaultValue,
  onChange,
  ...props
}: InputOTPProps) {
  // input-otp always sets the input's value but also passes defaultValue through to it, which
  // React reports as mixing controlled and uncontrolled. Hold an uncontrolled value here instead.
  const [ownValue, setOwnValue] = useState(String(defaultValue ?? ''));
  const controlled = value !== undefined;
  return (
    <OTPInput
      // input-otp spreads props onto its <input>, not the container, so the slot is on the input.
      data-slot="input-otp"
      autoComplete="one-time-code"
      aria-invalid={isInvalid || undefined}
      {...props}
      value={controlled ? value : ownValue}
      onChange={(next: string) => {
        if (!controlled) setOwnValue(next);
        onChange?.(next);
      }}
      data-invalid={isInvalid || undefined}
      containerClassName={cx(styles.root, containerClassName)}
      className={cx(styles.input, className)}
    >
      {children}
    </OTPInput>
  );
}

/** A run of slots drawn as one joined box. */
export function InputOTPGroup({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="input-otp-group" {...props} className={cx(styles.group, className)} />;
}

export type InputOTPSlotProps = ComponentProps<'div'> & {
  /** Position of the character this box shows, starting at 0. */
  index: number;
};

export function InputOTPSlot({ index, className, ...props }: InputOTPSlotProps) {
  const { slots } = useContext(OTPInputContext);
  const slot = slots[index];
  const { char, hasFakeCaret, isActive } = slot ?? {};
  return (
    <div
      data-slot="input-otp-slot"
      {...props}
      data-active={isActive || undefined}
      className={cx(styles.slot, className)}
    >
      {char}
      {hasFakeCaret && (
        <span data-slot="input-otp-caret" className={styles.caret} aria-hidden="true" />
      )}
    </div>
  );
}

/** A dash between groups. */
export function InputOTPSeparator({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      role="separator"
      data-slot="input-otp-separator"
      {...props}
      className={cx(styles.separator, className)}
    >
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M5 8h6" strokeLinecap="round" />
      </svg>
    </div>
  );
}
