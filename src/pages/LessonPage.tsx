import { ArrowLeft, Bookmark, Check, Link2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { BlockVideo, ContentBlockRenderer } from '../components/blocks';
import { FormatLabel, PublicationGrid, PublicationMeta } from '../components/publications';
import { EmptyState, IconCircleButton, OrganicFluidArtwork, SectionHeader } from '../components/ui';
import { SITE_CONFIG } from '../config';
import { useDocumentMeta, useSavedItems } from '../hooks';
import { ROUTES } from '../router/routes';
import { categoryService, publicationService } from '../services';
import type { Category, HeadingBlock, Publication, VideoBlock } from '../types';
import { formatRuDate } from '../utils';

export function LessonPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { isSaved, toggleSaved } = useSavedItems();
  const [publication, setPublication] = useState<Publication | null | undefined>(undefined);
  const [categories, setCategories] = useState<Category[]>([]);
  const [related, setRelated] = useState<Publication[]>([]);
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all([publicationService.getBySlug(slug), categoryService.getAll()]).then(
      async ([pub, cats]) => {
        if (!active) return;
        setPublication(pub);
        setCategories(cats);
        if (pub) {
          const rel = await publicationService.getRelated(pub, 2);
          if (active) setRelated(rel);
        } else {
          setRelated([]);
        }
      }
    );
    return () => {
      active = false;
    };
  }, [slug]);

  const categoriesById = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.id, c])),
    [categories]
  );

  const jsonLd = useMemo(() => {
    if (!publication) return undefined;
    return {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: publication.title,
      description: publication.seo.description,
      datePublished: publication.publishedAt,
      dateModified: publication.updatedAt,
      inLanguage: 'ru',
      author: {
        '@type': 'Person',
        name: publication.author.name,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.siteName,
      },
    };
  }, [publication]);

  useDocumentMeta({
    title: publication?.seo.title ?? `Материал — ${SITE_CONFIG.siteName}`,
    description: publication?.seo.description ?? SITE_CONFIG.description,
    canonicalPath: ROUTES.lesson(slug),
    ogType: 'article',
    noIndex: publication === null || Boolean(publication?.seo.noIndex),
    jsonLd,
  });

  const handleCopyLink = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = url;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 1800);
    }
  };

  const scrollToAnchor = (anchorId: string) => {
    const target = document.getElementById(anchorId);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (publication === undefined) {
    return <p className="text-sm text-[var(--text-muted)]">Загрузка материала…</p>;
  }

  if (publication === null) {
    return (
      <EmptyState
        title="Материал не найден или не опубликован"
        description="Черновики и архивные записи скрыты из публичной части платформы."
        action={
          <Link to={ROUTES.learn} className="text-sm font-medium text-[var(--text)] underline">
            Вернуться в каталог
          </Link>
        }
      />
    );
  }

  const category = categoriesById[publication.categoryId];
  const saved = isSaved(publication.id);
  const orderedBlocks = [...publication.blocks].sort((a, b) => a.order - b.order);

  const leadVideo = orderedBlocks.find((b): b is VideoBlock => b.type === 'video');
  const bodyBlocks = leadVideo
    ? orderedBlocks.filter((b) => b.id !== leadVideo.id)
    : orderedBlocks;

  const outlineItems = orderedBlocks
    .filter((b): b is HeadingBlock => b.type === 'heading' && b.level === 2 && Boolean(b.anchor))
    .map((b) => ({
      id: b.anchor!,
      text: b.text,
    }));

  return (
    <div className="space-y-12">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <IconCircleButton
            label="Назад"
            onClick={() => navigate(category ? ROUTES.category(category.slug) : ROUTES.learn)}
          >
            <ArrowLeft className="h-4 w-4" />
          </IconCircleButton>
          <span className="truncate text-[13px] text-[var(--text-muted)]">
            {category ? category.name : 'Материалы'}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <IconCircleButton
            active={linkCopied}
            label={linkCopied ? 'Ссылка скопирована' : 'Скопировать ссылку на материал'}
            onClick={handleCopyLink}
          >
            {linkCopied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
          </IconCircleButton>
          <IconCircleButton
            active={saved}
            label={saved ? 'Убрать из избранного' : 'Сохранить в избранное'}
            onClick={() => toggleSaved(publication.id)}
          >
            <Bookmark className="h-4 w-4" fill={saved ? 'currentColor' : 'none'} />
          </IconCircleButton>
        </div>
      </div>

      <article className="mx-auto max-w-3xl space-y-8">
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-[var(--text-muted)]">
            <FormatLabel format={publication.format} />
            {category && (
              <>
                <span aria-hidden="true">·</span>
                <Link
                  to={ROUTES.category(category.slug)}
                  className="text-inherit no-underline hover:text-[var(--text)]"
                >
                  {category.name}
                </Link>
              </>
            )}
          </div>

          <h1 className="text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] text-[var(--text)] sm:text-[36px]">
            {publication.title}
          </h1>

          <p className="text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-[16px]">
            {publication.excerpt}
          </p>

          <PublicationMeta publication={publication} />
        </header>

        {leadVideo ? (
          <BlockVideo block={leadVideo} paletteKey={publication.categoryId} />
        ) : (
          <OrganicFluidArtwork
            paletteKey={publication.categoryId}
            seedOffset={17}
            aspect="video"
            className="rounded-[var(--radius-lg)]"
          />
        )}

        {outlineItems.length > 0 && (
          <nav
            aria-label="Содержание материала"
            className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-surface)] px-5 py-4"
          >
            <p className="mb-2.5 text-[12px] font-medium text-[var(--text-muted)]">Содержание</p>
            <ol className="space-y-1 text-[14px]">
              {outlineItems.map((item, idx) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToAnchor(item.id)}
                    className="flex w-full cursor-pointer items-baseline gap-2.5 rounded-[var(--radius-sm)] px-1.5 py-1 text-left transition-colors hover:bg-[var(--bg-hover)]"
                  >
                    <span className="text-[12px] tabular-nums text-[var(--text-muted)]">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span className="text-[var(--text)]">{item.text}</span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <ContentBlockRenderer
          blocks={bodyBlocks}
          publicationId={publication.id}
          paletteKey={publication.categoryId}
        />

        <footer className="space-y-3 border-t border-[var(--border)] pt-6 text-[13px] text-[var(--text-muted)]">
          <p>
            {publication.author.name} · {publication.author.role} · Обновлено{' '}
            {formatRuDate(publication.updatedAt)}
          </p>
          {publication.tags.length > 0 && (
            <div className="flex flex-wrap gap-x-3 gap-y-1">
              {publication.tags.map((tag) => (
                <Link
                  key={tag}
                  to={`${ROUTES.search}?tag=${encodeURIComponent(tag)}`}
                  className="text-inherit no-underline hover:text-[var(--text)]"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          )}
        </footer>
      </article>

      {related.length > 0 && (
        <section className="space-y-6 border-t border-[var(--border)] pt-10">
          <SectionHeader title="Связанные материалы" />
          <PublicationGrid
            publications={related}
            categoriesById={categoriesById}
            isSaved={isSaved}
            onToggleSave={toggleSaved}
          />
        </section>
      )}
    </div>
  );
}
