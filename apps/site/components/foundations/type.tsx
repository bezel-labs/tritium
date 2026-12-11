'use client';

import { CopyToken, Live, readToken } from './live';

export type TypeStyle = {
  style: string;
  /** Export names for each property, keyed by property (font-family, font-size, ...). */
  vars: Partial<Record<'font-family' | 'font-size' | 'font-weight' | 'line-height' | 'letter-spacing', string>>;
};

const SAMPLE = 'Tokens become components';

const value = (name?: string) => (name ? readToken(`--${name}`) : undefined);
const familyName = (stack?: string) => stack?.split(',')[0].replace(/["']/g, '').trim();

/** Each type style set in itself, with its resolved values beside it. */
export function TypeSpecimens({ styles }: { styles: TypeStyle[] }) {
  return (
    <ol className="type-specimens">
      {styles.map(({ style, vars }) => (
        <li key={style} className="type-specimen">
          <div className="type-specimen__meta">
            <span className="type-specimen__name">{style}</span>
            <Live fallback={<span className="type-specimen__values">&nbsp;</span>}>
              {() => (
                <span className="type-specimen__values">
                  {[value(vars['font-size']), value(vars['line-height']), value(vars['font-weight'])]
                    .filter(Boolean)
                    .join(' · ')}
                  {value(vars['letter-spacing']) && value(vars['letter-spacing']) !== '0em' && ` · ${value(vars['letter-spacing'])}`}
                </span>
              )}
            </Live>
          </div>
          <p
            className="type-specimen__sample"
            style={{
              fontFamily: vars['font-family'] && `var(--${vars['font-family']})`,
              fontSize: vars['font-size'] && `var(--${vars['font-size']})`,
              fontWeight: vars['font-weight'] && `var(--${vars['font-weight']})`,
              lineHeight: vars['line-height'] && `var(--${vars['line-height']})`,
              letterSpacing: vars['letter-spacing'] && `var(--${vars['letter-spacing']})`,
            }}
          >
            {SAMPLE}
          </p>
        </li>
      ))}
    </ol>
  );
}

/** Each font family as a specimen: a large Aa, its name, and the alphabet. */
export function FamilySpecimens({ families }: { families: { role: string; name: string }[] }) {
  return (
    <div className="families">
      {families.map(({ role, name }) => (
        <CopyToken key={name} name={name} className="family" style={{ fontFamily: `var(--${name})` }}>
          <span className="family__aa" aria-hidden="true">
            Aa
          </span>
          <span className="family__meta">
            <span className="family__role">{role}</span>
            <Live fallback={<span className="family__name">&nbsp;</span>}>
              {() => <span className="family__name">{familyName(value(name)) ?? 'Unresolved'}</span>}
            </Live>
            <code>--{name}</code>
          </span>
          <span className="family__glyphs" aria-hidden="true">
            ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789
          </span>
        </CopyToken>
      ))}
    </div>
  );
}

/** A single-property scale (sizes, weights, line heights): name, value, and a sample using it. */
export function ScaleRows({
  items,
  property,
}: {
  items: { label: string; name: string }[];
  property: 'fontSize' | 'fontWeight' | 'lineHeight' | 'letterSpacing';
}) {
  return (
    <ul className="scale-rows">
      {items.map(({ label, name }) => (
        <li key={name}>
          <CopyToken name={name} className="scale-row">
            <code className="scale-row__name">--{name}</code>
            <Live fallback={<span className="scale-row__value">&nbsp;</span>}>
              {() => <span className="scale-row__value">{value(name) ?? 'Unresolved'}</span>}
            </Live>
            <span
              className="scale-row__sample"
              style={property === 'lineHeight' ? { lineHeight: `var(--${name})` } : { [property]: `var(--${name})` }}
            >
              {property === 'lineHeight' ? 'Line height sets the rhythm of running text in a column.' : `Aa ${label}`}
            </span>
          </CopyToken>
        </li>
      ))}
    </ul>
  );
}
