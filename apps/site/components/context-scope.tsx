'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';

/** The `:root` rule plus, for a named context, its `.name` rule, from the loaded Bezel stylesheet. */
function contextDeclarations(context: string) {
  const selectors = context === 'default' ? [':root'] : [':root', `.${context}`];
  const parts: string[] = [];
  for (const selector of selectors) {
    for (const sheet of Array.from(document.styleSheets)) {
      let rules: CSSRuleList;
      try {
        rules = sheet.cssRules;
      } catch {
        continue; // cross-origin sheet (fonts)
      }
      for (const rule of Array.from(rules)) {
        if (rule instanceof CSSStyleRule && rule.selectorText === selector && rule.style.getPropertyValue('--background')) {
          parts.push(rule.style.cssText);
        }
      }
    }
  }
  return parts.join(';');
}

/**
 * Renders its children in one Bezel context whatever the page's context is, by re-declaring that
 * context's variables on the wrapper. Used to show contexts side by side.
 */
export function ContextScope({ context, className, children }: { context: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (ref.current) ref.current.style.cssText = contextDeclarations(context);
  }, [context]);
  return (
    <div ref={ref} className={className} data-context={context}>
      {children}
    </div>
  );
}
