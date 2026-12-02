import { Routes } from '@angular/router';
import { HomePage } from './pages/home';

// Головна — в основному бандлі, решта екранів вантажиться ліниво (code splitting)
export const routes: Routes = [
  { path: '', component: HomePage, title: 'Верстак — навчання на практиці' },
  { path: 'kursy', loadComponent: () => import('./pages/catalog').then((m) => m.CatalogPage), title: 'Практикуми — Верстак' },
  { path: 'kursy/:slug', loadComponent: () => import('./pages/course').then((m) => m.CoursePage), title: 'Практикум — Верстак' },
  { path: 'kursy/:slug/krok/:n', loadComponent: () => import('./pages/lesson').then((m) => m.LessonPage), title: 'Крок — Верстак' },
  { path: 'moi', loadComponent: () => import('./pages/profile').then((m) => m.ProfilePage), title: 'Мій верстак' },
  { path: 'vkhid', loadComponent: () => import('./pages/login').then((m) => m.LoginPage), title: 'Вхід — Верстак' },
  { path: '**', redirectTo: '' },
];
