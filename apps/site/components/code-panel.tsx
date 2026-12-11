'use client';

import { Tab, TabList, TabPanel, Tabs } from '@bezel-labs/tritium';
import { useState } from 'react';
import { CopyButton } from './code-block';
import { FileIcon, TerminalIcon } from './icons';

type Kind = 'terminal' | 'file';

function Label({ kind, children }: { kind: Kind; children: string }) {
  const Icon = kind === 'terminal' ? TerminalIcon : FileIcon;
  return (
    <span className="code-panel__label">
      <Icon width={14} height={14} />
      {children}
    </span>
  );
}

/**
 * A borderless code panel: a raised fill, the file or terminal named with an icon in the corner,
 * a copy button opposite, and line numbers for files longer than a line or two.
 */
export function CodePanel({
  html,
  code,
  label,
  kind = 'file',
  lineNumbers,
}: {
  html: string;
  code: string;
  label: string;
  kind?: Kind;
  lineNumbers?: boolean;
}) {
  const numbered = lineNumbers ?? code.split('\n').length > 3;
  return (
    <div className="code-panel" data-line-numbers={numbered || undefined}>
      <div className="code-panel__bar">
        <Label kind={kind}>{label}</Label>
        <CopyButton text={code} className="code-panel__copy" />
      </div>
      <div className="code-panel__scroll" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}

export type CodeTab = { id: string; label: string; code: string; html: string };

/** The same command for each package manager; the copy button copies the visible one. */
export function CodeTabs({ tabs, label }: { tabs: CodeTab[]; label: string }) {
  const [selected, setSelected] = useState(tabs[0].id);
  const current = tabs.find((tab) => tab.id === selected) ?? tabs[0];
  return (
    <Tabs className="code-panel code-panel--tabs" selectedKey={selected} onSelectionChange={(key) => setSelected(String(key))}>
      <div className="code-panel__bar">
        <TabList aria-label={label} className="code-panel__tabs">
          {tabs.map((tab) => (
            <Tab key={tab.id} id={tab.id}>
              {tab.label}
            </Tab>
          ))}
        </TabList>
        <CopyButton text={current.code} className="code-panel__copy" />
      </div>
      {tabs.map((tab) => (
        <TabPanel key={tab.id} id={tab.id} className="code-panel__scroll">
          <div dangerouslySetInnerHTML={{ __html: tab.html }} />
        </TabPanel>
      ))}
    </Tabs>
  );
}
