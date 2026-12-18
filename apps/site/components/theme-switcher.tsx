'use client';

import { Select, SelectItem } from '@bezel-labs/tritium';
import { selector, useTheme } from './use-context';

/** Lists the contexts (themes) from the Bezel project, so a context added in Bezel shows up here. */
export function ThemeSwitcher() {
  const { themes, selected: context } = useTheme();
  return (
    <Select
      aria-label="Theme"
      size="sm"
      className="theme-switcher"
      value={context}
      onChange={(key) => key != null && selector.select(String(key))}
    >
      {themes.map(({ id: name, label }) => (
        <SelectItem key={name} id={name}>
          {label}
        </SelectItem>
      ))}
    </Select>
  );
}
