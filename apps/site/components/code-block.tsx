'use client';

import { Button } from '@bezel-labs/tritium';
import { useState } from 'react';
import { CheckIcon, CopyIcon } from './icons';

/** Highlighted code (HTML from shiki on the server) under a label bar with a copy button. */
export function CodeBlock({
  html,
  code,
  label = 'tsx',
  className,
}: {
  html: string;
  code: string;
  /** A file name or the language, shown in the bar above the code. */
  label?: string;
  className?: string;
}) {
  return (
    <div className={className ? `code-block ${className}` : 'code-block'}>
      <div className="code-block__bar">
        <span className="code-block__label">{label}</span>
        <CopyButton text={code} />
      </div>
      <div className="code-block__scroll" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}

export function CopyButton({ text, className }: { text: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      variant="ghost"
      size="sm"
      isIconOnly
      aria-label={copied ? 'Copied' : 'Copy code'}
      className={className}
      onPress={async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
    >
      {copied ? <CheckIcon width={16} height={16} /> : <CopyIcon width={16} height={16} />}
    </Button>
  );
}
