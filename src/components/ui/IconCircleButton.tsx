import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../../utils';

interface IconCircleButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  active?: boolean;
  size?: 'sm' | 'md';
  /** Светлое стекло поверх тёмной обложки/видео */
  tone?: 'surface' | 'overlay';
}

/**
 * Компактная круглая кнопка управления (принцип Референса №1).
 * Соблюдает минимальную область нажатия ≥40px (на мобильных ≥44px).
 */
export function IconCircleButton({
  label,
  active = false,
  size = 'md',
  tone = 'surface',
  className,
  type = 'button',
  ...props
}: IconCircleButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors duration-150',
        'disabled:cursor-not-allowed disabled:opacity-50',
        size === 'sm' ? 'h-9 w-9 min-h-[36px] min-w-[36px]' : 'h-10 w-10 sm:h-10 sm:w-10 min-h-[44px] min-w-[44px] sm:min-h-[40px] sm:min-w-[40px]',
        tone === 'surface' &&
          (active
            ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
            : 'border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text)] hover:bg-[var(--bg-muted)]'),
        tone === 'overlay' &&
          (active
            ? 'bg-white text-neutral-950'
            : 'bg-black/45 text-white backdrop-blur-md hover:bg-black/65'),
        className
      )}
      {...props}
    />
  );
}
