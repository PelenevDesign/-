import { STORAGE_KEYS } from '../config';
import { readStorage, writeStorage } from '../utils';
import type { SavedRepository } from './contracts';

/**
 * Локальное хранилище избранных материалов (без обязательной регистрации).
 * При подключении личного кабинета заменяется синхронизацией с сервером.
 */
export const savedService: SavedRepository = {
  getIds() {
    const ids = readStorage<unknown>(STORAGE_KEYS.savedPublications, []);
    if (!Array.isArray(ids)) return [];
    return ids.filter((item): item is string => typeof item === 'string');
  },

  isSaved(publicationId: string) {
    return this.getIds().includes(publicationId);
  },

  toggle(publicationId: string) {
    const current = this.getIds();
    const next = current.includes(publicationId)
      ? current.filter((id) => id !== publicationId)
      : [publicationId, ...current];
    writeStorage(STORAGE_KEYS.savedPublications, next);
    return next;
  },

  clear() {
    writeStorage(STORAGE_KEYS.savedPublications, []);
  },
};
