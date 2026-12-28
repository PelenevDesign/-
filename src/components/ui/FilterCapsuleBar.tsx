import { cn } from '../../utils';

export interface FilterCapsuleOption<T extends string = string> {
  value: T;
  label: string;
}

interface FilterCapsuleBarProps<T extends string> {
  label: string;
  options: FilterCapsuleOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

/**
 * Горизонтальный ряд интерактивных фильтров в форме капсул (Референс №1).
 * Это кликабельные кнопки (<button>), а не декоративные бейджи метаданных.
 */
export function FilterCapsuleBar<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: FilterCapsuleBarProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        'no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0',
        className
      )}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value || '__all__'}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              'min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-150',
              active
                ? 'bg-[var(--capsule-active-bg)] text-[var(--capsule-active-fg)]'
                : 'bg-[var(--capsule-bg)] text-[var(--capsule-fg)] hover:opacity-85'
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
