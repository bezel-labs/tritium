'use client';

import { Alert, AlertDescription, AlertTitle } from '@bezel-labs/tritium';
import type { ReactNode } from 'react';
import { Link as AriaLink } from 'react-aria-components';
import { ArrowRight } from './icons';

/** A note in the reading column, set as a Tritium Alert. */
export function DocAlert({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Alert variant="info" role="note" className="doc-alert">
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>{children}</AlertDescription>
    </Alert>
  );
}

export type NextStep = { href: string; title: string; text: string };

/** Where to go from here: one row per page, the whole row is the link. */
export function NextSteps({ steps }: { steps: NextStep[] }) {
  return (
    <ul className="next-steps">
      {steps.map((step) => (
        <li key={step.href}>
          <AriaLink href={step.href} className="next-steps__link">
            <span className="next-steps__title">{step.title}</span>
            <span className="next-steps__text">{step.text}</span>
            <ArrowRight className="next-steps__arrow" width={16} height={16} />
          </AriaLink>
        </li>
      ))}
    </ul>
  );
}
