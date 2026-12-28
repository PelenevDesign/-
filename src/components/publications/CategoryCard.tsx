import { Link } from 'react-router-dom';
import { ROUTES } from '../../router/routes';
import type { Category } from '../../types';
import { pluralizeRu } from '../../utils';
import { OrganicFluidArtwork } from '../ui';

interface CategoryCardProps {
  category: Category;
  publicationCount: number;
}

/**
 * Квадратная карточка категории (Референс №1):
 * - мягкое скругление (22px),
 * - многослойный органический жидкий градиент,
 * - минимум декора и отсутствие крупных иконок внутри обложки,
 * - название расположено в нижней части поверх измеренного scrim.
 */
export function CategoryCard({ category, publicationCount }: CategoryCardProps) {
  return (
    <Link
      to={ROUTES.category(category.slug)}
      className="group relative block rounded-[var(--radius-category)] no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
    >
      <OrganicFluidArtwork
        paletteKey={category.id}
        aspect="square"
        scrim="bottom"
        className="rounded-[var(--radius-category)]"
      >
        <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-4 sm:p-5">
          <h3 className="text-[15px] font-semibold leading-snug tracking-tight text-white sm:text-[16px]">
            {category.name}
          </h3>
          <p className="mt-1 text-[12px] tabular-nums text-white/75">
            {publicationCount}{' '}
            {pluralizeRu(publicationCount, 'материал', 'материала', 'материалов')}
          </p>
        </div>
      </OrganicFluidArtwork>
    </Link>
  );
}
