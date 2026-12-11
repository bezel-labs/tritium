import tokens from '@bezel-labs/tritium/design-tokens.json'

/**
 * Reads the Bezel token source (design-tokens.json) so the documentation never keeps its own
 * list of tokens. A token is any node that carries an `exportName`; that name is its CSS variable.
 * Groups follow the file's structure: `base`/`semantic` > category > group > token.
 */

export type TokenKind = 'color' | 'fontFamily' | 'fontWeight' | 'dimension' | 'number' | 'other'

export type Token = {
  /** CSS variable, e.g. `--primary-hover`. */
  cssVar: string
  /** Path in design-tokens.json, e.g. `semantic.color.primary.hover`. */
  path: string[]
  kind: TokenKind
}

type TokenNode = {
  $type?: string
  $extensions?: { 'new.bezel.app'?: { exportName?: string[] } }
  [key: string]: unknown
}

const KINDS: readonly TokenKind[] = ['color', 'fontFamily', 'fontWeight', 'dimension', 'number']
const toKind = (type?: string): TokenKind => KINDS.find((kind) => kind === type) ?? 'other'

function collect(node: TokenNode, path: string[], inheritedType: string | undefined, out: Token[]) {
  const type = node.$type ?? inheritedType
  const exportName = node.$extensions?.['new.bezel.app']?.exportName?.[0]
  if (exportName) out.push({ cssVar: `--${exportName}`, path, kind: toKind(type) })
  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith('$') || typeof child !== 'object' || child === null) continue
    collect(child as TokenNode, [...path, key], type, out)
  }
}

const allTokens: Token[] = []
collect(tokens as TokenNode, [], undefined, allTokens)

export type TokenGroup = {
  /** The group's name in the token file, e.g. `electric-violet` or `primary`. */
  name: string
  tokens: { token: Token; label: string }[]
}

/** Tokens of one section (`base` or `semantic`) and category (`color` or `typography`), grouped by the next path segment. */
export function groupTokens(
  section: 'base' | 'semantic',
  category: 'color' | 'typography' | 'border' | 'spacing',
  include: (token: Token) => boolean = () => true,
): TokenGroup[] {
  const groups = new Map<string, TokenGroup>()
  for (const token of allTokens) {
    const [tokenSection, tokenCategory, group, ...rest] = token.path
    if (tokenSection !== section || tokenCategory !== category || !group || !include(token)) continue
    const entry = groups.get(group) ?? { name: group, tokens: [] }
    entry.tokens.push({ token, label: rest.join(' ') || group })
    groups.set(group, entry)
  }
  return [...groups.values()]
}
