import type { ReactNode } from 'react';

interface SectionHeaderProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

export function SectionHeader({ title, description, action }: SectionHeaderProps) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-3">
      <div className="space-y-1">
        <h2 className="text-[22px] font-semibold tracking-tight text-[var(--text)] sm:text-[24px]">
          {title}
        </h2>
        {description && (
          <p className="text-[14px] text-[var(--text-secondary)]">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
