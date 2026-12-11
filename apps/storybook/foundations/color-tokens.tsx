import { readToken, readableOn, toHex, useTokenVersion } from './token-environment'
import { groupTokens, type Token } from './token-source'
import './foundations.css'

function ColorRow({ token }: { token: Token }) {
  const declared = readToken(token.cssVar)
  const hex = declared ? toHex(declared) : undefined

  if (!declared || !hex) {
    return (
      <li className="foundations-row foundations-row--unresolved">
        <code>{token.cssVar}</code>
        <span>Unresolved</span>
      </li>
    )
  }

  return (
    <li
      className="foundations-row"
      title={declared}
      style={{ backgroundColor: `var(${token.cssVar})`, color: `var(${readableOn(declared)})` }}
    >
      <code>{token.cssVar}</code>
      <span>{hex}</span>
    </li>
  )
}

/** Every color token of one section of the token file, one card per group, as the file groups them. */
export function ColorTokens({ section }: { section: 'base' | 'semantic' }) {
  useTokenVersion()
  const groups = groupTokens(section, 'color')

  return (
    <div className="foundations">
      <div className="foundations-cards">
        {groups.map((group) => (
          <section key={group.name} className="foundations-card" aria-labelledby={`color-${section}-${group.name}`}>
            <h3 id={`color-${section}-${group.name}`} className="foundations-card__title">
              {group.name}
            </h3>
            <ul className="foundations-rows">
              {group.tokens.map(({ token }) => (
                <ColorRow key={token.cssVar} token={token} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
