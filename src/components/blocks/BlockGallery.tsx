import type { GalleryBlock } from '../../types';
import { cn, getSafeExternalHref } from '../../utils';

export function BlockGallery({ block }: { block: GalleryBlock }) {
  const safeImages = block.images.filter((img) => getSafeExternalHref(img.url));
  if (safeImages.length === 0) return null;

  return (
    <div className="space-y-2.5">
      {block.title && (
        <p className="text-sm font-medium text-[var(--text)]">{block.title}</p>
      )}
      <div
        className={cn(
          'grid gap-3',
          block.columns === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'
        )}
      >
        {safeImages.map((img, idx) => (
          <figure key={`${img.url}-${idx}`} className="space-y-1.5">
            <div className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-muted)]">
              <img
                src={getSafeExternalHref(img.url)!}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className="h-auto w-full object-cover"
              />
            </div>
            {img.caption && (
              <figcaption className="text-xs text-[var(--text-muted)]">{img.caption}</figcaption>
            )}
          </figure>
        ))}
      </div>
    </div>
  );
}
