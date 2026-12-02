import type { Meta, StoryObj } from '@storybook/angular-vite';
import { HeaderComponent } from '../app/ui';

const meta: Meta<HeaderComponent> = {
  title: 'UI-kit/Header',
  component: HeaderComponent,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: { items: [{ label: 'Практикуми', link: '/kursy' }, { label: 'Мій верстак', link: '/moi' }, { label: 'Увійти', link: '/vkhid' }] },
};
export default meta;
export const Desktop: StoryObj<HeaderComponent> = {};
export const Mobile: StoryObj<HeaderComponent> = { globals: { viewport: { value: 'mobile1' } }, parameters: { viewport: { defaultViewport: 'mobile1' } } };
