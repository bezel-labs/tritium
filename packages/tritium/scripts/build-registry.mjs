// Builds Tritium's shadcn registry from the library source.
//
// Every folder in src/components becomes one registry item. Its npm dependencies and the other
// Tritium items it needs come from the imports (and CSS `composes`) in its files, so the registry
// can't drift from the code. Files install to `<components alias>/tritium/<folder>/<file>`, keeping
// the library's layout so the relative imports between components work unchanged.
//
// Output (dist/ is recreated on every run):
//   dist/r/                    the public registry, served at https://tritium.bezel.new/r/
//   dist/registry-meta.json    docs metadata for the site (never published under /r)
//   dist/registry-files.json   source -> install target for every file, for install checks
// The intermediate registry.json in the package root is generated and gitignored.

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const PKG_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO_DIR = path.resolve(PKG_DIR, '../..');
const COMPONENTS_DIR = path.join(PKG_DIR, 'src/components');
const STORIES_DIR = path.join(REPO_DIR, 'apps/storybook/stories');
const DIST_DIR = path.join(PKG_DIR, 'dist');
const OUT_DIR = path.join(DIST_DIR, 'r');

const HOMEPAGE = 'https://tritium.bezel.new';
const NAMESPACE = '@tritium';
const AUTHOR = 'Bezel <https://bezel.new>';
const TARGET_ROOT = '@components/tritium';
const ITEM_SCHEMA = 'https://ui.shadcn.com/schema/registry-item.json';

// Packages every React app already has; listing them would make shadcn reinstall them.
const IMPLICIT_PACKAGES = new Set(['react', 'react-dom']);
// Read by components without a fallback on purpose: React Aria sets it on the popover.
const FALLBACK_ALLOWLIST = new Set(['--trigger-width']);
// Packages an item's users need although its files don't import them. Calendar and Date Picker
// values are @internationalized/date objects, so an app creates them with that package.
const EXTRA_DEPENDENCIES = {
  calendar: ['@internationalized/date'],
  'date-picker': ['@internationalized/date'],
};
// Components without a Storybook story, so without a story title and description.
const ITEM_TEXT_OVERRIDES = {
  menu: {
    title: 'Menu',
    description:
      'The menu items, sections and popover that Dropdown Menu, Context Menu and Menubar are built from.',
  },
};
// Items without a docs page of their own link to the page that documents them.
const DOCS_PAGE_OVERRIDES = { menu: 'dropdown-menu' };
const SHARED_TEXT = {
  title: 'Shared',
  description:
    'Internal helpers and styles shared by Tritium components: the class name joiner, list box options, the modal dialog and the overlay, popover, field and calendar styles.',
};
const TOKENS_TEXT = {
  title: 'Tritium Tokens',
  description:
    "Optional: Tritium's own design tokens as CSS variables, with its theme contexts and font list. Components render in a neutral theme without it.",
};
const ALL_TEXT = {
  title: 'All Tritium Components',
  description: 'Every Tritium component in one install.',
};

// ---------------------------------------------------------------------------------------------

const errors = [];
const fail = (message) => errors.push(message);
const rel = (file) => path.relative(PKG_DIR, file).split(path.sep).join('/');

const pkg = JSON.parse(fs.readFileSync(path.join(PKG_DIR, 'package.json'), 'utf8'));
const versions = { ...pkg.peerDependencies, ...pkg.dependencies };

/** The npm package a bare import specifier belongs to (`@scope/name/sub` -> `@scope/name`). */
function packageName(specifier) {
  const parts = specifier.split('/');
  return specifier.startsWith('@') ? parts.slice(0, 2).join('/') : parts[0];
}

/**
 * Module specifiers a file imports: TS/TSX imports and re-exports, and in CSS, `@import` and
 * `composes ... from`.
 */
