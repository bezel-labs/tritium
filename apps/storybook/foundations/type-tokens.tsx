import type { CSSProperties } from 'react'
import { readToken, useTokenVersion } from './token-environment'
import { groupTokens } from './token-source'
import './foundations.css'

const SAMPLE = 'The quick brown fox jumps over the lazy dog'
const PROPERTIES = ['font-family', 'font-size', 'font-weight', 'line-height', 'letter-spacing'] as const

const camel = (property: string) => property.replace(/-(\w)/g, (_, c: string) => c.toUpperCase())

function Cell({ cssVar }: { cssVar?: string }) {
  const value = cssVar ? readToken(cssVar) : undefined
  return (
    <td>
      <span className="foundations-value">{value ?? 'Unresolved'}</span>
      {cssVar && <code className="foundations-token-name">{cssVar}</code>}
    </td>
  )
}

/** Each semantic type style (9xl to lg) as a table row: a sample set in it, then its five values. */
export function TypeStyles() {
  useTokenVersion()
  const styles = groupTokens('semantic', 'typography')

  return (
    <div className="foundations">
      <div className="foundations-table-wrap">
        <table className="foundations-table">
          <thead>
            <tr>
              <th scope="col">Style</th>
              <th scope="col">Family</th>
              <th scope="col">Size</th>
              <th scope="col">Weight</th>
              <th scope="col">Line height</th>
              <th scope="col">Letter spacing</th>
            </tr>
          </thead>
          <tbody>
            {styles.map((style) => {
              const byProperty = new Map(style.tokens.map(({ token, label }) => [label, token.cssVar]))
              // A sample only takes a property whose variable resolves, so a gap never breaks the row.
              const sample: Record<string, string> = {}
              for (const property of PROPERTIES) {
                const cssVar = byProperty.get(property)
                if (cssVar && readToken(cssVar)) sample[camel(property)] = `var(${cssVar})`
              }
              return (
                <tr key={style.name}>
                  <th scope="row" className="foundations-table__sample" style={sample as CSSProperties}>
                    {style.name} headline
                  </th>
                  <Cell cssVar={byProperty.get('font-family')} />
                  <Cell cssVar={byProperty.get('font-size')} />
                  <Cell cssVar={byProperty.get('font-weight')} />
                  <Cell cssVar={byProperty.get('line-height')} />
                  <Cell cssVar={byProperty.get('letter-spacing')} />
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

const TITLES: Record<string, string> = {
  'font-family': 'Font families',
  'base-size': 'Base size',
  'font-size': 'Font sizes',
  'font-weight': 'Font weights',
  'line-height': 'Line heights',
  'letter-spacing': 'Letter spacing',
}

const SAMPLE_PROPERTY: Record<string, string> = {
  'font-family': 'fontFamily',
  'font-size': 'fontSize',
  'font-weight': 'fontWeight',
  'line-height': 'lineHeight',
  'letter-spacing': 'letterSpacing',
}

/** The base typography tokens: families, sizes, weights, line heights and letter spacing. */
export function TypeFoundations() {
  useTokenVersion()
  const groups = groupTokens('base', 'typography')

  return (
    <div className="foundations">
      {groups.map((group) => {
        const property = SAMPLE_PROPERTY[group.name]
        return (
          <section key={group.name} className="foundations-group" aria-labelledby={`base-type-${group.name}`}>
            <h3 id={`base-type-${group.name}`} className="foundations-group__title">
              {TITLES[group.name] ?? group.name}
            </h3>
            <div className="foundations-table-wrap">
              <table className="foundations-table foundations-table--fixed">
                <thead>
                  <tr>
                    <th scope="col">Token</th>
                    <th scope="col">Value</th>
                    <th scope="col">Sample</th>
                  </tr>
                </thead>
                <tbody>
                  {group.tokens.map(({ token, label }) => {
                    const resolved = readToken(token.cssVar) !== undefined
                    const style = property && resolved ? { [property]: `var(${token.cssVar})` } : undefined
                    return (
                      <tr key={token.cssVar}>
                        <th scope="row">
                          <span className="foundations-color__label">{label}</span>
                          <code className="foundations-token-name">{token.cssVar}</code>
                        </th>
                        <td>
                          <span className="foundations-value">{readToken(token.cssVar) ?? 'Unresolved'}</span>
                        </td>
                        <td style={style}>{SAMPLE}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )
      })}
    </div>
  )
}
