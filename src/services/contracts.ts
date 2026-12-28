import type { Category, CategoryInput, Publication, PublicationFilter } from '../types';

/**
 * Контракты слоя данных.
 * UI-компоненты зависят только от этих интерфейсов, а не от конкретного источника.
 * На следующем этапе локальная реализация заменяется адаптером Supabase / PostgreSQL.
 */

export interface CategoryRepository {
  getAll(options?: { includeInactive?: boolean }): Promise<Category[]>;
  getBySlug(slug: string): Promise<Category | null>;
  getById(id: string): Promise<Category | null>;
  /** Зарезервировано для защищённой серверной админ-панели */
  create?(input: CategoryInput): Promise<Category>;
  update?(id: string, input: Partial<CategoryInput>): Promise<Category>;
  remove?(id: string): Promise<void>;
  reorder?(orderedIds: string[]): Promise<void>;
}

export interface PublicationRepository {
  getAll(filter?: PublicationFilter): Promise<Publication[]>;
  getPublished(filter?: Omit<PublicationFilter, 'status'>): Promise<Publication[]>;
  getBySlug(slug: string, options?: { includeUnpublished?: boolean }): Promise<Publication | null>;
  getRelated(publication: Publication, limit?: number): Promise<Publication[]>;
  getAllTags(): Promise<string[]>;
}

export interface SavedRepository {
  getIds(): string[];
  isSaved(publicationId: string): boolean;
  toggle(publicationId: string): string[];
  clear(): void;
}
