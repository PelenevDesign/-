# «Про ИИ просто» — архитектурный каркас платформы

Образовательное веб-приложение об искусственном интеллекте, дизайне, маркетинге, автоматизации и цифровых инструментах.  
Текущий этап: **архитектурный фундамент** (модульная структура, модели данных, маршрутизация, безопасные контентные блоки, локальные тестовые данные и минимальный нейтральный интерфейс без финального дизайна, БД и имитации авторизации).

---

## 1. Проверка совместимости стека и выбранная альтернатива

Предпочтительный стек из ТЗ включает **Next.js (SSR/SSG)**, **Supabase/PostgreSQL**, **PWA**.

| Требование | Состояние текущей среды | Решение на этапе 1 |
| --- | --- | --- |
| React + TypeScript + Tailwind CSS + Lucide Icons | Доступны (`React 19`, `TS 7`, `Tailwind v4`, `lucide-react`) | Используются напрямую |
| **Next.js (SSR / SSG)** | Текущая среда — **Vite 8 SPA** (`vite --port=3000`), Next.js App Router не настроен | Используется `Vite + React Router v7`. Логика данных, типы, конфиги и блоки изолированы для последующего переноса в Next.js App Router |
| **Supabase / PostgreSQL** | Настройки подключения не предоставлены | Слой данных вынесен за интерфейсы репозиториев (`src/services/contracts.ts`); сейчас используется локальный read-only адаптер |
| **PWA** | Поддерживается манифест и иконки | Добавлены `manifest.webmanifest`, `icon.svg`, PNG-иконки (`180/192/512`, `maskable`), `usePWAInstall` и `OfflineBanner`. Service Worker будет добавлен при продакшн-сборке (во избежание конфликтов кэширования и `vite-plugin-pwa` с `Vite 8`) |
| **Зависимость от Gemini API / платных ИИ API** | Не требуется | В коде приложения **нет** импортов или вызовов `@google/genai` и сторонних нейросетевых API |

---

## 2. Структура проекта

```text
public/
  icon.svg, apple-touch-icon.png, pwa-192x192.png, pwa-512x512.png, pwa-maskable-512x512.png
  manifest.webmanifest
  robots.txt               # Закрывает /admin и /saved от индексации
  sitemap.xml              # Шаблон карты сайта для опубликованных страниц
  placeholder-media.svg    # Локальная заглушка изображений

src/
  config/                  # Настройки сайта, feature flags, навигация, реестр видеопровайдеров
  types/                   # TypeScript-модели (Category, Publication, ContentBlock, PlatformSettings)
  data/                    # Локальные тестовые данные (9 категорий, 6 публикаций, авторы)
  services/                # Контракты репозиториев и временные локальные реализации
  utils/                   # Валидация URL, slug, форматирование, безопасный localStorage
  hooks/                   # useTheme, useDocumentMeta, useSavedItems, usePWAInstall, useOnlineStatus
  router/                  # Константы маршрутов и конфигурация React Router
  styles/                  # Дизайн-токены светлой и тёмной тем (CSS custom properties)
  components/
    ui/                    # Базовые нейтральные примитивы (Badge, Button, EmptyState, SectionHeader)
    navigation/            # AppShell, Sidebar (десктоп), MobileHeader, MobileBottomNav, ThemeToggle, PWA
    publications/          # PublicationCard, PublicationGrid, PublicationMeta, CategoryCard, FormatLabel
    blocks/                # ContentBlockRenderer и 13 безопасных компонентов блоков
    admin/                 # Честная заглушка доступа и обзор будущих модулей
  pages/                   # Home, Learn, Category, Lesson, Search, Saved, About, Admin, NotFound
```

---

## 3. Маршруты

