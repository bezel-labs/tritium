import type { SVGProps } from 'react';

/**
 * The Tritium mark: a T with curved joins in a rounded square, from the Tritium logo pack
 * (`tritium-mark-currentcolor.svg`). It takes the text colour, and is square.
 */
export function TritiumMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 88 88" fill="none" aria-hidden="true" {...props}>
      <rect x="3.5" y="3.5" width="81" height="81" rx="16.62" stroke="currentColor" strokeWidth="7" />
      <path
        d="M23.99 25.19 L64.01 25.19 L64.01 27.85 L45.33 27.85 L45.33 62.81 L42.67 62.81 L42.67 27.85 L23.99 27.85 Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="10.61"
        strokeLinejoin="round"
      />
      <path
        d="M49.63 32.15 H58.47 V33.15 A7.84 7.84 0 0 0 50.63 40.99 H49.63 Z M38.37 32.15 H29.53 V33.15 A7.84 7.84 0 0 1 37.37 40.99 H38.37 Z"
        fill="currentColor"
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
    <svg viewBox="109 0 334 88" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M133.71 80.38V20.06H112.5V7.58H168.66V20.06H147.44V80.38Z M168.24 80.38V28.8H181.14V34.62H183.01Q184.15 31.5 186.8 30.05Q189.46 28.59 192.99 28.59H199.23V40.24H192.78Q187.79 40.24 184.57 42.89Q181.34 45.54 181.34 51.06V80.38Z M206.3 80.38V28.8H219.41V80.38ZM212.86 22.77Q209.32 22.77 206.88 20.48Q204.43 18.19 204.43 14.45Q204.43 10.7 206.88 8.42Q209.32 6.13 212.86 6.13Q216.5 6.13 218.89 8.42Q221.28 10.7 221.28 14.45Q221.28 18.19 218.89 20.48Q216.5 22.77 212.86 22.77Z M250.61 80.38Q245.51 80.38 242.34 77.21Q239.17 74.04 239.17 68.74V39.62H226.27V28.8H239.17V12.78H252.27V28.8H266.42V39.62H252.27V66.45Q252.27 69.57 255.18 69.57H265.17V80.38Z M275.15 80.38V28.8H288.26V80.38ZM281.7 22.77Q278.17 22.77 275.72 20.48Q273.28 18.19 273.28 14.45Q273.28 10.7 275.72 8.42Q278.17 6.13 281.7 6.13Q285.34 6.13 287.74 8.42Q290.13 10.7 290.13 14.45Q290.13 18.19 287.74 20.48Q285.34 22.77 281.7 22.77Z M319.35 81.22Q313.32 81.22 308.8 78.46Q304.27 75.7 301.78 70.82Q299.28 65.93 299.28 59.58V28.8H312.38V58.54Q312.38 64.37 315.24 67.28Q318.1 70.19 323.41 70.19Q329.44 70.19 332.77 66.19Q336.1 62.18 336.1 55.01V28.8H349.2V80.38H336.3V73.62H334.43Q333.18 76.22 329.75 78.72Q326.32 81.22 319.35 81.22Z M360.64 80.38V28.8H373.54V34.42H375.41Q376.76 31.82 379.88 29.89Q383 27.97 388.1 27.97Q393.61 27.97 396.94 30.1Q400.26 32.23 402.03 35.66H403.9Q405.67 32.34 408.9 30.15Q412.12 27.97 418.05 27.97Q422.83 27.97 426.73 30Q430.63 32.02 432.97 36.13Q435.31 40.24 435.31 46.48V80.38H422.21V47.42Q422.21 43.15 420.02 41.02Q417.84 38.89 413.89 38.89Q409.42 38.89 406.97 41.75Q404.53 44.61 404.53 49.91V80.38H391.42V47.42Q391.42 43.15 389.24 41.02Q387.06 38.89 383.1 38.89Q378.63 38.89 376.19 41.75Q373.74 44.61 373.74 49.91V80.38Z" />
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
