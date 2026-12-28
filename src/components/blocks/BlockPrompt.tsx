import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import type { PromptBlock } from '../../types';
import { Badge, Button } from '../ui';

export function BlockPrompt({ block }: { block: PromptBlock }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(block.prompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = block.prompt;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg-muted)] px-4 py-2.5">
        <div className="space-y-0.5">
          {block.title && <p className="text-sm font-medium text-[var(--text)]">{block.title}</p>}
          {block.toolHint && <p className="text-xs text-[var(--text-muted)]">{block.toolHint}</p>}
        </div>
        <Button variant="secondary" size="sm" onClick={handleCopy}>
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? 'Скопировано' : 'Копировать'}</span>
        </Button>
      </div>

      <div className="space-y-3 p-4">
        {block.description && (
          <p className="text-xs text-[var(--text-secondary)]">{block.description}</p>
        )}
        <pre className="overflow-x-auto whitespace-pre-wrap rounded-[var(--radius-sm)] bg-[var(--code-bg)] p-3 font-mono text-xs leading-relaxed text-[var(--code-text)]">
          {block.prompt}
        </pre>
        {block.variables && block.variables.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--text-muted)]">
            <span>Переменные:</span>
            {block.variables.map((v) => (
              <Badge key={v} variant="outline">
                [{v}]
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
