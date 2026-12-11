'use client';

import { Badge } from '@bezel-labs/tritium';
import { contrastOf, CopyToken, hexOf, Live } from './live';

export type RoleData = {
  role: string;
  /** Export names by state, e.g. `{ default: 'primary', hover: 'primary-hover', ... }`. */
  states: { label: string; name: string }[];
  foreground?: string;
};

export type NamedToken = { name: string; aliases: string[] };
export type Ramp = { hue: string; steps: { step: string; name: string }[] };

const title = (value: string) => value.charAt(0).toUpperCase() + value.slice(1).replace(/-/g, ' ');

/**
 * A role as it is used: its fill with its own foreground on it and the pair's contrast, then
 * each state's swatch below.
 */
function RoleSpecimen({ role, states, foreground }: RoleData) {
  const base = states.find((s) => s.label === 'default') ?? states[0];
  return (
    <figure className="role">
      <CopyToken
        name={base.name}
        className="role__tile"
        style={{ background: `var(--${base.name})`, color: foreground ? `var(--${foreground})` : undefined }}
      >
        <span className="role__sample" aria-hidden="true">
          Aa
        </span>
        <span className="role__name">{title(role)}</span>
        <Live>
          {() => {
            const ratio = foreground ? contrastOf(foreground, base.name) : undefined;
            if (ratio == null) return null;
            const passes = ratio >= 4.5;
            return (
              <span className="role__ratio">
                {ratio.toFixed(1)}:1
                <Badge variant={passes ? 'outline' : 'destructive'}>{passes ? 'AA' : 'Below AA'}</Badge>
              </span>
            );
          }}
        </Live>
      </CopyToken>
      <figcaption className="role__states">
        {states.map((state) => (
          <CopyToken key={state.name} name={state.name} className="role__state">
            <span className="role__chip" style={{ background: `var(--${state.name})` }} />
            <span className="role__state-label">{title(state.label)}</span>
            <code>--{state.name}</code>
            <Live fallback={<span className="token-hex">&nbsp;</span>}>
              {() => <span className="token-hex">{hexOf(state.name) ?? 'Unresolved'}</span>}
            </Live>
          </CopyToken>
        ))}
      </figcaption>
    </figure>
  );
}

export function SemanticRoles({ roles }: { roles: RoleData[] }) {
  return (
    <div className="roles">
      {roles.map((role) => (
        <RoleSpecimen key={role.role} {...role} />
      ))}
    </div>
  );
}

/** One row per variable: swatch, name, the other names it feeds, and its value. */
export function TokenRows({ tokens }: { tokens: NamedToken[] }) {
  return (
    <ul className="token-rows">
      {tokens.map(({ name, aliases }) => (
        <li key={name}>
          <CopyToken name={name} className="token-row">
            <span className="token-row__chip" style={{ background: `var(--${name})` }} />
            <code className="token-row__name">--{name}</code>
            <span className="token-row__aliases">{aliases.length > 0 && aliases.map((a) => `--${a}`).join(', ')}</span>
            <Live fallback={<span className="token-hex">&nbsp;</span>}>
              {() => <span className="token-hex">{hexOf(name) ?? 'Unresolved'}</span>}
            </Live>
          </CopyToken>
        </li>
      ))}
    </ul>
  );
}

/** Chart colors in series order, as one strip. */
export function ChartStrip({ names }: { names: string[] }) {
  return (
    <div className="chart-strip">
      {names.map((name, i) => (
        <CopyToken key={name} name={name} className="chart-strip__tile" style={{ background: `var(--${name})` }}>
          <span className="chart-strip__label">{i + 1}</span>
        </CopyToken>
      ))}
    </div>
  );
}

/** Every hue as a row of steps: a chart to read across (one hue) and down (one step). */
export function PaletteChart({ ramps }: { ramps: Ramp[] }) {
  const steps = ramps[0]?.steps.map((s) => s.step) ?? [];
  return (
    <div className="palette-chart" role="table" aria-label="Palette">
      <div className="palette-chart__row palette-chart__head" role="row">
        <span role="columnheader">Hue</span>
        {steps.map((step) => (
          <span key={step} role="columnheader">
            {step}
          </span>
        ))}
      </div>
      {ramps.map((ramp) => (
        <div key={ramp.hue} className="palette-chart__row" role="row">
          <span className="palette-chart__hue" role="rowheader">
            {title(ramp.hue)}
          </span>
          {ramp.steps.map(({ step, name }) => (
            <span key={step} role="cell">
              <Live fallback={<span className="palette-chart__tile" style={{ background: `var(--${name})` }} />}>
                {() => (
                  <CopyToken
                    name={name}
                    className="palette-chart__tile"
                    style={{ background: `var(--${name})` }}
                  >
                    <span className="palette-chart__hex">{hexOf(name)}</span>
                  </CopyToken>
                )}
              </Live>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
