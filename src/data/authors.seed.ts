import type { Author } from '../types';

export const SEED_AUTHORS: Record<string, Author> = {
  editorial: {
    id: 'author-editorial',
    name: 'Редакция «Про ИИ просто»',
    role: 'Методический отдел',
  },
  practice: {
    id: 'author-practice',
    name: 'Анна Соколова',
    role: 'Редактор практических гайдов',
  },
};
