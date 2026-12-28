import { SEED_CATEGORIES } from '../data';
import type { Category } from '../types';
import type { CategoryRepository } from './contracts';

function sortByOrder(items: Category[]): Category[] {
  return [...items].sort((a, b) => a.order - b.order);
}

/**
 * Временная локальная реализация репозитория категорий.
 * Методы записи (create/update/remove/reorder) намеренно не реализуются на клиенте
 * без серверной проверки прав и подключённой базы данных.
 */
export const categoryService: CategoryRepository = {
  async getAll(options = {}) {
    const list = options.includeInactive
      ? SEED_CATEGORIES
      : SEED_CATEGORIES.filter((cat) => cat.isActive);
    return sortByOrder(list);
  },

  async getBySlug(slug: string) {
    const normalized = slug.trim().toLowerCase();
    return SEED_CATEGORIES.find((cat) => cat.slug === normalized && cat.isActive) ?? null;
  },

  async getById(id: string) {
    return SEED_CATEGORIES.find((cat) => cat.id === id) ?? null;
  },
};
