import { Routes } from '@angular/router';
import { CatalogPage } from './pages/catalog';
import { CoursePage } from './pages/course';
import { HomePage } from './pages/home';
import { LessonPage } from './pages/lesson';
import { LoginPage } from './pages/login';
import { ProfilePage } from './pages/profile';

export const routes: Routes = [
  { path: '', component: HomePage, title: 'Верстак — навчання на практиці' },
  { path: 'kursy', component: CatalogPage, title: 'Практикуми — Верстак' },
  { path: 'kursy/:slug', component: CoursePage, title: 'Практикум — Верстак' },
  { path: 'kursy/:slug/krok/:n', component: LessonPage, title: 'Крок — Верстак' },
  { path: 'moi', component: ProfilePage, title: 'Мій верстак' },
  { path: 'vkhid', component: LoginPage, title: 'Вхід — Верстак' },
  { path: '**', redirectTo: '' },
];
