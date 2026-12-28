import type { ContentBlock } from './contentBlocks';

/** Форматы материалов в единой модели публикаций */
export type PublicationFormat = 'video' | 'guide' | 'post' | 'prompt_pack';

/** Статусы жизненного цикла публикации */
export type PublicationStatus = 'draft' | 'published' | 'archived';

/** Уровень сложности материала */
export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

export interface Author {
  id: string;
  name: string;
  role: string;
  avatarUrl?: string;
}

export interface PublicationCover {
  url: string;
  alt: string;
}

export interface DurationMeta {
  /** Длительность в минутах для фильтрации и сортировки */
  minutes: number;
  /** Тип активности (чтение или просмотр) */
  kind: 'read' | 'watch';
}

export interface SeoMeta {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogImage?: string;
  noIndex?: boolean;
}

/**
 * Единая модель публикации платформы «Про ИИ просто».
 * Поддерживает все 4 формата (видеоурок, гайд, пост, подборка промптов),
 * статусы черновика/публикации/архива и расширяемую блочную систему контента.
 */
export interface Publication {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  cover?: PublicationCover;
  categoryId: string;
  format: PublicationFormat;
  author: Author;
  publishedAt: string | null;
  updatedAt: string;
  difficulty: DifficultyLevel;
  duration: DurationMeta;
  tags: string[];
  status: PublicationStatus;
  seo: SeoMeta;
  relatedIds: string[];
  blocks: ContentBlock[];
}

export type PublicationSort = 'newest' | 'shortest';

export interface PublicationFilter {
  categoryId?: string;
  categorySlug?: string;
  format?: PublicationFormat;
  difficulty?: DifficultyLevel;
  tag?: string;
  query?: string;
  status?: PublicationStatus;
  sort?: PublicationSort;
}

export const PUBLICATION_FORMAT_LABELS: Record<PublicationFormat, string> = {
  video: 'Видеоурок',
  guide: 'Гайд',
  post: 'Пост',
  prompt_pack: 'Подборка промптов',
};

export const PUBLICATION_STATUS_LABELS: Record<PublicationStatus, string> = {
  draft: 'Черновик',
  published: 'Опубликовано',
  archived: 'Архив',
};

export const DIFFICULTY_LABELS: Record<DifficultyLevel, string> = {
  beginner: 'Начальный',
  intermediate: 'Средний',
  advanced: 'Продвинутый',
};
