import type { SVGProps } from 'react';

/**
 * The Tritium mark: a lowercase t drawn in the Bezel b's construction (200-unit blocks, rounded
 * outer corners, square inner corners, the b's bowl curve as the hook), in the current text color.
 */
export function TritiumMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="200 200 600 800" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M400 288A88 88 0 0 1 488 200H512A88 88 0 0 1 600 288V800H400V288Z" />
      <path d="M200 488A88 88 0 0 1 288 400H712A88 88 0 0 1 800 488V512A88 88 0 0 1 712 600H288A88 88 0 0 1 200 512V488Z" />
      <path d="M600 800V1000C489.543 1000 400 910.457 400 800H600Z" />
      <path d="M600 800H712A88 88 0 0 1 800 888V912A88 88 0 0 1 712 1000H600V800Z" />
    </svg>
  );
}

export function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

/** A small "open in a new place" arrow for external links. */
export function ArrowUpRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" {...props}>
      <path d="M5 11l6-6M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CopyIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" {...props}>
      <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
      <path d="M10.5 5.5v-2a1 1 0 00-1-1h-6a1 1 0 00-1 1v6a1 1 0 001 1h2" />
    </svg>
  );
}

export function CheckIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" {...props}>
      <path d="M3.5 8.5l3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SendIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" {...props}>
      <path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SearchIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" {...props}>
      <circle cx="7" cy="7" r="4.5" />
      <path d="M10.5 10.5L14 14" strokeLinecap="round" />
    </svg>
  );
}

/** Principle icons: one 24px grid, 1.5 stroke, round joins. */
export function AccessIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" {...props}>
      <circle cx="12" cy="5" r="2" />
      <path d="M5 9l7 1.5L19 9M12 10.5V15m0 0l-3 5m3-5l3 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CssIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" {...props}>
      <path d="M9 4c-2 0-2.5 1-2.5 3s-.5 3-2.5 5c2 2 2.5 3 2.5 5s.5 3 2.5 3M15 4c2 0 2.5 1 2.5 3s.5 3 2.5 5c-2 2-2.5 3-2.5 5s-.5 3-2.5 3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function AgentIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" {...props}>
      <rect x="4" y="7" width="16" height="12" rx="3" />
      <path d="M12 7V4M9 12.5v1M15 12.5v1M9.5 16.5h5" strokeLinecap="round" />
    </svg>
  );
}

export function TokenIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" {...props}>
      <circle cx="8" cy="8" r="4" />
      <circle cx="16" cy="16" r="4" />
      <path d="M14.5 5.5h4v4M9.5 18.5h-4v-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" {...props}>
      <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TerminalIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" {...props}>
      <rect x="1.75" y="2.75" width="12.5" height="10.5" rx="2" />
      <path d="M4.5 6.5l2 1.75-2 1.75M8.5 10.5h3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function FileIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" {...props}>
      <path d="M9 1.75H4.75a1.5 1.5 0 00-1.5 1.5v9.5a1.5 1.5 0 001.5 1.5h6.5a1.5 1.5 0 001.5-1.5V5.5L9 1.75z" strokeLinejoin="round" />
      <path d="M9 1.75V5.5h3.75" strokeLinejoin="round" />
    </svg>
  );
}

/** Counter-clockwise arrow: undo or reset. */
export function ResetIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" {...props}>
      <path d="M3 8a5 5 0 105-5H5.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 1L5 3l2 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
