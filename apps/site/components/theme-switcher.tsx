'use client';

import { CONTEXTS, Select, SelectItem } from '@bezel-labs/tritium';
import { applyContext } from './apply-context';
import { useActiveContext } from './use-context';

export const contextLabel = (context: string) => context.charAt(0).toUpperCase() + context.slice(1);

/** Lists the contexts (themes) from the Bezel project, so a context added in Bezel shows up here. */
export function ThemeSwitcher() {
  const context = useActiveContext();
  return (
    <Select
      aria-label="Theme"
      size="sm"
      className="theme-switcher"
      value={context}
      onChange={(key) => key != null && applyContext(String(key))}
    >
      {CONTEXTS.map((name) => (
        <SelectItem key={name} id={name}>
          {contextLabel(name)}
        </SelectItem>
      ))}
    </Select>
  );
}
