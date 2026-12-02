# Верстак

Edtech-платформа практичних мініпрактикумів із програмування та дизайну. Навчальний проєкт з дисципліни «Основи дизайну UI/UX» (Зуєв М. А., КС-41).

**Стек:** Angular 22, TypeScript, SCSS, Vite (dev-сервер Angular і Storybook), Storybook 11.

## Запуск

```bash
npm install
npm start               # застосунок: http://localhost:4200
npm run storybook       # UI-kit: http://localhost:6006
npm run build           # збірка застосунку у dist/
```

## Структура

- `src/styles/tokens.css` — design tokens (кольори, типографіка, відступи, форма)
- `src/app/ui/` — UI-kit: Button, Field, Badge, Progress, Alert, Header, CourseCard
- `src/app/pages/` — екрани: головна, каталог, курс, крок (верстак), мій верстак, вхід
- `src/stories/` — історії Storybook (стани компонентів, токени)
- `.github/workflows/pages.yml` — збірка та деплой на GitHub Pages (застосунок + `/storybook/`)
