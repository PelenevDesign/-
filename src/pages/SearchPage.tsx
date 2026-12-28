import { Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PublicationGrid } from '../components/publications';
import { EmptyState, FilterCapsuleBar, type FilterCapsuleOption } from '../components/ui';
import { SITE_CONFIG } from '../config';
import { useDocumentMeta, useSavedItems } from '../hooks';
import { ROUTES } from '../router/routes';
import { categoryService, publicationService } from '../services';
import type { Category, Publication } from '../types';

export function SearchPage() {
  useDocumentMeta({
    title: `Поиск — ${SITE_CONFIG.siteName}`,
    description: 'Поиск по названиям, описаниям и тегам обучающих материалов платформы «Про ИИ просто».',
    canonicalPath: ROUTES.search,
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const initialTag = searchParams.get('tag') ?? '';

  const [query, setQuery] = useState(initialQuery);
  const [activeTag, setActiveTag] = useState(initialTag);
  const [tags, setTags] = useState<string[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [results, setResults] = useState<Publication[]>([]);
  const { isSaved, toggleSaved } = useSavedItems();

  useEffect(() => {
    setQuery(searchParams.get('q') ?? '');
    setActiveTag(searchParams.get('tag') ?? '');
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    Promise.all([categoryService.getAll(), publicationService.getAllTags()]).then(
      ([cats, allTags]) => {
        if (!active) return;
        setCategories(cats);
        setTags(allTags);
      }
    );
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    publicationService
      .getPublished({
        query: query || undefined,
        tag: activeTag || undefined,
      })
      .then((data) => {
        if (active) setResults(data);
      });
    return () => {
      active = false;
    };
  }, [query, activeTag]);

  const categoriesById = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.id, c])),
    [categories]
  );

  const tagOptions: FilterCapsuleOption<string>[] = useMemo(
    () => [
      { value: '', label: 'Все темы' },
      ...tags.map((tag) => ({ value: tag, label: tag })),
    ],
    [tags]
  );

  const updateParams = (nextQ: string, nextTag: string) => {
    const next = new URLSearchParams();
    if (nextQ.trim()) next.set('q', nextQ.trim());
    if (nextTag) next.set('tag', nextTag);
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2.5">
        <h1 className="text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--text)] sm:text-[40px]">
          Поиск
        </h1>
        <p className="max-w-2xl text-[15px] text-[var(--text-secondary)]">
          Найдите нужный гайд, видеоурок или подборку промптов по теме или ключевому слову.
        </p>
      </header>

      <div className="space-y-4">
        <label className="relative block max-w-xl">
          <span className="sr-only">Поисковый запрос</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              const val = e.target.value;
              setQuery(val);
              updateParams(val, activeTag);
            }}
            placeholder="Например: промпты, контент-план, автоматизация…"
            className="h-11 w-full rounded-full border border-[var(--border)] bg-[var(--bg-surface)] pl-10 pr-4 text-[14px] text-[var(--text)] placeholder:text-[var(--text-muted)]"
          />
        </label>

        {tags.length > 0 && (
          <FilterCapsuleBar
            label="Фильтр по тегам"
            options={tagOptions}
            value={activeTag}
            onChange={(nextTag) => {
              setActiveTag(nextTag);
              updateParams(query, nextTag);
            }}
          />
        )}
      </div>

      {results.length > 0 ? (
        <PublicationGrid
          publications={results}
          categoriesById={categoriesById}
          isSaved={isSaved}
          onToggleSave={toggleSaved}
        />
      ) : (
        <EmptyState
          title="Ничего не найдено"
          description="Попробуйте другой запрос или выберите другую тему."
        />
      )}
    </div>
  );
}
