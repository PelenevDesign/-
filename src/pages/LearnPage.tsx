import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PublicationGrid } from '../components/publications';
import { Button, EmptyState, FilterCapsuleBar, type FilterCapsuleOption } from '../components/ui';
import { SITE_CONFIG } from '../config';
import { useDocumentMeta, useSavedItems } from '../hooks';
import { ROUTES } from '../router/routes';
import { categoryService, publicationService } from '../services';
import {
  DIFFICULTY_LABELS,
  PUBLICATION_FORMAT_LABELS,
  type Category,
  type DifficultyLevel,
  type Publication,
  type PublicationFormat,
  type PublicationSort,
} from '../types';
import { pluralizeRu } from '../utils';

const FORMAT_OPTIONS: FilterCapsuleOption<PublicationFormat | ''>[] = [
  { value: '', label: 'Все форматы' },
  ...(Object.entries(PUBLICATION_FORMAT_LABELS) as [PublicationFormat, string][]).map(
    ([value, label]) => ({ value, label })
  ),
];

export function LearnPage() {
  useDocumentMeta({
    title: `Материалы — ${SITE_CONFIG.siteName}`,
    description:
      'Все опубликованные видеоуроки, гайды, посты и подборки промптов с фильтрацией по категориям, формату, сложности и длительности.',
    canonicalPath: ROUTES.learn,
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const { isSaved, toggleSaved } = useSavedItems();
  const [categories, setCategories] = useState<Category[]>([]);
  const [publications, setPublications] = useState<Publication[]>([]);

  const selectedCategory = searchParams.get('category') ?? '';
  const selectedFormat = (searchParams.get('format') ?? '') as PublicationFormat | '';
  const selectedDifficulty = (searchParams.get('difficulty') ?? '') as DifficultyLevel | '';
  const selectedSort = (searchParams.get('sort') === 'shortest' ? 'shortest' : 'newest') as PublicationSort;

  const updateFilter = (patch: {
    category?: string;
    format?: string;
    difficulty?: string;
    sort?: PublicationSort;
  }) => {
    const next = new URLSearchParams(searchParams);
    const apply = (key: string, val: string | undefined, defaultVal = '') => {
      if (val === undefined) return;
      if (!val || val === defaultVal) next.delete(key);
      else next.set(key, val);
    };
    apply('category', patch.category);
    apply('format', patch.format);
    apply('difficulty', patch.difficulty);
    apply('sort', patch.sort, 'newest');
    setSearchParams(next, { replace: true });
  };

  const hasActiveFilters = Boolean(
    selectedCategory || selectedFormat || selectedDifficulty || selectedSort !== 'newest'
  );

  const resetFilters = () => {
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  useEffect(() => {
    let active = true;
    categoryService.getAll().then((cats) => {
      if (active) setCategories(cats);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    publicationService
      .getPublished({
        categoryId: selectedCategory || undefined,
        format: selectedFormat || undefined,
        difficulty: selectedDifficulty || undefined,
        sort: selectedSort,
      })
      .then((pubs) => {
        if (active) setPublications(pubs);
      });
    return () => {
      active = false;
    };
  }, [selectedCategory, selectedFormat, selectedDifficulty, selectedSort]);

  const categoriesById = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.id, c])),
    [categories]
  );

  return (
    <div className="space-y-8">
      <header className="space-y-2.5">
        <h1 className="text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--text)] sm:text-[40px]">
          Материалы
        </h1>
        <p className="max-w-2xl text-[15px] text-[var(--text-secondary)]">
          Видеоуроки, практические гайды, посты и подборки промптов в едином каталоге.
        </p>
      </header>

      <div className="space-y-4">
        <FilterCapsuleBar
          label="Формат публикации"
          options={FORMAT_OPTIONS}
          value={selectedFormat}
          onChange={(val) => updateFilter({ format: val })}
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label="Категория"
              value={selectedCategory}
              onChange={(e) => updateFilter({ category: e.target.value })}
              className="h-10 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-4 text-[13px] text-[var(--text)]"
            >
              <option value="">Все категории</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>

            <select
              aria-label="Уровень сложности"
              value={selectedDifficulty}
              onChange={(e) => updateFilter({ difficulty: e.target.value })}
              className="h-10 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-4 text-[13px] text-[var(--text)]"
            >
              <option value="">Любой уровень</option>
              {Object.entries(DIFFICULTY_LABELS).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>

            <select
              aria-label="Сортировка"
              value={selectedSort}
              onChange={(e) => updateFilter({ sort: e.target.value as PublicationSort })}
              className="h-10 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-4 text-[13px] text-[var(--text)]"
            >
              <option value="newest">Сначала новые</option>
              <option value="shortest">Сначала короткие</option>
            </select>

            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={resetFilters}>
                Сбросить
              </Button>
            )}
          </div>

          <p className="text-[13px] tabular-nums text-[var(--text-muted)]">
            {publications.length}{' '}
            {pluralizeRu(publications.length, 'материал', 'материала', 'материалов')}
          </p>
        </div>
      </div>

      {publications.length > 0 ? (
        <PublicationGrid
          publications={publications}
          categoriesById={categoriesById}
          isSaved={isSaved}
          onToggleSave={toggleSaved}
        />
      ) : (
        <EmptyState
          title="По выбранным фильтрам материалов нет"
          description="Сбросьте часть фильтров, чтобы увидеть доступные публикации."
          action={
            <Button variant="primary" size="sm" onClick={resetFilters}>
              Сбросить фильтры
            </Button>
          }
        />
      )}
    </div>
  );
}
