import type { QuoteBlock } from '../../types';

/**
 * Цитата без толстой цветной левой полосы — разделение через спокойный фон и воздух.
 */
export function BlockQuote({ block }: { block: QuoteBlock }) {
  return (
    <figure className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-surface)] px-5 py-4">
      <blockquote className="text-[15px] italic leading-relaxed text-[var(--text)]">
        «{block.text}»
      </blockquote>
      {(block.author || block.source) && (
        <figcaption className="mt-2.5 text-[13px] text-[var(--text-muted)]">
          {block.author}
          {block.author && block.source ? ' · ' : ''}
          {block.source}
        </figcaption>
      )}
    </figure>
  );
}
