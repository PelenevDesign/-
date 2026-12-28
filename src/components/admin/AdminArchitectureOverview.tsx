import { CONTENT_BLOCK_LABELS, PUBLICATION_STATUS_LABELS } from '../../types';
import { Badge } from '../ui';

const PLANNED_ADMIN_MODULES = [
  {
    title: 'Публикации и черновики',
    description: 'Создание, редактирование, предпросмотр, переключение статусов и планирование публикации.',
  },
  {
    title: 'Блочный редактор',
    description: 'Добавление, настройка и изменение порядка всех 13 типов безопасных контентных блоков.',
  },
  {
    title: 'Управление категориями',
    description: 'Добавление, редактирование, скрытие, удаление и изменение порядка динамических категорий.',
  },
  {
    title: 'Медиафайлы',
    description: 'Загрузка изображений и скачиваемых файлов в объектное хранилище с проверкой MIME-типов и размеров.',
  },
  {
    title: 'SEO-настройки',
    description: 'Индивидуальные Title, Description, Canonical URL, Open Graph и управление индексацией.',
  },
  {
    title: 'Настройки платформы',
    description: 'Управление общими параметрами сайта, ссылками и флагами будущих модулей (feature flags).',
  },
];

export function AdminArchitectureOverview() {
  return (
    <div className="space-y-6">
      <section className="space-y-3">
        <h2 className="text-base font-semibold text-[var(--text)]">Планируемые модули админ-панели</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {PLANNED_ADMIN_MODULES.map((mod) => (
            <div
              key={mod.title}
              className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-surface)] p-4"
            >
              <h3 className="text-sm font-semibold text-[var(--text)]">{mod.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                {mod.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-surface)] p-4">
          <h3 className="text-sm font-semibold text-[var(--text)]">Статусы публикаций</h3>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {Object.entries(PUBLICATION_STATUS_LABELS).map(([key, label]) => (
              <Badge key={key} variant="outline">
                {label} ({key})
              </Badge>
            ))}
          </div>
        </div>

        <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-surface)] p-4">
          <h3 className="text-sm font-semibold text-[var(--text)]">
            Поддерживаемые типы блоков ({Object.keys(CONTENT_BLOCK_LABELS).length})
          </h3>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {Object.values(CONTENT_BLOCK_LABELS).map((label) => (
              <Badge key={label}>{label}</Badge>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
