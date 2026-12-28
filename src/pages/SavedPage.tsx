import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PublicationGrid } from '../components/publications';
import { Button, EmptyState } from '../components/ui';
import { SITE_CONFIG } from '../config';
import { useDocumentMeta, useSavedItems } from '../hooks';
import { ROUTES } from '../router/routes';
import { categoryService, publicationService } from '../services';
import type { Category, Publication } from '../types';

export function SavedPage() {
  useDocumentMeta({
    title: `Избранное — ${SITE_CONFIG.siteName}`,
    description: 'Сохранённые материалы для быстрого возврата к обучению.',
    canonicalPath: ROUTES.saved,
    noIndex: true,
  });

  const { savedIds, isSaved, toggleSaved, clearSaved } = useSavedItems();
  const [categories, setCategories] = useState<Category[]>([]);
  const [allPublications, setAllPublications] = useState<Publication[]>([]);

  useEffect(() => {
    let active = true;
    Promise.all([categoryService.getAll(), publicationService.getPublished()]).then(
      ([cats, pubs]) => {
        if (!active) return;
        setCategories(cats);
        setAllPublications(pubs);
      }
    );
    return () => {
      active = false;
    };
  }, []);

  const categoriesById = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.id, c])),
    [categories]
  );

  const savedPublications = useMemo(() => {
    const byId = new Map(allPublications.map((p) => [p.id, p]));
    return savedIds
      .map((id) => byId.get(id))
      .filter((item): item is Publication => Boolean(item));
  }, [allPublications, savedIds]);

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2.5">
          <h1 className="text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--text)] sm:text-[40px]">
            Избранное
          </h1>
          <p className="text-[15px] text-[var(--text-secondary)]">
            Сохранённые материалы хранятся локально в браузере без обязательной регистрации.
          </p>
        </div>

        {savedPublications.length > 0 && (
          <Button variant="secondary" size="sm" onClick={clearSaved}>
            Очистить список
          </Button>
        )}
      </header>

      {savedPublications.length > 0 ? (
        <PublicationGrid
          publications={savedPublications}
          categoriesById={categoriesById}
          isSaved={isSaved}
          onToggleSave={toggleSaved}
        />
      ) : (
        <EmptyState
          title="В избранном пока пусто"
          description="Нажмите на значок закладки на любой обложке или внутри материала, чтобы вернуться к нему позже."
          action={
            <Link
              to={ROUTES.learn}
              className="rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--accent-fg)] no-underline hover:bg-[var(--accent-hover)]"
            >
              Перейти к материалам
            </Link>
          }
        />
      )}
    </div>
  );
}
