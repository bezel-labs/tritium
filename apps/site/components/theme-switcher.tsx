'use client';

import { Select, SelectItem } from '@bezel-labs/tritium';
import { applyContext, contextLabel, useActiveContext, useContexts } from './use-context';

export { contextLabel } from './use-context';

/** Lists the contexts (themes) from the Bezel project, so a context added in Bezel shows up here. */
export function ThemeSwitcher() {
  const contexts = useContexts();
  const context = useActiveContext();
  return (
    <Select
      aria-label="Theme"
      size="sm"
      className="theme-switcher"
      value={context}
      onChange={(key) => key != null && applyContext(String(key))}
    >
      {contexts.map((name) => (
        <SelectItem key={name} id={name}>
          {contextLabel(name)}
        </SelectItem>
      ))}
    </Select>
  );
}