function importsOf(file) {
  const text = fs.readFileSync(file, 'utf8');
  if (file.endsWith('.css')) {
    const css = text.replace(/\/\*[\s\S]*?\*\//g, '');
    return [
      ...[...css.matchAll(/composes:[^;]*?from\s+['"]([^'"]+)['"]/g)].map((m) => m[1]),
      ...[...css.matchAll(/@import\s+(?:url\(\s*)?['"]?([^'")\s;]+)/g)].map((m) => m[1]),
    ];
  }
  return ts.preProcessFile(text, true, true).importedFiles.map((f) => f.fileName);
}

/** Folder name -> registry item name. */
const itemForDir = (dir) => (dir === '_shared' ? 'shared' : dir);

// The only file types a component folder may hold; each is checked for imports before it ships.
const SOURCE_FILE = /\.(tsx|ts|css)$/;

function listFiles(dir) {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => {
      if (entry.isDirectory()) fail(`${rel(path.join(dir, entry.name))}: nested folders are not supported`);
      else if (entry.isFile() && !SOURCE_FILE.test(entry.name)) {
        fail(`${rel(path.join(dir, entry.name))}: only .tsx, .ts and .css files can be distributed`);
        return false;
      }
      return entry.isFile();
    })
    .map((entry) => entry.name)
    .sort();
}

const fileType = (name) => (/\.(tsx?|mts)$/.test(name) ? 'registry:ui' : 'registry:file');

/** Reads one component folder: its files, npm dependencies and the items it depends on. */
function readFolder(dir) {
  const item = itemForDir(dir);
  const folder = path.join(COMPONENTS_DIR, dir);
  const names = listFiles(folder);
  const dependencies = new Set();
  const registryDependencies = new Set();

  for (const name of names) {
    const file = path.join(folder, name);
    for (const specifier of importsOf(file)) {
      if (specifier.startsWith('.') || specifier.startsWith('/')) {
        // A relative import must land on a distributed file in a component folder.
        const resolved = path.resolve(folder, specifier);
        const inside = path.relative(COMPONENTS_DIR, resolved).split(path.sep);
        const exists = [resolved, `${resolved}.ts`, `${resolved}.tsx`].some((p) => fs.existsSync(p) && fs.statSync(p).isFile());
        if (inside[0] === '..' || path.isAbsolute(inside.join('/')) || inside.length !== 2) {
          fail(`${rel(file)}: import ${specifier} leaves the component folders`);
        } else if (!exists) {
          fail(`${rel(file)}: cannot resolve ${specifier}`);
        } else if (inside[0] !== dir) {
          registryDependencies.add(`${NAMESPACE}/${itemForDir(inside[0])}`);
        }
      } else {
        const name = packageName(specifier);
        if (name.startsWith('@bezel-labs/')) fail(`${rel(file)}: imports ${name}; registry items must not need Bezel`);
        if (IMPLICIT_PACKAGES.has(name)) continue;
        if (!versions[name]) fail(`${rel(file)}: imports ${name}, which package.json doesn't list`);
        else dependencies.add(`${name}@${versions[name]}`);
      }
    }
  }

  for (const name of EXTRA_DEPENDENCIES[item] ?? []) {
    if (!versions[name]) fail(`EXTRA_DEPENDENCIES.${item}: ${name} isn't listed in package.json`);
    else dependencies.add(`${name}@${versions[name]}`);
  }

  if (item === 'shared' && registryDependencies.size > 0) {
    fail(`_shared must not depend on components: ${[...registryDependencies].join(', ')}`);
  }

  return {
    item,
    dir,
    files: names.map((name) => ({
      source: `src/components/${dir}/${name}`,
      target: `${TARGET_ROOT}/${dir}/${name}`,
      type: fileType(name),
    })),
    dependencies: [...dependencies].sort(),
    registryDependencies: [...registryDependencies].sort(),
  };
}

// --- Story titles and descriptions ------------------------------------------------------------

/** The `meta` object's title and `parameters.docs.description.component` from a story file. */
function readStoryText(slug) {
  const file = path.join(STORIES_DIR, `${slug}.stories.tsx`);
  if (!fs.existsSync(file)) return undefined;
  const sf = ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  let meta;
  for (const statement of sf.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const decl of statement.declarationList.declarations) {
      if (ts.isIdentifier(decl.name) && decl.name.text === 'meta' && decl.initializer) meta = unwrap(decl.initializer);
    }
  }
  if (!meta) return undefined;
  const prop = (object, key) => {
    const found = object?.properties.find(
      (p) => ts.isPropertyAssignment(p) && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) && p.name.text === key,
    );
    return found ? unwrap(found.initializer) : undefined;
  };
  const text = (node) => (node && (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) ? node.text : undefined);
  const title = text(prop(meta, 'title'))?.replace(/^Components\//, '');
  const description = text(prop(prop(prop(prop(meta, 'parameters'), 'docs'), 'description'), 'component'));
  return { title, description };
}

function unwrap(node) {
  while (node && (ts.isAsExpression(node) || ts.isSatisfiesExpression(node) || ts.isParenthesizedExpression(node))) {
    node = node.expression;
  }
  return node && ts.isObjectLiteralExpression(node) ? node : node;
}

/** The first sentence of a description, without Markdown code ticks or links. */
function firstSentence(description) {
  const plain = description
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
  const match = plain.match(/^.*?[.!?](?=\s+[A-Z]|$)/);
  return (match ? match[0] : plain).trim();
}

// --- CSS variables ------------------------------------------------------------------------------

/** Every `var(--name[, fallback])` in a CSS text, with balanced-parenthesis fallbacks. */
function varReads(css) {
  const reads = [];
  const re = /var\(\s*(--[\w-]+)\s*(,)?/g;
  let match;
  while ((match = re.exec(css))) {
    const [, name, comma] = match;
    if (!comma) {
      reads.push({ name, fallback: undefined });
      continue;
    }
    let depth = 1;
    let i = re.lastIndex;
    for (; i < css.length && depth > 0; i++) {
      if (css[i] === '(') depth++;
      else if (css[i] === ')') depth--;
    }
    reads.push({ name, fallback: css.slice(re.lastIndex, i - 1).trim() });
  }
  return reads;
}

/** Each declaration in a CSS text with the selector of the rule it sits in (at-rules looked through). */
function cssDeclarations(css) {
  const out = [];
  const stack = [];
  let buffer = '';
  const collect = (text) => {
    const m = text.trim().match(/^([\w-]+)\s*:([\s\S]*)$/);
    const selector = [...stack].reverse().find((sel) => !sel.startsWith('@'));
    if (m && selector !== undefined) out.push({ selector, property: m[1], value: m[2].trim() });
  };
  for (const char of css) {
    if (char === '{') {
      stack.push(buffer.trim());
      buffer = '';
    } else if (char === '}') {
      collect(buffer);
      stack.pop();
      buffer = '';
    } else if (char === ';') {
      collect(buffer);
      buffer = '';
    } else {
      buffer += char;
    }
  }
  return out;
}

/**
 * Which `data-slot` each CSS Module class is applied to, from the TSX: an element whose
 * `data-slot` is a string and whose `className` references `<module>.<class>`. Also returns the
 * `--tritium-*` names a component sets inline, which no stylesheet can override.
 */
function readClassSlots(folders) {
  const slots = new Map(); // `${cssSource}#${class}` -> Set of slots
  const inline = new Set();
  const tsxFiles = folders.flatMap((folder) => folder.files.filter((f) => f.source.endsWith('.tsx')));
  // A checker resolves each identifier to its own declaration in scope, so a helper's parameter
  // is never confused with an unrelated local of the same name elsewhere in the file.
  const program = ts.createProgram(
    tsxFiles.map((f) => path.join(PKG_DIR, f.source)),
    { jsx: ts.JsxEmit.Preserve, noResolve: true, noLib: true, types: [] },
  );
  const checker = program.getTypeChecker();
  for (const file of tsxFiles) {
    {
      const full = path.join(PKG_DIR, file.source);
      const sf = program.getSourceFile(full);
      // Class lists are often built in a local first (`const base = cx(styles.root, ...)`), so a
      // className that names a local constant is followed to that constant's initializer.
      const initializerOf = (identifier) => {
        const declaration = checker.getSymbolAtLocation(identifier)?.valueDeclaration;
        return declaration && ts.isVariableDeclaration(declaration) ? declaration.initializer : undefined;
      };
      const modules = new Map(); // import name -> css source path
      for (const statement of sf.statements) {
        if (!ts.isImportDeclaration(statement) || !statement.importClause?.name) continue;
        const spec = statement.moduleSpecifier.text;
        if (spec.endsWith('.module.css')) {
          modules.set(statement.importClause.name.text, rel(path.resolve(path.dirname(full), spec)));
        }
      }
      const visit = (node) => {
        if ((ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) && /^--tritium-[\w-]+$/.test(node.text)) {
          inline.add(node.text);
        }
        if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
          let slot;
          const classes = [];
          for (const attr of node.attributes.properties) {
            if (!ts.isJsxAttribute(attr) || !attr.initializer) continue;
            const name = attr.name.getText(sf);
            let init = attr.initializer;
            if (ts.isJsxExpression(init)) init = init.expression;
            if (name === 'data-slot' && init && (ts.isStringLiteral(init) || ts.isNoSubstitutionTemplateLiteral(init))) slot = init.text;
            if (name === 'className' && init) {
              const followed = new Set();
              const walk = (n) => {
                if (ts.isPropertyAccessExpression(n) && ts.isIdentifier(n.expression) && modules.has(n.expression.text)) {
                  classes.push(`${modules.get(n.expression.text)}#${n.name.text}`);
                  return;
                }
                if (ts.isIdentifier(n)) {
                  const initializer = initializerOf(n);
                  if (initializer && !followed.has(initializer)) {
                    followed.add(initializer);
                    walk(initializer);
                  }
                }
                ts.forEachChild(n, walk);
              };
              walk(init);
            }
          }
          if (slot) for (const key of classes) slots.set(key, new Set([...(slots.get(key) ?? []), slot]));
        }
        ts.forEachChild(node, visit);
      };
      visit(sf);
    }
  }
  return { slots, inline };
}

function analyzeCss(folders) {
  const themeVars = new Map(); // name -> Set of fallbacks
  const { slots: classSlots, inline } = readClassSlots(folders);
  // name -> { items, declaredOn: Set<slot>, declaredElsewhere, readOn: Set<slot> }
  const localVars = new Map();
  const local = (name, item) => {
    const entry = localVars.get(name) ?? { items: new Set(), declaredOn: new Set(), declaredElsewhere: false, readOn: new Set() };
    entry.items.add(item);
    localVars.set(name, entry);
    return entry;
  };
  // The slots a rule applies to: each part of its selector list that is a single class of this
  // stylesheet. State and descendant selectors resolve to nothing.
  const slotsOf = (source, selector) =>
    selector.split(',').flatMap((part) => {
      const m = part.trim().match(/^\.([\w-]+)$/);
      return m ? [...(classSlots.get(`${source}#${m[1]}`) ?? [])] : [];
    });

  // Inline styles can read tokens too: check every string and template in TS/TSX the same way.
  // Tritium's own variables and `--color-<key>` (which Chart sets itself) are exempt.
  for (const folder of folders) {
    for (const file of folder.files.filter((f) => /\.tsx?$/.test(f.source))) {
      const full = path.join(PKG_DIR, file.source);
      const sf = ts.createSourceFile(full, fs.readFileSync(full, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
      const visit = (node) => {
        if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node) || ts.isTemplateHead(node) || ts.isTemplateMiddle(node) || ts.isTemplateTail(node)) {
          for (const { name, fallback } of varReads(node.text)) {
            if (name.startsWith('--tritium-') || name.startsWith('--color-') || FALLBACK_ALLOWLIST.has(name)) continue;
            if (fallback === undefined) fail(`${file.source}: var(${name}) has no fallback, so the component breaks without tokens`);
            else {
              if (!themeVars.has(name)) themeVars.set(name, new Set());
              themeVars.get(name).add(fallback);
            }
          }
        }
        ts.forEachChild(node, visit);
      };
      visit(sf);
    }
  }

  for (const folder of folders) {
    for (const file of folder.files.filter((f) => f.source.endsWith('.css'))) {
      const css = fs.readFileSync(path.join(PKG_DIR, file.source), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
      for (const { name, fallback } of varReads(css)) {
        if (name.startsWith('--tritium-') || FALLBACK_ALLOWLIST.has(name)) continue;
        if (fallback === undefined) {
          fail(`${file.source}: var(${name}) has no fallback, so the component breaks without tokens`);
        } else {
          if (!themeVars.has(name)) themeVars.set(name, new Set());
          themeVars.get(name).add(fallback);
        }
      }
      for (const { selector, property, value } of cssDeclarations(css)) {
        const on = slotsOf(file.source, selector);
        if (property.startsWith('--tritium-')) {
          const entry = local(property, folder.item);
          if (on.length) on.forEach((slot) => entry.declaredOn.add(slot));
          else entry.declaredElsewhere = true;
        }
        for (const { name } of varReads(value)) {
          if (name.startsWith('--tritium-')) on.forEach((slot) => local(name, folder.item).readOn.add(slot));
          if (name.startsWith('--tritium-')) local(name, folder.item);
        }
      }
    }
  }

  const theme = [...themeVars]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, fallbacks]) => ({ name, defaults: [...fallbacks] }));

  // `component`: declared on a part's own rule, so set it on that data-slot with a more specific
  //   selector or `style`.
  // `inherited`: read but never declared, so set it on the reading part or any ancestor.
  // `internal`: set inline by the component or only under state and descendant selectors, as the
  //   component changes; not meant to be overridden.
  const locals = [...localVars]
    .filter(([name]) => /[a-z0-9]$/.test(name))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, info]) => {
      let kind;
      let slots;
      if (inline.has(name)) {
        kind = 'internal';
        slots = [];
      } else if (info.declaredOn.size > 0) {
        kind = 'component';
        slots = [...info.declaredOn];
      } else if (!info.declaredElsewhere && info.readOn.size > 0) {
        kind = 'inherited';
        slots = [...info.readOn];
      } else {
        kind = 'internal';
        slots = [];
      }
      return { name, kind, items: [...info.items].sort(), slots: slots.sort().map((slot) => `[data-slot='${slot}']`) };
    });
  return { theme, local: locals };
}

