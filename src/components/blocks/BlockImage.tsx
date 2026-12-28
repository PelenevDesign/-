import type { ImageBlock } from '../../types';
import { getSafeExternalHref } from '../../utils';

export function BlockImage({ block }: { block: ImageBlock }) {
  const safeSrc = getSafeExternalHref(block.image.url);
  if (!safeSrc) return null;

  return (
    <figure className="space-y-2">
      <div className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-muted)]">
        <img
          src={safeSrc}
          alt={block.image.alt}
          loading="lazy"
          decoding="async"
          className="h-auto w-full object-cover"
        />
      </div>
      {block.image.caption && (
        <figcaption className="text-xs text-[var(--text-muted)]">{block.image.caption}</figcaption>
      )}
    </figure>
  );
}
