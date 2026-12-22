import 'server-only';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import type { ImportBinding } from './story-source';

/**
 * The registry metadata that packages/tritium/scripts/build-registry.mjs writes next to the public
 * registry. It maps every library export to the registry item that installs it and the module to
 * import it from, and lists the CSS variables components read.
 */
export type RegistryMeta = {
  namespace: string;
  homepage: string;
  importRoot: string;
  items: { name: string; title: string; description: string; registryDependencies: string[] }[];
  exports: { symbol: string; item: string; module: string; typeOnly: boolean }[];
  migration: {
    baselineVersion: string;
    moved: { symbol: string; item: string; module: string; typeOnly: boolean }[];
    added: string[];
    removed: { symbol: string; note: string }[];
    subpathExports: string[];
  };
  themeVariables: { name: string; defaults: string[] }[];
  localVariables: { name: string; kind: 'inherited' | 'component' | 'internal'; items: string[]; slots: string[] }[];
};

// next build and next dev run from apps/site; the library builds its registry into its dist folder.
const META_FILE = path.join(process.cwd(), '../../packages/tritium/dist/registry-meta.json');
const LIBRARY = '@bezel-labs/tritium';

let cached: RegistryMeta | undefined;

export function registryMeta(): RegistryMeta {
  if (!cached) {
    try {
      cached = JSON.parse(readFileSync(META_FILE, 'utf8')) as RegistryMeta;
    } catch {
      throw new Error(`Missing ${META_FILE}. Build the library first: npm run build -w @bezel-labs/tritium`);
    }
  }
  return cached;
}

function exportOf(symbol: string) {
  const found = registryMeta().exports.find((e) => e.symbol === symbol);
  if (!found) throw new Error(`${symbol} is imported from ${LIBRARY} by a story but no registry item installs it.`);
  return found;
}

/**
 * The identifiers a snippet references: names in code and JSX tags, never words inside strings,
 * JSX text or comments, and never the property in `a.b` or the attribute name in `b="..."`.
 */
function identifiersIn(code: string) {
  const sf = ts.createSourceFile('snippet.tsx', code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const names = new Set<string>();
  const visit = (node: ts.Node) => {
    if (ts.isIdentifier(node)) {
      const parent = node.parent;
      const isMember = ts.isPropertyAccessExpression(parent) && parent.name === node;
      const isAttribute = ts.isJsxAttribute(parent) && parent.name === node;
      const isKey = ts.isPropertyAssignment(parent) && parent.name === node;
      if (!isMember && !isAttribute && !isKey) names.add(node.text);
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return names;
}

function importLine(module: string, bindings: ImportBinding[]) {
  const allTypes = bindings.every((b) => b.typeOnly);
  const typePrefix = (b: ImportBinding) => (b.typeOnly && !allTypes ? 'type ' : '');
  const fallback = bindings.find((b) => b.imported === 'default');
  const namespace = bindings.find((b) => b.imported === '*');
  const named = bindings
    .filter((b) => b.imported !== 'default' && b.imported !== '*')
    .map((b) => `${typePrefix(b)}${b.imported === b.local ? b.local : `${b.imported} as ${b.local}`}`);
  const parts = [
    fallback?.local,
    namespace && `* as ${namespace.local}`,
    named.length > 0 && `{ ${named.join(', ')} }`,
  ].filter(Boolean);
  return `import ${allTypes ? 'type ' : ''}${parts.join(', ')} from '${module}';`;
}

/**
 * The import lines a snippet needs: the Tritium names it uses, from the files the registry
 * installs, and any other module's names it uses (React hooks, Recharts parts and so on).
 */
export function snippetImports(bindings: ImportBinding[], code: string) {
  const { importRoot } = registryMeta();
  const referenced = identifiersIn(code);
  const used = bindings.filter((b) => referenced.has(b.local));
  const groups = new Map<string, ImportBinding[]>();
  for (const binding of used) {
    const module = binding.module === LIBRARY ? `${importRoot}/${exportOf(binding.imported).module}` : binding.module;
    groups.set(module, [...(groups.get(module) ?? []), { ...binding, module }]);
  }
  // Other packages first, then the installed Tritium files, as an app's imports usually read.
  const modules = [...groups.keys()].sort((a, b) => Number(a.startsWith(importRoot)) - Number(b.startsWith(importRoot)));
  return modules.map((module) => importLine(module, groups.get(module)!)).join('\n');
}

/**
 * The registry items a component page installs: the component itself, then every other item
 * its examples import from Tritium, so each example works after one command.
 */
export function pageItems(slug: string, bindings: ImportBinding[]) {
  const { items } = registryMeta();
  if (!items.some((item) => item.name === slug)) throw new Error(`No registry item named ${slug}.`);
  const others = bindings.filter((b) => b.module === LIBRARY).map((b) => exportOf(b.imported).item);
  return [slug, ...[...new Set(others)].filter((item) => item !== slug).sort()];
}

/** Runs the latest shadcn CLI without installing it, for each package manager. */
const RUNNERS = [
  { id: 'npm', label: 'npm', run: 'npx shadcn@latest' },
  { id: 'pnpm', label: 'pnpm', run: 'pnpm dlx shadcn@latest' },
  { id: 'yarn', label: 'yarn', run: 'yarn dlx shadcn@latest' },
  { id: 'bun', label: 'bun', run: 'bunx --bun shadcn@latest' },
];

/** A shadcn CLI command, such as `init`, for each package manager. */
export function shadcnCommands(args: string) {
  return RUNNERS.map(({ id, label, run }) => ({ id, label, code: `${run} ${args}` }));
}

/** `shadcn add` for the given Tritium items, for each package manager. */
export function addCommands(items: string[]) {
  const { namespace } = registryMeta();
  return shadcnCommands(`add ${items.map((item) => `${namespace}/${item}`).join(' ')}`);
}
