import { AlertTriangle, Info, Lightbulb, ShieldAlert } from 'lucide-react';
import type { CalloutBlock, CalloutVariant } from '../../types';
import { cn } from '../../utils';

const VARIANT_CONFIG: Record<CalloutVariant, { icon: typeof Info; className: string }> = {
  info: {
    icon: Info,
    className: 'border-[var(--info-border)] bg-[var(--info-bg)] text-[var(--info-text)]',
  },
  tip: {
    icon: Lightbulb,
    className: 'border-[var(--success-border)] bg-[var(--success-bg)] text-[var(--success-text)]',
  },
  warning: {
    icon: AlertTriangle,
    className: 'border-[var(--warn-border)] bg-[var(--warn-bg)] text-[var(--warn-text)]',
  },
  important: {
    icon: ShieldAlert,
    className: 'border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-text)]',
  },
};

export function BlockCallout({ block }: { block: CalloutBlock }) {
  const cfg = VARIANT_CONFIG[block.variant];
  const Icon = cfg.icon;

  return (
    <aside
      className={cn(
        'flex items-start gap-3 rounded-[var(--radius-md)] border px-4 py-3.5 text-sm',
        cfg.className
      )}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
      <div className="space-y-1">
        {block.title && <p className="font-semibold">{block.title}</p>}
        <p className="text-xs leading-relaxed opacity-90">{block.text}</p>
      </div>
    </aside>
  );
}
