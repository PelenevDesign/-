import { Link } from 'react-router-dom';
import { EmptyState } from '../components/ui';
import { SITE_CONFIG } from '../config';
import { useDocumentMeta } from '../hooks';
import { ROUTES } from '../router/routes';

export function NotFoundPage() {
  useDocumentMeta({
    title: `Страница не найдена — ${SITE_CONFIG.siteName}`,
    noIndex: true,
  });

  return (
    <EmptyState
      title="Страница не найдена (404)"
      description="Запрошенный адрес не существует или был перемещён."
      action={
        <Link
          to={ROUTES.home}
          className="rounded-[var(--radius-sm)] bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-fg)] no-underline hover:bg-[var(--accent-hover)]"
        >
          На главную
        </Link>
      }
    />
  );
}
