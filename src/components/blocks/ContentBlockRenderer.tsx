import type { ContentBlock } from '../../types';
import { BlockCallout } from './BlockCallout';
import { BlockChecklist } from './BlockChecklist';
import { BlockDivider } from './BlockDivider';
import { BlockDownload } from './BlockDownload';
import { BlockExternalLink } from './BlockExternalLink';
import { BlockGallery } from './BlockGallery';
import { BlockHeading } from './BlockHeading';
import { BlockImage } from './BlockImage';
import { BlockPrompt } from './BlockPrompt';
import { BlockQuote } from './BlockQuote';
import { BlockRichText } from './BlockRichText';
import { BlockTable } from './BlockTable';
import { BlockVideo } from './BlockVideo';

interface ContentBlockRendererProps {
  blocks: ContentBlock[];
  publicationId: string;
  paletteKey?: string;
}

/**
 * Универсальный рендерер блочной системы контента.
 * Блоки всегда сортируются по полю `order`.
 */
export function ContentBlockRenderer({
  blocks,
  publicationId,
  paletteKey,
}: ContentBlockRendererProps) {
  const ordered = [...blocks].sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-6">
      {ordered.map((block) => {
        switch (block.type) {
          case 'heading':
            return <BlockHeading key={block.id} block={block} />;
          case 'rich_text':
            return <BlockRichText key={block.id} block={block} />;
          case 'image':
            return <BlockImage key={block.id} block={block} />;
          case 'gallery':
            return <BlockGallery key={block.id} block={block} />;
          case 'video':
            return <BlockVideo key={block.id} block={block} paletteKey={paletteKey} />;
          case 'prompt':
            return <BlockPrompt key={block.id} block={block} />;
          case 'table':
            return <BlockTable key={block.id} block={block} />;
          case 'quote':
            return <BlockQuote key={block.id} block={block} />;
          case 'callout':
            return <BlockCallout key={block.id} block={block} />;
          case 'checklist':
            return <BlockChecklist key={block.id} block={block} publicationId={publicationId} />;
          case 'external_link':
            return <BlockExternalLink key={block.id} block={block} />;
          case 'download':
            return <BlockDownload key={block.id} block={block} />;
          case 'divider':
            return <BlockDivider key={block.id} block={block} />;
        }
      })}
    </div>
  );
}
