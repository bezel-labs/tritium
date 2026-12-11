import type { CSSProperties } from 'react'
import { readToken, useTokenVersion } from './token-environment'
import { groupTokens } from './token-source'
import './foundations.css'

type Dimension = {
  category: 'border' | 'spacing'
  /** Group in the token file: `size`, `radius` or `width`. */
  group: string
  /** How a value is drawn in the Preview column. */
  preview: (cssVar: string) => { className: string; style: CSSProperties }
}

const DIMENSIONS = {
  spacing: {
    category: 'spacing',
    group: 'size',
    preview: (cssVar) => ({ className: 'foundations-preview-bar', style: { width: `var(${cssVar})` } }),
  },
  radius: {
    category: 'border',
    group: 'radius',
    preview: (cssVar) => ({ className: 'foundations-preview-box', style: { borderRadius: `var(${cssVar})` } }),
  },
  'border-width': {
    category: 'border',
    group: 'width',
    preview: (cssVar) => ({
      className: 'foundations-preview-box foundations-preview-box--outline',
      style: { borderWidth: `var(${cssVar})` },
    }),
  },
} satisfies Record<string, Dimension>

export type DimensionKind = keyof typeof DIMENSIONS

/** The dimension tokens of one group (spacing sizes, radii or border widths), each drawn at its real size. */
export function DimensionTokens({ kind }: { kind: DimensionKind }) {
  useTokenVersion()
  const { category, group, preview } = DIMENSIONS[kind]
  const tokens = groupTokens('base', category).find((entry) => entry.name === group)?.tokens ?? []

  return (
    <div className="foundations">
      <div className="foundations-table-wrap">
        <table className="foundations-table foundations-table--fixed">
          <thead>
            <tr>
              <th scope="col">Token</th>
              <th scope="col">Value</th>
              <th scope="col">Preview</th>
            </tr>
          </thead>
          <tbody>
            {tokens.map(({ token, label }) => {
              const value = readToken(token.cssVar)
              // A token with no value gets no preview, so nothing is drawn at a made-up size.
              const { className, style } = preview(token.cssVar)
              return (
                <tr key={token.cssVar}>
                  <th scope="row">
                    <span className="foundations-color__label">{label}</span>
                    <code className="foundations-token-name">{token.cssVar}</code>
                  </th>
                  <td>
                    <span className="foundations-value">{value ?? 'Unresolved'}</span>
                  </td>
                  <td>{value ? <div className={className} style={style} /> : null}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
