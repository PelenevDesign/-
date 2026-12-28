import { ExternalLink } from 'lucide-react';
import type { ExternalLinkBlock } from '../../types';
import { extractHostname, getSafeExternalHref } from '../../utils';

export function BlockExternalLink({ block }: { block: ExternalLinkBlock }) {
  const safeHref = getSafeExternalHref(block.url);
  if (!safeHref) return null;
  const host = extractHostname(safeHref);

  return (
    <a
      href={safeHref}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-start justify-between gap-3 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-surface)] p-4 no-underline transition-colors hover:border-[var(--border-strong)]"
    >
      <div className="space-y-1 min-w-0">
        {(block.label || host) && (
          <p className="text-xs text-[var(--text-muted)]">
            {block.label}
            {block.label && host ? ' · ' : ''}
            {host}
          </p>
        )}
        <p className="text-sm font-medium text-[var(--text)]">{block.title}</p>
        {block.description && (
          <p className="text-xs text-[var(--text-secondary)]">{block.description}</p>
        )}
      </div>
      <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]" />
    </a>
  );
}
