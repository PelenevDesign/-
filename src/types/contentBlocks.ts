/**
 * Безопасные структурированные типы для форматированного текста.
 * Произвольный HTML и JavaScript из пользовательского контента запрещены.
 */
export interface TextSpan {
  text: string;
  bold?: boolean;
  italic?: boolean;
  code?: boolean;
  href?: string;
}

export type RichTextNode =
  | {
      type: 'paragraph';
      children: TextSpan[];
    }
  | {
      type: 'list';
      ordered: boolean;
      items: TextSpan[][];
    };

/** Поддерживаемые внешние видеопровайдеры (расширяется в src/config/videoProviders.ts) */
export type VideoProviderId = 'youtube' | 'vimeo' | 'rutube' | 'vk';

/** Общие поля для любого контентного блока */
export interface BaseContentBlock {
  id: string;
  /** Позиция блока внутри публикации для поддержки перестановки (drag-and-drop / вверх-вниз) */
  order: number;
}

export interface HeadingBlock extends BaseContentBlock {
  type: 'heading';
  level: 2 | 3 | 4;
  text: string;
  anchor?: string;
}

export interface RichTextBlock extends BaseContentBlock {
  type: 'rich_text';
  nodes: RichTextNode[];
}

export interface ImageItem {
  url: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}

export interface ImageBlock extends BaseContentBlock {
  type: 'image';
  image: ImageItem;
}

export interface GalleryBlock extends BaseContentBlock {
  type: 'gallery';
  title?: string;
  columns: 2 | 3;
  images: ImageItem[];
}

export interface VideoBlock extends BaseContentBlock {
  type: 'video';
  provider: VideoProviderId;
  /** Идентификатор ролика или полный URL (проверяется через allowlist провайдера) */
  videoId: string;
  sourceUrl: string;
  title: string;
  caption?: string;
  duration?: string;
  posterUrl?: string;
}

export interface PromptBlock extends BaseContentBlock {
  type: 'prompt';
  title?: string;
  description?: string;
  prompt: string;
  toolHint?: string;
  variables?: string[];
}

export interface TableBlock extends BaseContentBlock {
  type: 'table';
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface QuoteBlock extends BaseContentBlock {
  type: 'quote';
  text: string;
  author?: string;
  source?: string;
}

export type CalloutVariant = 'info' | 'tip' | 'warning' | 'important';

export interface CalloutBlock extends BaseContentBlock {
  type: 'callout';
  variant: CalloutVariant;
  title?: string;
  text: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  hint?: string;
}

export interface ChecklistBlock extends BaseContentBlock {
  type: 'checklist';
  title?: string;
  items: ChecklistItem[];
}

export interface ExternalLinkBlock extends BaseContentBlock {
  type: 'external_link';
  title: string;
  url: string;
  description?: string;
  label?: string;
}

export interface DownloadBlock extends BaseContentBlock {
  type: 'download';
  title: string;
  fileUrl: string;
  fileName: string;
  fileSize?: string;
  fileType?: string;
  description?: string;
}

export interface DividerBlock extends BaseContentBlock {
  type: 'divider';
  label?: string;
}

/**
 * Дискриминируемое объединение всех 13 типов контентных блоков.
 */
export type ContentBlock =
  | HeadingBlock
  | RichTextBlock
  | ImageBlock
  | GalleryBlock
  | VideoBlock
  | PromptBlock
  | TableBlock
  | QuoteBlock
  | CalloutBlock
  | ChecklistBlock
  | ExternalLinkBlock
  | DownloadBlock
  | DividerBlock;

export type ContentBlockType = ContentBlock['type'];

/** Справочник человекочитаемых названий блоков (для редактора и документации) */
export const CONTENT_BLOCK_LABELS: Record<ContentBlockType, string> = {
  heading: 'Заголовок',
  rich_text: 'Форматированный текст',
  image: 'Изображение',
  gallery: 'Галерея изображений',
  video: 'Встроенное видео',
  prompt: 'Промпт с копированием',
  table: 'Таблица',
  quote: 'Цитата',
  callout: 'Информационный блок',
  checklist: 'Чек-лист',
  external_link: 'Внешняя ссылка',
  download: 'Скачиваемый файл',
  divider: 'Разделитель',
};
