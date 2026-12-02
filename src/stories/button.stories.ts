import type { Meta, StoryObj } from '@storybook/angular-vite';
import { ButtonComponent } from '../app/ui';

const meta: Meta<ButtonComponent> = {
  title: 'UI-kit/Button',
  component: ButtonComponent,
  tags: ['autodocs'],
  argTypes: { variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost', 'danger'] }, size: { control: 'inline-radio', options: ['md', 'lg'] } },
  render: (args) => ({ props: args, template: `<button vkButton [variant]="variant" [size]="size" [loading]="loading">Записатися</button>` }),
};
export default meta;
type S = StoryObj<ButtonComponent>;

export const Primary: S = { args: { variant: 'primary' } };
export const Secondary: S = { args: { variant: 'secondary' } };
export const Ghost: S = { args: { variant: 'ghost' } };
export const Danger: S = { args: { variant: 'danger' } };
export const Large: S = { args: { size: 'lg' } };
export const Loading: S = { args: { loading: true } };
export const Disabled: S = {
  render: () => ({ template: `<button vkButton disabled>Недоступно</button>` }),
};
export const AllStates: S = {
  parameters: { layout: 'padded' },
  render: () => ({
    template: `
      <div style="display:grid;gap:16px;grid-template-columns:repeat(5,auto);align-items:center;justify-content:start">
        <span class="vk-eyebrow">Default</span><span class="vk-eyebrow">Hover</span><span class="vk-eyebrow">Active</span><span class="vk-eyebrow">Focus</span><span class="vk-eyebrow">Disabled</span>
        @for (v of ['primary','secondary','ghost','danger']; track v) {
          <button vkButton [variant]="v">Кнопка</button>
          <button vkButton [variant]="v" style="background:var(--vk-ink);color:var(--vk-paper)">Кнопка</button>
          <button vkButton [variant]="v" style="transform:translateY(1px)">Кнопка</button>
          <button vkButton [variant]="v" style="outline:3px solid var(--vk-ink);outline-offset:3px">Кнопка</button>
          <button vkButton [variant]="v" disabled>Кнопка</button>
        }
      </div>`,
  }),
};