// --- Export map -------------------------------------------------------------------------------

function readExports(file, text = fs.readFileSync(file, 'utf8')) {
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
  const out = [];
  for (const statement of sf.statements) {
    // The barrel only re-exports named bindings, so every export maps to an installable file.
    const exportsInline = ts.canHaveModifiers(statement) && ts.getModifiers(statement)?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword);
    if (ts.isExportAssignment(statement) || (!ts.isExportDeclaration(statement) && exportsInline)) {
      fail(`${rel(file)}: only \`export { ... } from './...'\` is supported: ${statement.getText(sf).slice(0, 60)}`);
      continue;
    }
    if (!ts.isExportDeclaration(statement)) continue;
    if (!statement.moduleSpecifier || !statement.exportClause || !ts.isNamedExports(statement.exportClause)) {
      fail(`${rel(file)}: only \`export { ... } from './...'\` is supported: ${statement.getText(sf).slice(0, 60)}`);
      continue;
    }
    const module = statement.moduleSpecifier.text.replace(/^\.\//, '');
    for (const el of statement.exportClause.elements) {
      // The docs import each name from its file directly, so it must keep the file's name.
      if (el.propertyName) fail(`${rel(file)}: re-export ${el.name.text} under its own name, not as an alias`);
      out.push({ symbol: el.name.text, module, typeOnly: statement.isTypeOnly || el.isTypeOnly });
    }
  }
  return out;
}

