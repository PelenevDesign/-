import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CategoryCard, PublicationGrid } from '../components/publications';
import { FilterCapsuleBar, SectionHeader, type FilterCapsuleOption } from '../components/ui';
import { SITE_CONFIG } from '../config';
import { useDocumentMeta, useSavedItems } from '../hooks';
import { ROUTES } from '../router/routes';
import { categoryService, publicationService } from '../services';
import {
  PUBLICATION_FORMAT_LABELS,
  type Category,
  type Publication,
  type PublicationFormat,
} from '../types';

const FORMAT_FILTER_OPTIONS: FilterCapsuleOption<PublicationFormat | ''>[] = [
  { value: '', label: 'Все материалы' },
  { value: 'video', label: PUBLICATION_FORMAT_LABELS.video },
  { value: 'guide', label: PUBLICATION_FORMAT_LABELS.guide },
  { value: 'prompt_pack', label: PUBLICATION_FORMAT_LABELS.prompt_pack },
  { value: 'post', label: PUBLICATION_FORMAT_LABELS.post },
];

const HOME_MAX_ITEMS = 4;
const HOME_DESCRIPTION = 'Учись использовать нейросети в жизни и работе';

export function HomePage() {
  useDocumentMeta({
    title: `${SITE_CONFIG.siteName} — образовательная платформа об искусственном интеллекте`,
    description: HOME_DESCRIPTION,
    canonicalPath: ROUTES.home,
  });

  const { isSaved, toggleSaved } = useSavedItems();
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [categories, setCategories] = useState<Category[]>([]);
  const [allPublications, setAllPublications] = useState<Publication[]>([]);
  const [activeFormat, setActiveFormat] = useState<PublicationFormat | ''>('');

  useEffect(() => {
    let active = true;
    Promise.all([categoryService.getAll(), publicationService.getPublished()]).then(
      ([cats, pubs]) => {
        if (!active) return;
        setCategories(cats);
        setAllPublications(pubs);
        setStatus('ready');
      },
      () => {
        if (active) setStatus('error');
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

  const countByCategoryId = useMemo(() => {
    const map: Record<string, number> = {};
    for (const pub of allPublications) {
      map[pub.categoryId] = (map[pub.categoryId] ?? 0) + 1;
    }
    return map;
  }, [allPublications]);

  const filteredPublications = useMemo(() => {
    const list = activeFormat
      ? allPublications.filter((pub) => pub.format === activeFormat)
      : allPublications;
    return list.slice(0, HOME_MAX_ITEMS);
  }, [allPublications, activeFormat]);

  return (
    <div className="space-y-8 sm:space-y-10">
      <header className="space-y-2">
        <h1 className="max-w-3xl text-[28px] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--text)] sm:text-[36px]">
          {SITE_CONFIG.siteName}
        </h1>
        <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-[16px]">
          {HOME_DESCRIPTION}
        </p>
      </header>

      {status === 'loading' ? (
        <p role="status" className="text-[var(--text-secondary)]">Загружаем материалы…</p>
      ) : status === 'error' ? (
        <p role="alert">Не удалось загрузить материалы. Обновите страницу.</p>
      ) : (
        <>
          {categories.length > 0 && (
            <section className="space-y-4">
              <SectionHeader title="Направления обучения" />
              <div className="grid grid-cols-2 gap-3.5 md:grid-cols-[repeat(auto-fill,minmax(196px,1fr))] md:gap-4">
                {categories.map((cat) => (
                  <CategoryCard
                    key={cat.id}
                    category={cat}
                    publicationCount={countByCategoryId[cat.id] ?? 0}
                  />
                ))}
              </div>
            </section>
          )}

          <section className="space-y-6">
            <div className="space-y-4">
              <SectionHeader
                title="Свежие материалы"
                action={
                  <Link
                    to={ROUTES.learn}
                    className="text-[13.5px] font-medium text-[var(--text-secondary)] no-underline hover:text-[var(--text)] whitespace-nowrap"
                  >
                    Весь каталог
                  </Link>
                }
              />
              <FilterCapsuleBar
                label="Фильтр по формату материала"
                options={FORMAT_FILTER_OPTIONS}
                value={activeFormat}
                onChange={setActiveFormat}
              />
            </div>

            {filteredPublications.length > 0 ? (
              <PublicationGrid
                publications={filteredPublications}
                categoriesById={categoriesById}
                isSaved={isSaved}
                onToggleSave={toggleSaved}
              />
            ) : (
              <p role="status" className="text-[var(--text-secondary)]">
                {activeFormat ? 'Материалов этого формата пока нет.' : 'Публикаций пока нет.'}
              </p>
            )}
          </section>
        </>
      )}
    </div>
  );
}
