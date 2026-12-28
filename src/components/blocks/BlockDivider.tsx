import type { DividerBlock } from '../../types';

export function BlockDivider({ block }: { block: DividerBlock }) {
  if (!block.label) {
    return <hr className="border-0 border-t border-[var(--border)]" />;
  }

  return (
    <div className="flex items-center gap-3 py-2" role="separator" aria-label={block.label}>
      <span className="h-px flex-1 bg-[var(--border)]" />
      <span className="text-[12.5px] font-medium text-[var(--text-muted)]">
        {block.label}
      </span>
      <span className="h-px flex-1 bg-[var(--border)]" />
    </div>
  );
}
