import 'server-only';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import ts from 'typescript';

/**
 * Reads a component's Storybook story file and turns each story into code a reader can paste:
 * the story's render function (or the default `<Component {...args} />`) with its args written
 * in as JSX props. The docs site shows this next to the live story.
 */

export type StorySource = {
  /** The story's export name, the key `composeStories` uses. */
  exportName: string;
  /** Display name: the story's `name`, or the export name split into words. */
  name: string;
  description?: string;
  code: string;
};

/** One name a story file imports, from Tritium or any other module except Storybook's. */
export type ImportBinding = {
  /** The module the story imports it from, e.g. `@bezel-labs/tritium` or `react`. */
  module: string;
  /** The name the story uses. */
  local: string;
  /** The exported name, or `default` / `*` for default and namespace imports. */
  imported: string;
  typeOnly: boolean;
};

export type StoryFileSource = {
  title: string;
  description?: string;
  /** Every import the story file makes, so a snippet can carry the ones its code uses. */
  bindings: ImportBinding[];
  stories: StorySource[];
};

/** Imports that only exist for Storybook itself and never belong in a snippet. */
const STORYBOOK_MODULE = /^(@storybook\/|storybook($|\/))/;

// next build and next dev run from apps/site; the stories live in the sibling Storybook app.
const storiesDir = path.join(process.cwd(), '../storybook/stories');

export async function readStorySource(slug: string): Promise<StoryFileSource> {
  const file = path.join(storiesDir, `${slug}.stories.tsx`);
  const text = await readFile(file, 'utf8');
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const src = (node: ts.Node) => node.getText(sf);

  let meta: ts.ObjectLiteralExpression | undefined;
  const storyNodes: { exportName: string; object: ts.ObjectLiteralExpression }[] = [];
  const bindings: ImportBinding[] = [];

  for (const statement of sf.statements) {
    if (ts.isImportDeclaration(statement) && ts.isStringLiteral(statement.moduleSpecifier)) {
      const module = statement.moduleSpecifier.text;
      const clause = statement.importClause;
      if (clause && !STORYBOOK_MODULE.test(module)) {
        const typeOnly = clause.isTypeOnly;
        if (clause.name) bindings.push({ module, local: clause.name.text, imported: 'default', typeOnly });
        const named = clause.namedBindings;
        if (named && ts.isNamespaceImport(named)) {
          bindings.push({ module, local: named.name.text, imported: '*', typeOnly });
        } else if (named) {
          for (const el of named.elements) {
            bindings.push({
              module,
              local: el.name.text,
              imported: (el.propertyName ?? el.name).text,
              typeOnly: typeOnly || el.isTypeOnly,
            });
          }
        }
      }
    }
    if (!ts.isVariableStatement(statement)) continue;
    const exported = statement.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword);
    for (const decl of statement.declarationList.declarations) {
      if (!ts.isIdentifier(decl.name) || !decl.initializer) continue;
      const object = unwrapObject(decl.initializer);
      if (!object) continue;
      if (decl.name.text === 'meta') meta = object;
      else if (exported) storyNodes.push({ exportName: decl.name.text, object });
    }
  }

  // Top-level helpers (data, child elements, small components) a story's code may use.
  const helpers: { names: string[]; text: string }[] = [];
  for (const statement of sf.statements) {
    if (ts.isImportDeclaration(statement) || ts.isExportAssignment(statement)) continue;
    if (ts.isTypeAliasDeclaration(statement) && statement.name.text === 'Story') continue;
    if (ts.isVariableStatement(statement)) {
      if (statement.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) continue;
      const names = statement.declarationList.declarations.flatMap((d) => (ts.isIdentifier(d.name) ? [d.name.text] : []));
      if (names.includes('meta')) continue;
      helpers.push({ names, text: src(statement) });
    } else if (ts.isFunctionDeclaration(statement) && statement.name) {
      helpers.push({ names: [statement.name.text], text: src(statement) });
    } else if ((ts.isTypeAliasDeclaration(statement) || ts.isInterfaceDeclaration(statement)) && statement.name) {
      helpers.push({ names: [statement.name.text], text: src(statement) });
    }
  }
  const withHelpers = (code: string) => {
    const used = new Set<number>();
    let scan = code;
    for (let changed = true; changed; ) {
      changed = false;
      helpers.forEach((helper, index) => {
        if (used.has(index)) return;
        if (helper.names.some((name) => new RegExp(`\\b${name}\\b`).test(scan))) {
          used.add(index);
          scan += `\n${helper.text}`;
          changed = true;
        }
      });
    }
    const prelude = helpers.filter((_, index) => used.has(index)).map((h) => h.text);
    return prelude.length ? `${prelude.join('\n\n')}\n\n${code}` : code;
  };

  const metaProps = props(meta);
  const title = stringValue(metaProps.get('title'))?.replace(/^Components\//, '') ?? slug;
  const componentName = metaProps.get('component') ? src(metaProps.get('component')!) : undefined;
  const metaArgs = props(asObject(metaProps.get('args')));
  const metaRender = metaProps.get('render');

  const stories = storyNodes.map(({ exportName, object }): StorySource => {
    const p = props(object);
    const args = new Map([...metaArgs, ...props(asObject(p.get('args')))]);
    const render = p.get('render') ?? metaRender;
    return {
      exportName,
      name: stringValue(p.get('name')) ?? storyNameFromExport(exportName),
      description: stringValue(path_(p.get('parameters'), ['docs', 'description', 'story'])),
      code: withHelpers(
        render ? codeFromRender(render, args, src, sf) : codeFromArgs(componentName ?? title.replace(/\s/g, ''), args, src),
      ),
    };
  });

  return {
    title,
    description: stringValue(path_(metaProps.get('parameters'), ['docs', 'description', 'component'])),
    bindings,
    stories,
  };
}

