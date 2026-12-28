import type { ReactNode } from 'react';
import { cn } from '../../utils';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'outline' | 'muted';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-[var(--radius-sm)] px-2 py-0.5 text-xs font-medium whitespace-nowrap',
        variant === 'default' && 'bg-[var(--bg-muted)] text-[var(--text-secondary)]',
        variant === 'outline' && 'border border-[var(--border)] text-[var(--text-secondary)]',
        variant === 'muted' && 'text-[var(--text-muted)]',
        className
      )}
    >
      {children}
    </span>
  );
}
