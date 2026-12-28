import { ArrowLeft } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { PublicationGrid } from '../components/publications';
import { EmptyState, IconCircleButton } from '../components/ui';
import { SITE_CONFIG } from '../config';
import { useDocumentMeta, useSavedItems } from '../hooks';
import { ROUTES } from '../router/routes';
import { categoryService, publicationService } from '../services';
import type { Category, Publication } from '../types';

export function CategoryPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { isSaved, toggleSaved } = useSavedItems();
  const [category, setCategory] = useState<Category | null | undefined>(undefined);
  const [publications, setPublications] = useState<Publication[]>([]);

  useEffect(() => {
    let active = true;
    categoryService.getBySlug(slug).then(async (cat) => {
      if (!active) return;
      setCategory(cat);
      if (cat) {
        const pubs = await publicationService.getPublished({ categoryId: cat.id });
        if (active) setPublications(pubs);
      } else {
        setPublications([]);
      }
    });
    return () => {
      active = false;
    };
  }, [slug]);

  useDocumentMeta({
    title: category
      ? `${category.seoTitle ?? category.name} — ${SITE_CONFIG.siteName}`
      : `Категория — ${SITE_CONFIG.siteName}`,
    description: category?.seoDescription ?? category?.description ?? SITE_CONFIG.description,
    canonicalPath: ROUTES.category(slug),
    noIndex: category === null,
  });

  if (category === undefined) {
    return <p className="text-sm text-[var(--text-muted)]">Загрузка категории…</p>;
  }

  if (category === null) {
    return (
      <EmptyState
        title="Категория не найдена"
        description="Проверьте адрес или выберите раздел в каталоге материалов."
        action={
          <Link to={ROUTES.learn} className="text-sm font-medium text-[var(--text)] underline">
            Перейти в каталог
          </Link>
        }
      />
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <IconCircleButton label="Назад к материалам" onClick={() => navigate(ROUTES.learn)}>
          <ArrowLeft className="h-4 w-4" />
        </IconCircleButton>
        <span className="text-[13px] text-[var(--text-muted)]">Материалы</span>
      </div>

      <header className="space-y-2.5">
        <h1 className="text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--text)] sm:text-[40px]">
          {category.name}
        </h1>
        <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
          {category.description}
        </p>
      </header>

      {publications.length > 0 ? (
        <PublicationGrid
          publications={publications}
          categoriesById={{ [category.id]: category }}
          isSaved={isSaved}
          onToggleSave={toggleSaved}
        />
      ) : (
        <EmptyState
          title="В этой категории пока нет опубликованных материалов"
          description="Структура категории готова к наполнению через будущую административную панель."
        />
      )}
    </div>
  );
}