// ---------- Code generation ----------

function codeFromArgs(component: string, args: Map<string, ts.Expression>, src: (n: ts.Node) => string) {
  const children = args.get('children');
  const attributes = jsxAttributes(args, src, { skipChildren: true });
  const open = `<${component}${attributes}`;
  if (!children) return `${open} />`;
  const inner = childrenText(children, src);
  return inner.includes('\n') ? `${open}>\n${indent(inner)}\n</${component}>` : `${open}>${inner}</${component}>`;
}

function codeFromRender(
  render: ts.Expression,
  args: Map<string, ts.Expression>,
  src: (n: ts.Node) => string,
  sf: ts.SourceFile,
) {
  const fn = ts.isArrowFunction(render) || ts.isFunctionExpression(render) ? render : undefined;
  if (!fn) return dedent(src(render));
  const param = fn.parameters[0];
  const argsName = param && ts.isIdentifier(param.name) ? param.name.text : undefined;
  const body = fn.body;

  // Replace each `{...args}` spread with the story's args written as props.
  const replaceSpreads = (node: ts.Node) => {
    const start = node.getStart();
    let text = src(node);
    if (!argsName) return text;
    const edits: { from: number; to: number; text: string }[] = [];
    const visit = (child: ts.Node) => {
      if (ts.isJsxSpreadAttribute(child) && ts.isIdentifier(child.expression) && child.expression.text === argsName) {
        // Props the element sets itself win over the spread, so leave those args out.
        const own = new Set(
          child.parent.properties.flatMap((a) => (ts.isJsxAttribute(a) ? [a.name.getText(sf)] : [])),
        );
        const remaining = new Map([...args].filter(([key]) => !own.has(key)));
        const element = child.parent.parent;
        const children = remaining.get('children');
        // A self-closing element that got its children from the spread opens and closes around them.
        if (ts.isJsxSelfClosingElement(element) && children) {
          const tag = src(element.tagName);
          const attributes = element.attributes.properties
            .map((a) => (a === child ? jsxAttributes(remaining, src, { skipChildren: true, inline: true }).trim() : src(a)))
            .filter(Boolean)
            .join(' ');
          const inner = childrenText(children, src);
          edits.push({
            from: element.getStart() - start,
            to: element.getEnd() - start,
            text: `<${tag}${attributes ? ` ${attributes}` : ''}>${inner}</${tag}>`,
          });
          return;
        }
        const text = jsxAttributes(remaining, src, { skipChildren: true, inline: true }).trim();
        const from = child.getStart() - start;
        edits.push({ from: text || src(node)[from - 1] !== ' ' ? from : from - 1, to: child.getEnd() - start, text });
      }
      // `args.variant` reads become the arg's value.
      if (
        ts.isPropertyAccessExpression(child) &&
        ts.isIdentifier(child.expression) &&
        child.expression.text === argsName
      ) {
        const value = args.get(child.name.text);
        edits.push({ from: child.getStart() - start, to: child.getEnd() - start, text: value ? src(value) : 'undefined' });
        return;
      }
      ts.forEachChild(child, visit);
    };
    visit(node);
    for (const edit of edits.sort((a, b) => b.from - a.from)) {
      text = text.slice(0, edit.from) + edit.text + text.slice(edit.to);
    }
    // A spread that became nothing leaves a double space or a space before `>`.
    return text.replace(/ +(\/?>)/g, (_, close) => (close === '/>' ? ' />' : '>')).replace(/<(\w[\w.]*)  +/g, '<$1 ');
  };

  if (!ts.isBlock(body)) {
    return dedent(stripParens(replaceSpreads(body)));
  }
  // A render with hooks or setup: show it as a component.
  return `function Example() ${dedentBlock(replaceSpreads(body))}`;
}