/**
 * `components/toast/toast-queue` -> item `toast`, import module `toast/toast-queue`, when that
 * file is one the item installs.
 */
function locate(module, installed) {
  const source = ['.ts', '.tsx'].map((ext) => `src/${module}${ext}`).find((s) => installed.has(s));
  if (!source) return undefined;
  const item = installed.get(source);
  return { item, module: module.replace(/^components\//, '') };
}

// --- Build --------------------------------------------------------------------------------------

fs.rmSync(DIST_DIR, { recursive: true, force: true });

const componentDirs = fs
  .readdirSync(COMPONENTS_DIR, { withFileTypes: true })
  .filter((e) => e.isDirectory())
  .map((e) => e.name)
  .sort();
const folders = componentDirs.map(readFolder);
const componentFolders = folders.filter((f) => f.item !== 'shared');
const shared = folders.find((f) => f.item === 'shared');
const itemNames = new Set(folders.map((f) => f.item));

for (const folder of folders) {
  for (const dep of folder.registryDependencies) {
    if (!itemNames.has(dep.slice(NAMESPACE.length + 1))) fail(`${folder.item}: unknown dependency ${dep}`);
  }
}

const tokenSources = ['src/bezel/variables.css', 'src/bezel/contexts.ts', 'src/bezel/fonts.ts', 'design-tokens.json'];
for (const source of tokenSources) {
  if (!fs.existsSync(path.join(PKG_DIR, source))) fail(`${source} is missing; run \`npm run tokens\` first`);
}
// registry:file installs a file verbatim. The CLI would strip the generated-file header comment
// from a registry:ui TypeScript file, and these files are copies of Bezel's output, not components.
const tokenFiles = tokenSources.map((source) => ({
  source,
  target: `${TARGET_ROOT}/${source.replace(/^src\//, '')}`,
  type: 'registry:file',
}));

const itemText = (folder) => {
  if (folder.item === 'shared') return SHARED_TEXT;
  if (ITEM_TEXT_OVERRIDES[folder.item]) return ITEM_TEXT_OVERRIDES[folder.item];
  const story = readStoryText(folder.dir);
  if (!story?.title || !story?.description) {
    fail(`${folder.item}: no story title and description; add a story or an ITEM_TEXT_OVERRIDES entry`);
    return { title: folder.item, description: '' };
  }
  return { title: story.title, description: firstSentence(story.description) };
};

const registryFile = (file) => ({ path: file.source, type: file.type, target: file.target });

// Every docs link must be a page the site builds: one per story in the Storybook registry.
const storySlugs = new Set(
  [...fs.readFileSync(path.join(STORIES_DIR, 'registry.ts'), 'utf8').matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]),
);
const docsUrl = (item) => {
  const slug = DOCS_PAGE_OVERRIDES[item] ?? item;
  if (!storySlugs.has(slug)) fail(`${item}: no docs page at /components/${slug}; add a story or a DOCS_PAGE_OVERRIDES entry`);
  return `${HOMEPAGE}/components/${slug}`;
};

const items = [
  ...componentFolders.map((folder) => ({
    $schema: ITEM_SCHEMA,
    name: folder.item,
    type: 'registry:ui',
    ...itemText(folder),
    author: AUTHOR,
    categories: ['components'],
    docs: `Docs: ${docsUrl(folder.item)}. Optional theme: npx shadcn@latest add ${NAMESPACE}/tokens`,
    ...(folder.dependencies.length ? { dependencies: folder.dependencies } : {}),
    ...(folder.registryDependencies.length ? { registryDependencies: folder.registryDependencies } : {}),
    files: folder.files.map(registryFile),
  })),
  {
    $schema: ITEM_SCHEMA,
    name: 'shared',
    type: 'registry:ui',
    ...SHARED_TEXT,
    author: AUTHOR,
    categories: ['utils'],
    docs: `Installed with the components that need it. Docs: ${HOMEPAGE}/docs/installation`,
    ...(shared.dependencies.length ? { dependencies: shared.dependencies } : {}),
    files: shared.files.map(registryFile),
  },
  {
    $schema: ITEM_SCHEMA,
    name: 'tokens',
    type: 'registry:item',
    ...TOKENS_TEXT,
    author: AUTHOR,
    categories: ['theme'],
    docs: `Import components/tritium/bezel/variables.css once near your app's root. Theming guide: ${HOMEPAGE}/docs/installation`,
    files: tokenFiles.map(registryFile),
  },
  {
    $schema: ITEM_SCHEMA,
    name: 'all',
    type: 'registry:item',
    ...ALL_TEXT,
    author: AUTHOR,
    categories: ['components'],
    docs: `Docs: ${HOMEPAGE}. Optional theme: npx shadcn@latest add ${NAMESPACE}/tokens`,
    registryDependencies: componentFolders.map((f) => `${NAMESPACE}/${f.item}`),
    files: [],
  },
];

for (const item of items) {
  if (!item.title || !item.description) fail(`${item.name}: missing title or description`);
  if ((item.registryDependencies ?? []).includes(`${NAMESPACE}/tokens`)) {
    fail(`${item.name}: tokens must stay optional, so no item may depend on it`);
  }
  for (const dep of item.dependencies ?? []) {
    if (dep.startsWith('@bezel-labs/')) fail(`${item.name}: depends on ${dep}; registry items must not need Bezel`);
  }
}

// Every value the barrel exports must be installable.
const current = readExports(path.join(PKG_DIR, 'src/index.ts'));
const installed = new Map(items.flatMap((item) => item.files.map((f) => [f.path, item.name])));
const exportsMeta = [];
for (const entry of current) {
  const located = locate(entry.module, installed);
  if (!located) fail(`src/index.ts: ${entry.symbol} comes from ${entry.module}, which no registry item installs`);
  else exportsMeta.push({ symbol: entry.symbol, ...located, typeOnly: entry.typeOnly });
}

// Migration from the last npm release.
const baseline = JSON.parse(fs.readFileSync(path.join(PKG_DIR, 'scripts/npm-0.4.0-exports.json'), 'utf8'));
const currentSymbols = new Map(exportsMeta.map((e) => [e.symbol, e]));
const baselineSymbols = new Set(baseline.exports.map((e) => e.symbol));
const REMOVED_SINCE_BASELINE = {}; // symbol -> note, for exports deliberately dropped since 0.4.0
const migration = {
  baselineVersion: baseline.version,
  moved: [],
  added: exportsMeta.filter((e) => !baselineSymbols.has(e.symbol)).map((e) => e.symbol),
  removed: [],
  subpathExports: baseline.subpathExports,
};
for (const old of baseline.exports) {
  const now = currentSymbols.get(old.symbol);
  if (now) migration.moved.push({ symbol: old.symbol, item: now.item, module: now.module, typeOnly: old.typeOnly });
  else if (REMOVED_SINCE_BASELINE[old.symbol]) migration.removed.push({ symbol: old.symbol, note: REMOVED_SINCE_BASELINE[old.symbol] });
  else fail(`${old.symbol} was exported in ${baseline.version} but has no replacement; map it or list it in REMOVED_SINCE_BASELINE`);
}

const css = analyzeCss(folders);

if (errors.length) {
  console.error(`Registry build failed:\n${errors.map((e) => `  - ${e}`).join('\n')}`);
  process.exit(1);
}

const registry = {
  $schema: 'https://ui.shadcn.com/schema/registry.json',
  name: 'tritium',
  homepage: HOMEPAGE,
  items,
};
fs.writeFileSync(path.join(PKG_DIR, 'registry.json'), `${JSON.stringify(registry, null, 2)}\n`);

const shadcn = path.join(REPO_DIR, 'node_modules/.bin/shadcn');
try {
  execFileSync(shadcn, ['build', 'registry.json', '--output', 'dist/r'], { cwd: PKG_DIR, stdio: 'pipe' });
} catch (error) {
  console.error(`shadcn build failed:\n${error.stdout ?? ''}${error.stderr ?? ''}`);
  process.exit(1);
}

// The published folder must hold exactly the catalog and one file per item.
const expected = new Set(['registry.json', ...items.map((i) => `${i.name}.json`)]);
const actual = new Set(fs.readdirSync(OUT_DIR));
const missing = [...expected].filter((f) => !actual.has(f));
const extra = [...actual].filter((f) => !expected.has(f));
if (missing.length || extra.length) {
  console.error(`Registry output mismatch. Missing: ${missing.join(', ') || 'none'}. Extra: ${extra.join(', ') || 'none'}.`);
  process.exit(1);
}
const catalog = JSON.parse(fs.readFileSync(path.join(OUT_DIR, 'registry.json'), 'utf8'));
if (catalog.items.some((i) => (i.files ?? []).some((f) => 'content' in f))) {
  console.error('dist/r/registry.json must not include file contents.');
  process.exit(1);
}

const writeJson = (name, value) => fs.writeFileSync(path.join(DIST_DIR, name), `${JSON.stringify(value, null, 2)}\n`);
writeJson('registry-meta.json', {
  namespace: NAMESPACE,
  homepage: HOMEPAGE,
  importRoot: '@/components/tritium',
  items: items.map(({ name, title, description, registryDependencies = [] }) => ({ name, title, description, registryDependencies })),
  exports: exportsMeta,
  migration,
  themeVariables: css.theme,
  localVariables: css.local,
});
writeJson(
  'registry-files.json',
  items.flatMap((item) =>
    item.files.map((f) => ({ item: item.name, source: f.path, target: f.target.replace(`${TARGET_ROOT}/`, 'tritium/') })),
  ),
);

console.log(
  `Registry: ${items.length} items (${componentFolders.length} components), ${exportsMeta.length} exports, ` +
    `${css.theme.length} theme variables, ${css.local.length} component variables.`,
);
