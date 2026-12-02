import type { Meta, StoryObj } from '@storybook/angular-vite';
import { AlertComponent, BadgeComponent, ProgressComponent } from '../app/ui';

export default { title: 'UI-kit/Feedback', tags: ['autodocs'] } satisfies Meta;
type S = StoryObj;

export const Badges: S = {
  render: () => ({
    moduleMetadata: { imports: [BadgeComponent] },
    template: `<div style="display:flex;gap:8px;flex-wrap:wrap">
      <vk-badge>Нейтральний</vk-badge><vk-badge tone="accent">Акцент</vk-badge><vk-badge tone="success">Старт</vk-badge>
      <vk-badge tone="warning">Середній</vk-badge><vk-badge tone="error">Просунутий</vk-badge><vk-badge tone="info">Новий</vk-badge></div>`,
  }),
};
export const Progress: S = {
  render: () => ({
    moduleMetadata: { imports: [ProgressComponent] },
    template: `<div style="width:340px;display:grid;gap:20px">
      <vk-progress label="Не розпочато" [value]="0" [max]="6" />
      <vk-progress label="У процесі" [value]="3" [max]="6" />
      <vk-progress label="Завершено" [value]="6" [max]="6" /></div>`,
  }),
};
export const Alerts: S = {
  render: () => ({
    moduleMetadata: { imports: [AlertComponent] },
    template: `<div style="width:420px;display:grid;gap:12px">
      <vk-alert tone="info" title="Підказка">Використайте тег h1.</vk-alert>
      <vk-alert tone="success" title="Зараховано">Крок виконано.</vk-alert>
      <vk-alert tone="warning" title="Увага">Практикум платний.</vk-alert>
      <vk-alert tone="error" title="Поки не те">У відповіді немає потрібної конструкції.</vk-alert></div>`,
  }),
};
