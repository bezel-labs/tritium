'use client';

import { useState, type ComponentProps, type ReactNode } from 'react';
import { cx } from '../_shared/cx';
import styles from './avatar.module.css';

export type AvatarSize = 'sm' | 'default' | 'lg';

const SIZE_CLASS = { sm: 'sizeSm', lg: 'sizeLg' } as const;

export type AvatarProps = Omit<ComponentProps<'span'>, 'children'> & {
  /** Image URL. If it is missing or fails to load, the fallback is shown. */
  src?: string;
  /** Alternative text for the image. Also names the fallback for screen readers. */
  alt?: string;
  /** Shown when there is no image, usually initials or an icon. */
  fallback?: ReactNode;
  size?: AvatarSize;
};

export function Avatar({
  className,
  src,
  alt = '',
  fallback,
  size = 'default',
  ...props
}: AvatarProps) {
  // Remember which src failed so a new src gets a fresh attempt.
  const [failedSrc, setFailedSrc] = useState<string>();
  const showImage = src != null && src !== failedSrc;
  return (
    <span
      data-slot="avatar"
      data-size={size}
      {...props}
      className={cx(styles.root, size !== 'default' && styles[SIZE_CLASS[size]], className)}
      {...(!showImage && alt ? { role: 'img', 'aria-label': alt } : {})}
    >
      {showImage ? (
        <img
          data-slot="avatar-image"
          className={styles.image}
          src={src}
          alt={alt}
          onError={() => setFailedSrc(src)}
        />
      ) : (
        <span
          data-slot="avatar-fallback"
          className={styles.fallback}
          aria-hidden={alt ? true : undefined}
        >
          {fallback}
        </span>
      )}
    </span>
  );
}
