import { PUBLICATION_FORMAT_LABELS, type PublicationFormat } from '../../types';

interface FormatLabelProps {
  format: PublicationFormat;
}

/**
 * Чистая текстовая метка формата без рамки и пилюли (Zero-Pill discipline).
 */
export function FormatLabel({ format }: FormatLabelProps) {
  return (
    <span className="text-[13px] font-medium text-[var(--text-secondary)]">
      {PUBLICATION_FORMAT_LABELS[format]}
    </span>
  );
}
