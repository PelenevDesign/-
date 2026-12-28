import { DIFFICULTY_LABELS, type Publication } from '../../types';
import { formatDuration, formatRuDate } from '../../utils';

interface PublicationMetaProps {
  publication: Publication;
  showDate?: boolean;
}

export function PublicationMeta({ publication, showDate = true }: PublicationMetaProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-[var(--text-muted)]">
      <span className="tabular-nums">{formatDuration(publication.duration)}</span>
      <span aria-hidden="true">·</span>
      <span>{DIFFICULTY_LABELS[publication.difficulty]}</span>
      {showDate && publication.publishedAt && (
        <>
          <span aria-hidden="true">·</span>
          <time dateTime={publication.publishedAt}>{formatRuDate(publication.publishedAt)}</time>
        </>
      )}
    </div>
  );
}
