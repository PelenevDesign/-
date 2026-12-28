import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppShell } from '../components/navigation';
import {
  AboutPage,
  AdminPage,
  CategoryPage,
  HomePage,
  LearnPage,
  LessonPage,
  NotFoundPage,
  SavedPage,
  SearchPage,
} from '../pages';
import { ROUTE_PATTERNS } from './routes';

export function AppRouter() {
  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route path={ROUTE_PATTERNS.home} element={<HomePage />} />
          <Route path={ROUTE_PATTERNS.learn} element={<LearnPage />} />
          <Route path={ROUTE_PATTERNS.category} element={<CategoryPage />} />
          <Route path={ROUTE_PATTERNS.lesson} element={<LessonPage />} />
          <Route path={ROUTE_PATTERNS.search} element={<SearchPage />} />
          <Route path={ROUTE_PATTERNS.saved} element={<SavedPage />} />
          <Route path={ROUTE_PATTERNS.about} element={<AboutPage />} />
          <Route path={ROUTE_PATTERNS.admin} element={<AdminPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
}