function jsxAttributes(
  args: Map<string, ts.Expression>,
  src: (n: ts.Node) => string,
  { skipChildren, inline = false }: { skipChildren: boolean; inline?: boolean },
) {
  const parts: string[] = [];
  for (const [key, value] of args) {
    if (skipChildren && key === 'children') continue;
    // Storybook spies and logging handlers are demo plumbing, not usage.
    if (ts.isCallExpression(value) && src(value.expression) === 'fn') continue;
    if ((ts.isArrowFunction(value) || ts.isFunctionExpression(value)) && /^\(?[^)]*\)?\s*=>\s*console\.log\(/.test(src(value))) continue;
    const name = /^[A-Za-z_$][\w$-]*$/.test(key) ? key : JSON.stringify(key);
    if (value.kind === ts.SyntaxKind.TrueKeyword) parts.push(name);
    else if (ts.isStringLiteral(value) && !value.text.includes('"')) parts.push(`${name}="${value.text}"`);
    else parts.push(`${name}={${src(value)}}`);
  }
  if (parts.length === 0) return '';
  const line = ` ${parts.join(' ')}`;
  return !inline && line.length > 60 ? `\n${parts.map((p) => `  ${p}`).join('\n')}\n` : line;
}

function childrenText(value: ts.Expression, src: (n: ts.Node) => string) {
  if (ts.isStringLiteral(value) || ts.isNoSubstitutionTemplateLiteral(value)) return value.text;
  const inner = stripParens(src(value));
  if (inner.startsWith('<')) return dedent(inner);
  return `{${inner}}`;
}

// ---------- AST helpers ----------

function unwrapObject(node: ts.Expression): ts.ObjectLiteralExpression | undefined {
  let current: ts.Expression = node;
  while (ts.isSatisfiesExpression(current) || ts.isAsExpression(current) || ts.isParenthesizedExpression(current)) {
    current = current.expression;
  }
  return ts.isObjectLiteralExpression(current) ? current : undefined;
}

const asObject = (node: ts.Expression | undefined) => (node ? unwrapObject(node) : undefined);

function props(object: ts.ObjectLiteralExpression | undefined) {
  const map = new Map<string, ts.Expression>();
  for (const prop of object?.properties ?? []) {
    if (ts.isPropertyAssignment(prop)) {
      const name = ts.isIdentifier(prop.name) || ts.isStringLiteral(prop.name) ? prop.name.text : undefined;
      if (name) map.set(name, prop.initializer);
    } else if (ts.isShorthandPropertyAssignment(prop)) {
      map.set(prop.name.text, prop.name);
    }
  }
  return map;
}

function path_(node: ts.Expression | undefined, keys: string[]) {
  let current = node;
  for (const key of keys) current = props(asObject(current)).get(key);
  return current;
}

/** A string literal, template without substitutions, or `'a' + 'b'` concatenation. */
function stringValue(node: ts.Expression | undefined): string | undefined {
  if (!node) return undefined;
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  if (ts.isParenthesizedExpression(node)) return stringValue(node.expression);
  if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.PlusToken) {
    const left = stringValue(node.left);
    const right = stringValue(node.right);
    return left !== undefined && right !== undefined ? left + right : undefined;
  }
  return undefined;
}

/** Storybook's default story name: `IconSizes` → `Icon Sizes`. */
function storyNameFromExport(name: string) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1 $2')
    .replace(/_/g, ' ');
}

// ---------- Text helpers ----------

function stripParens(text: string) {
  const trimmed = text.trim();
  return trimmed.startsWith('(') && trimmed.endsWith(')') ? trimmed.slice(1, -1).trim() : trimmed;
}

function dedent(text: string) {
  const lines = text.replace(/^\n+|\s+$/g, '').split('\n');
  // The first line was sliced from its indentation; measure the rest.
  const indents = lines.slice(1).filter((l) => l.trim()).map((l) => l.match(/^ */)![0].length);
  const lastIndent = lines.length > 1 ? lines[lines.length - 1].match(/^ */)![0].length : 0;
  const cut = indents.length ? Math.min(...indents, lastIndent) : 0;
  return [lines[0], ...lines.slice(1).map((l) => l.slice(Math.min(cut, l.match(/^ */)![0].length)))].join('\n');
}

/** A `{ … }` block whose closing brace sits at the original indentation. */
function dedentBlock(text: string) {
  const lines = text.split('\n');
  const cut = lines.length > 1 ? lines[lines.length - 1].match(/^ */)![0].length : 0;
  return [lines[0], ...lines.slice(1).map((l) => l.slice(Math.min(cut, l.match(/^ */)![0].length)))].join('\n');
}

const indent = (text: string) => text.split('\n').map((l) => (l ? `  ${l}` : l)).join('\n');
