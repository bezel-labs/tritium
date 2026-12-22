'use client';

import type { ComponentProps, ReactNode } from 'react';
import {
  Button as AriaButton,
  Disclosure,
  DisclosureGroup,
  DisclosurePanel,
  Heading,
  composeRenderProps,
} from 'react-aria-components';
import { cx } from '../_shared/cx';
import styles from './accordion.module.css';

export type AccordionProps = ComponentProps<typeof DisclosureGroup>;

/** A stack of expandable sections. Set `allowsMultipleExpanded` to let several be open at once. */
export function Accordion({ className, ...props }: AccordionProps) {
  return (
    <DisclosureGroup
      data-slot="accordion"
      {...props}
      className={composeRenderProps(className, (className) => cx(styles.root, className))}
    />
  );
}

export type AccordionItemProps = Omit<ComponentProps<typeof Disclosure>, 'children'> & {
  /** The text of the header button. */
  title: ReactNode;
  /** The panel content. */
  children?: ReactNode;
  /** Heading level of the header, so it fits the page outline. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
};

export function AccordionItem({
  className,
  title,
  children,
  headingLevel = 3,
  ...props
}: AccordionItemProps) {
  return (
    <Disclosure
      data-slot="accordion-item"
      {...props}
      className={composeRenderProps(className, (className) => cx(styles.item, className))}
    >
      <Heading level={headingLevel} data-slot="accordion-heading" className={styles.heading}>
        <AriaButton slot="trigger" data-slot="accordion-trigger" className={styles.trigger}>
          <span data-slot="accordion-title" className={styles.title}>{title}</span>
          <svg
            data-slot="accordion-chevron"
            className={styles.chevron}
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </AriaButton>
      </Heading>
      <DisclosurePanel data-slot="accordion-panel">
        <div data-slot="accordion-content" className={styles.content}>{children}</div>
      </DisclosurePanel>
    </Disclosure>
  );
}
