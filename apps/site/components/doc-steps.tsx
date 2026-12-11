import type { ReactNode } from 'react';

/** A numbered sequence of steps on a rail. Use only when the order is the information. */
export function Steps({ children }: { children: ReactNode }) {
  return <ol className="doc-steps">{children}</ol>;
}

/** One step: its heading carries the id the "On this page" list links to. */
export function Step({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <li className="doc-step">
      <h2 id={id} className="doc-step__title">
        {title}
      </h2>
      <div className="doc-step__body">{children}</div>
    </li>
  );
}
