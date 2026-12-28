import type { Category, Publication } from '../../types';
import { PublicationCard } from './PublicationCard';

interface PublicationGridProps {
  publications: Publication[];
  categoriesById: Record<string, Category>;
  isSaved: (id: string) => boolean;
  onToggleSave: (id: string) => void;
}

/**
 * Две колонки больших карточек обучающих материалов на десктопе (Референс №2).
 */
export function PublicationGrid({
  publications,
  categoriesById,
  isSaved,
  onToggleSave,
}: PublicationGridProps) {
  return (
    <div className="grid grid-cols-1 gap-x-7 gap-y-10 md:grid-cols-2">
      {publications.map((pub, idx) => (
        <PublicationCard
          key={pub.id}
          publication={pub}
          category={categoriesById[pub.categoryId]}
          saved={isSaved(pub.id)}
          onToggleSave={onToggleSave}
          seedOffset={13 + idx * 7}
        />
      ))}
    </div>
  );
}