| Маршрут | Назначение | Индексация |
| --- | --- | --- |
| `/` | Главная страница | `index, follow` |
| `/learn` | Каталог материалов с фильтрами (категория, формат, сложность) | `index, follow` |
| `/category/:slug` | Динамическая страница категории | `index, follow` |
| `/lesson/:slug` | Универсальная страница материала (рендер всех 13 типов блоков + JSON-LD) | `index, follow` |
| `/search` | Поиск по заголовкам, описаниям и тегам (`?q=&tag=`) | `index, follow` |
| `/saved` | Избранные материалы (локально в `localStorage`) | `noindex, nofollow` |
| `/about` | Информация о платформе и дорожная карта | `index, follow` |
| `/admin` | Защищённый раздел администратора (архитектурная заглушка без имитации авторизации) | `noindex, nofollow` |

---

## 4. Модель данных и блочная система контента

- **Категории (`Category`)**: динамические, с полями `id`, `slug`, `name`, `description`, `icon`, `order`, `isActive`, `seoTitle`, `seoDescription`. Созданы все 9 направлений из ТЗ.
- **Публикации (`Publication`)**: единая модель для 4 форматов (`video`, `guide`, `post`, `prompt_pack`) и 3 статусов (`draft`, `published`, `archived`). В публичной части отображаются **только** `published`.
- **13 типов блоков (`ContentBlock`)** с полем `order` для сортировки и перестановки:
  1. `heading` — заголовок (H2–H4)
  2. `rich_text` — структурированный форматированный текст (без raw HTML)
  3. `image` — изображение (lazy-loading)
  4. `gallery` — галерея изображений
  5. `video` — встроенное видео (lazy facade + allowlist: YouTube, Vimeo, RuTube, VK Видео + `sandbox`)
  6. `prompt` — промпт с кнопкой копирования
  7. `table` — адаптивная таблица
  8. `quote` — цитата
  9. `callout` — информационный блок (`info`, `tip`, `warning`, `important`)
  10. `checklist` — чек-лист (с локальным сохранением отметок)
  11. `external_link` — внешняя ссылка (с проверкой протокола и `rel="noopener noreferrer"`)
  12. `download` — скачиваемый файл
  13. `divider` — разделитель

---

## 5. Безопасность

- Запрещены `dangerouslySetInnerHTML`, `innerHTML` и выполнение произвольного HTML/JS.
- Все внешние ссылки и URL изображений проверяются через `isSafeHttpUrl` (только `http:` / `https:` или безопасные относительные пути).
- Встраивание видео ограничено белым списком провайдеров (`src/config/videoProviders.ts`) с проверкой формата `videoId` и песочницей `sandbox` у `<iframe>`.
- Раздел `/admin` честно сообщает об отсутствии авторизации и серверной защиты (без фейковых форм входа и клиентских «паролей») и исключён из индексации.

---

## 6. Расширяемость и план миграции

1. **Подключение PostgreSQL / Supabase**: заменить локальные реализации в `src/services/` на SQL/Supabase-адаптеры, сохранив контракты `CategoryRepository` и `PublicationRepository`. Включить RLS-политики на сервере.
2. **Миграция на Next.js App Router (для полноценного SSR/SSG)**: перенести `src/types`, `src/config`, `src/services`, `src/utils` и компоненты блоков без изменений; заменить `useDocumentMeta` на `generateMetadata`, а статические `robots.txt` и `sitemap.xml` — на `app/robots.ts` и `app/sitemap.ts`.
3. **Аутентификация и админ-панель**: подключить серверную проверку ролей (RBAC), API/Server Actions с валидацией, блочный редактор и загрузку медиафайлов.
4. **Будущая монетизация**: в `src/types/platform.ts` и `SITE_CONFIG.featureFlags` заложены контракты для платных продуктов, пакетов автоматизаций, ИИ-помощников, магазина, личного кабинета, истории покупок и прогресса обучения.
5. **Service Worker для оффлайн-режима**: подключить при финальной сборке (например, через `@serwist/next` после миграции на Next.js или совместимый плагин Workbox/Vite).

---

## 7. Скрипты

- `npm run dev` — запуск среды разработки (порт `3000`)
- `npm run lint` — проверка типов TypeScript (`tsc --noEmit`)
- `npm run build` — продакшн-сборка в `dist/`
