/**
 * Модель динамической категории материалов.
 * В дальнейшем управляется администратором через БД (добавление, редактирование,
 * удаление, сортировка по полю `order`) без изменения исходного кода.
 */
export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  /** Имя иконки из lucide-react (не привязано к React-компоненту, безопасно для хранения в БД) */
  icon: string;
  /** Порядок отображения в навигации и каталоге */
  order: number;
  /** Флаг видимости категории в публичной части */
  isActive: boolean;
  /** Опциональные SEO-поля категории */
  seoTitle?: string;
  seoDescription?: string;
  createdAt: string;
  updatedAt: string;
}

/** Данные для создания/обновления категории в будущей админ-панели */
export type CategoryInput = Omit<Category, 'id' | 'createdAt' | 'updatedAt'>;
