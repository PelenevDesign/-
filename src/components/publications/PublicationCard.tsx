import { Bookmark } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../router/routes';
import { PUBLICATION_FORMAT_LABELS, type Category, type Publication } from '../../types';
import { cn } from '../../utils';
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
  return (
    <article className="group flex flex-col">
      <div className="relative">
        <Link
          to={ROUTES.lesson(publication.slug)}
          className="block rounded-[var(--radius-cover)] no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          aria-label={publication.title}
        >
          <OrganicFluidArtwork
            paletteKey={publication.categoryId}
            seedOffset={seedOffset}
            aspect="video"
            className="rounded-[var(--radius-cover)]"
          />
        </Link>

        <IconCircleButton
          size="sm"
          tone="overlay"
          active={saved}
          label={saved ? 'Убрать из избранного' : 'Сохранить в избранное'}
          onClick={() => onToggleSave(publication.id)}
          className={cn(
            'absolute right-3 top-3 transition-opacity duration-150',
            saved ? 'opacity-100' : 'opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100'
          )}
        >
          <Bookmark className="h-3.5 w-3.5" fill={saved ? 'currentColor' : 'none'} />
        </IconCircleButton>
      </div>

      <div className="mt-3.5 space-y-1.5">
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[12.5px] text-[var(--text-muted)]">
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

        <h3 className="text-[17px] font-semibold leading-snug tracking-tight text-[var(--text)]">
          <Link
            to={ROUTES.lesson(publication.slug)}
            className="text-inherit no-underline transition-opacity duration-150 hover:opacity-80"
          >
            {publication.title}
          </Link>
        </h3>

        <p className="line-clamp-2 text-[14px] leading-relaxed text-[var(--text-secondary)]">
          {publication.excerpt}
        </p>
      </div>
    </article>
  );
}
