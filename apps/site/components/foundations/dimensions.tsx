'use client';

import { CopyToken, Live, readToken } from './live';

export type Dimension = { label: string; name: string; empty?: boolean };

/** Spacing as a ruler: each size drawn at its real length. */
export function SpacingRuler({ items }: { items: Dimension[] }) {
  return (
    <ul className="ruler">
      {items.map(({ label, name }) => (
        <li key={name}>
          <CopyToken name={name} className="ruler__row">
            <code className="ruler__name">{label}</code>
            <Live fallback={<span className="ruler__value">&nbsp;</span>}>
              {() => <span className="ruler__value">{readToken(`--${name}`) ?? 'Unresolved'}</span>}
            </Live>
            <span className="ruler__track">
              <span className="ruler__bar" style={{ width: `var(--${name})` }} />
            </span>
          </CopyToken>
        </li>
      ))}
    </ul>
  );
}

/** Radii or border widths as tiles, each tile drawn with the token. */
export function ShapeTiles({ items, mode }: { items: Dimension[]; mode: 'radius' | 'width' }) {
  return (
    <ul className="shape-tiles">
      {items.map(({ label, name, empty }) => (
        <li key={name}>
          <CopyToken name={name} className="shape-tile">
            <span
              className={[
                'shape-tile__shape',
                mode === 'width' && 'shape-tile__shape--outline',
                mode === 'width' && empty && 'shape-tile__shape--none',
              ]
                .filter(Boolean)
                .join(' ')}
              style={mode === 'radius' ? { borderRadius: `var(--${name})` } : { borderWidth: `var(--${name})` }}
            />
            <span className="shape-tile__label">{label}</span>
            <Live fallback={<span className="shape-tile__value">&nbsp;</span>}>
              {() => <span className="shape-tile__value">{readToken(`--${name}`) ?? 'Unresolved'}</span>}
            </Live>
          </CopyToken>
        </li>
      ))}
    </ul>
  );
}
