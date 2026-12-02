import type { Meta, StoryObj } from '@storybook/angular-vite';
import { FieldComponent } from '../app/ui';

const meta: Meta<FieldComponent> = {
  title: 'UI-kit/Field',
  component: FieldComponent,
  tags: ['autodocs'],
  args: { label: 'Електронна пошта', type: 'email', hint: '', error: '', required: false, placeholder: '' },
  decorators: [(s) => ({ ...s(), template: `<div style="width:340px">${s().template}</div>` })],
};
export default meta;
type S = StoryObj<FieldComponent>;

export const Default: S = {};
export const WithHint: S = { args: { label: 'Ім’я', type: 'text', hint: 'Так вас бачитимуть у кабінеті.', required: true } };
export const WithError: S = { args: { error: 'Введіть пошту у форматі name@example.com.', required: true } };
export const Placeholder: S = { args: { label: 'Пошук', type: 'search', placeholder: 'Наприклад, SQL' } };
