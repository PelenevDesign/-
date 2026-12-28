import { Download, File } from 'lucide-react';
import type { DownloadBlock } from '../../types';
import { getSafeExternalHref } from '../../utils';

export function BlockDownload({ block }: { block: DownloadBlock }) {
  const safeHref = getSafeExternalHref(block.fileUrl);
  if (!safeHref) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-surface)] p-4">
      <div className="flex items-start gap-3 min-w-0">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--bg-muted)] text-[var(--text-secondary)]">
          <File className="h-4 w-4" />
        </span>
        <div className="space-y-0.5 min-w-0">
          <p className="text-sm font-medium text-[var(--text)]">{block.title}</p>
          <p className="text-xs text-[var(--text-muted)]">
            {block.fileName}
            {block.fileType ? ` · ${block.fileType}` : ''}
            {block.fileSize ? ` · ${block.fileSize}` : ''}
          </p>
          {block.description && (
            <p className="text-xs text-[var(--text-secondary)]">{block.description}</p>
          )}
        </div>
      </div>

      <a
        href={safeHref}
        download={block.fileName}
        className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text)] no-underline hover:bg-[var(--bg-muted)]"
      >
        <Download className="h-3.5 w-3.5" />
        Скачать
      </a>
    </div>
  );
}
