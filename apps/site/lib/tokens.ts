import 'server-only';
import tokens from '@bezel-labs/tritium/design-tokens.json';

/**
 * Every token in the Bezel token file that becomes a CSS variable, with all of its export names
 * (a token can feed several variables, e.g. neutral-700 is also --border and --input). Read on
 * the server; the Foundations views get plain data and resolve values live in the browser.
 */
export type TokenEntry = {
  path: string[];
  names: string[];
  type?: string;
  /** A dimension's number in the default context (e.g. 4 for 4px), for ordering scales. */
  amount?: number;
};

type Node = {
  $type?: string;
  $root?: { $value?: unknown };
  $extensions?: { 'new.bezel.app'?: { exportName?: string[] } };
  [key: string]: unknown;
};

const ALL: TokenEntry[] = [];
(function collect(node: Node, path: string[], inherited?: string) {
  const type = node.$type ?? inherited;
  const names = node.$extensions?.['new.bezel.app']?.exportName;
  const raw = node.$root?.$value;
  const amount = typeof raw === 'object' && raw !== null && typeof (raw as { value?: unknown }).value === 'number' ? (raw as { value: number }).value : undefined;
  if (names?.length) ALL.push({ path, names, type, amount });
  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith('$') || typeof child !== 'object' || child === null) continue;
    collect(child as Node, [...path, key], type);
  }
})(tokens as Node, []);

/** Tokens whose path starts with the given segments, in file order. */
export function tokensUnder(...prefix: string[]) {
  return ALL.filter((t) => prefix.every((segment, i) => t.path[i] === segment));
}

/** Child groups under a prefix: `{ name, tokens }` keyed by the next path segment. */
export function groupsUnder(...prefix: string[]) {
  const groups = new Map<string, TokenEntry[]>();
  for (const token of tokensUnder(...prefix)) {
    const name = token.path[prefix.length];
    if (!name) continue;
    groups.set(name, [...(groups.get(name) ?? []), token]);
  }
  return [...groups.entries()].map(([name, entries]) => ({ name, tokens: entries }));
}

/** The token's own name (last path segment), e.g. `hover`, `500`, `font-size`. */
export const leaf = (token: TokenEntry) => token.path[token.path.length - 1];
