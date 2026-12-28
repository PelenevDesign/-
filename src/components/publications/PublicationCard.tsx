import { Bookmark } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../router/routes';
import { PUBLICATION_FORMAT_LABELS, type Category, type Publication } from '../../types';
import { isSafeHttpUrl } from '../../utils';
import { IconCircleButton, OrganicFluidArtwork } from '../ui';

interface PublicationCardProps {
  publication: Publication;
  category?: Category;
  saved: boolean;
  onToggleSave: (id: string) => void;
  /** Смещение композиции органического градиента */
  seedOffset?: number;
}

/**
 * Карточка обучающего материала (Референс №2 — Framer Academy):
 * - обложка 16:9 с небольшим скруглением (10px),
 * - название и описание непосредственно под изображением,
 * - без рамок, дополнительных фонов и теней вокруг карточки,
 * - метаданные отображаются чистым текстом без капсул/пилюль.
 */
export function PublicationCard({
  publication,
  category,
  saved,
  onToggleSave,
  seedOffset = 11,
}: PublicationCardProps) {
  const cover = publication.cover;
  return (
    <article className="group flex min-w-0 flex-col [overflow-wrap:anywhere]">
      <div className="relative">
        <Link
          to={ROUTES.lesson(publication.slug)}
          className="relative block overflow-hidden rounded-[var(--radius-cover)] no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          aria-label={publication.title}
        >
          <OrganicFluidArtwork
            paletteKey={publication.categoryId}
            seedOffset={seedOffset}
            aspect="video"
            className="rounded-[var(--radius-cover)]"
          />
          {cover && cover.url !== '/placeholder-media.svg' && isSafeHttpUrl(cover.url) && (
            <img
              key={cover.url}
              src={cover.url}
              alt={cover.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
              onError={(event) => { event.currentTarget.hidden = true; }}
            />
          )}
        </Link>

        <IconCircleButton
          aria-pressed={saved}
          tone="overlay"
          active={saved}
          label={`В избранном — ${publication.title}`}
          onClick={() => onToggleSave(publication.id)}
          className="absolute right-2 top-2 min-h-11! min-w-11! focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          <Bookmark className="h-5 w-5" fill={saved ? 'currentColor' : 'none'} />
        </IconCircleButton>
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-medium leading-5 text-[var(--text-muted)]">
          <span>{PUBLICATION_FORMAT_LABELS[publication.format]}</span>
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
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{publication.duration.minutes} мин</span>
        </div>

        <h3 className="text-[19px] sm:text-[21px] font-semibold leading-[1.28] text-pretty tracking-tight text-[var(--text)]">
          <Link
            to={ROUTES.lesson(publication.slug)}
            className="text-inherit no-underline transition-opacity duration-150 hover:opacity-80"
          >
            {publication.title}
          </Link>
        </h3>

        <p className="line-clamp-2 text-[15px] leading-[1.55] text-[var(--text-secondary)]">
          {publication.excerpt}
        </p>
      </div>
    </article>
  );
}
