import type { SVGProps } from 'react';

/**
 * The Tritium mark: a T in a rounded square, from the Tritium logo pack
 * (`tritium-mark-currentcolor.svg`). It takes the text colour, and is square.
 */
export function TritiumMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 250 250" fill="none" aria-hidden="true" {...props}>
      <rect x="8" y="8" width="234" height="234" rx="48" stroke="currentColor" strokeWidth="16" />
      <path
        d="M70 76H180V92H133V178H117V92H70Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="16"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * The Tritium wordmark, set in Space Grotesk Bold and outlined (`tritium-wordmark-currentcolor.svg`),
 * so it needs no font. It takes the text colour. At the same height as the mark it lines up with
 * it the way the full logo does.
 */
export function TritiumWordmark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="149 0 334 120" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M173.71 92.98V32.66H152.5V20.18H208.66V32.66H187.44V92.98Z M208.24 92.98V41.4H221.14V47.22H223.01Q224.15 44.1 226.8 42.65Q229.46 41.19 232.99 41.19H239.23V52.84H232.78Q227.79 52.84 224.57 55.49Q221.34 58.14 221.34 63.66V92.98Z M246.3 92.98V41.4H259.41V92.98ZM252.86 35.37Q249.32 35.37 246.88 33.08Q244.43 30.79 244.43 27.05Q244.43 23.3 246.88 21.02Q249.32 18.73 252.86 18.73Q256.5 18.73 258.89 21.02Q261.28 23.3 261.28 27.05Q261.28 30.79 258.89 33.08Q256.5 35.37 252.86 35.37Z M290.61 92.98Q285.51 92.98 282.34 89.81Q279.17 86.64 279.17 81.34V52.22H266.27V41.4H279.17V25.38H292.27V41.4H306.42V52.22H292.27V79.05Q292.27 82.17 295.18 82.17H305.17V92.98Z M315.15 92.98V41.4H328.26V92.98ZM321.7 35.37Q318.17 35.37 315.72 33.08Q313.28 30.79 313.28 27.05Q313.28 23.3 315.72 21.02Q318.17 18.73 321.7 18.73Q325.34 18.73 327.74 21.02Q330.13 23.3 330.13 27.05Q330.13 30.79 327.74 33.08Q325.34 35.37 321.7 35.37Z M359.35 93.82Q353.32 93.82 348.8 91.06Q344.27 88.3 341.78 83.42Q339.28 78.53 339.28 72.18V41.4H352.38V71.14Q352.38 76.97 355.24 79.88Q358.1 82.79 363.41 82.79Q369.44 82.79 372.77 78.79Q376.1 74.78 376.1 67.61V41.4H389.2V92.98H376.3V86.22H374.43Q373.18 88.82 369.75 91.32Q366.32 93.82 359.35 93.82Z M400.64 92.98V41.4H413.54V47.02H415.41Q416.76 44.42 419.88 42.49Q423 40.57 428.1 40.57Q433.61 40.57 436.94 42.7Q440.26 44.83 442.03 48.26H443.9Q445.67 44.94 448.9 42.75Q452.12 40.57 458.05 40.57Q462.83 40.57 466.73 42.6Q470.63 44.62 472.97 48.73Q475.31 52.84 475.31 59.08V92.98H462.21V60.02Q462.21 55.75 460.02 53.62Q457.84 51.49 453.89 51.49Q449.42 51.49 446.97 54.35Q444.53 57.21 444.53 62.51V92.98H431.42V60.02Q431.42 55.75 429.24 53.62Q427.06 51.49 423.1 51.49Q418.63 51.49 416.19 54.35Q413.74 57.21 413.74 62.51V92.98Z" />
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
