import { SITE_CONFIG } from '../config';
import { useDocumentMeta } from '../hooks';
import { ROUTES } from '../router/routes';

const ROADMAP_ITEMS = [
  'Платные обучающие продукты',
  'Готовые пакеты автоматизаций',
  'ИИ-помощники',
  'Магазин цифровых продуктов',
  'Личный кабинет пользователя',
  'История покупок',
  'Прогресс обучения',
];

export function AboutPage() {
  useDocumentMeta({
    title: `О платформе — ${SITE_CONFIG.siteName}`,
    description: SITE_CONFIG.description,
    canonicalPath: ROUTES.about,
  });

  return (
    <div className="max-w-3xl space-y-12">
      <header className="space-y-3">
        <h1 className="text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--text)] sm:text-[40px]">
          О платформе
        </h1>
        <p className="text-[16px] leading-relaxed text-[var(--text-secondary)]">
          {SITE_CONFIG.description}
        </p>
      </header>

      <section className="grid gap-8 border-t border-[var(--border)] pt-8 sm:grid-cols-2">
        <div className="space-y-2">
          <h2 className="text-[17px] font-semibold text-[var(--text)]">Текущий этап</h2>
          <p className="text-[14.5px] leading-relaxed text-[var(--text-secondary)]">
            Бесплатный доступ к обучающим материалам без регистрации. Интерфейс отделён от слоя
            данных, чтобы локальные заглушки можно было заменить на PostgreSQL и Supabase без
            переписывания компонентов.
          </p>
        </div>
        <div className="space-y-2">
          <h2 className="text-[17px] font-semibold text-[var(--text)]">Безопасность контента</h2>
          <p className="text-[14.5px] leading-relaxed text-[var(--text-secondary)]">
            Публикации строятся из типизированных блоков. Произвольный HTML и JavaScript из
            пользовательского контента запрещены, а внешние видео встраиваются только из
            разрешённого списка провайдеров.
          </p>
        </div>
      </section>

      <section className="space-y-4 border-t border-[var(--border)] pt-8">
        <h2 className="text-[18px] font-semibold text-[var(--text)]">Планы развития</h2>
        <ul className="divide-y divide-[var(--border)]">
          {ROADMAP_ITEMS.map((item, idx) => (
            <li
              key={item}
              className="flex items-baseline gap-3 py-3 text-[14.5px] text-[var(--text-secondary)]"
            >
              <span className="text-[12px] tabular-nums text-[var(--text-muted)]">
                {String(idx + 1).padStart(2, '0')}.
              </span>
              <span className="text-[var(--text)]">{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
