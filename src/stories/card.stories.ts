import type { Meta, StoryObj } from '@storybook/angular-vite';
import { CourseCardComponent } from '../app/ui';

// Storybook задає <base href="/">, тому шлях до картинок будуємо від адреси iframe
const img = (name: string) => new URL(`img/${name}`, location.href).href;

const meta: Meta<CourseCardComponent> = {
  title: 'UI-kit/CourseCard',
  component: CourseCardComponent,
  tags: ['autodocs'],
  args: {
    slug: 'persha-storinka', title: 'Перша сторінка з нуля', summary: 'Збираєте власну візитку: структура HTML, стилі, адаптивна сітка.',
    level: 'Старт', lessons: 6, hours: 5, price: 'Безкоштовно', cover: img('cover-code.svg'),
    coverAlt: 'Схематичне зображення: кутові дужки та похила риска на міліметровому папері',
  },
  decorators: [(s) => ({ ...s(), template: `<div style="width:300px">${s().template}</div>` })],
};
export default meta;
type S = StoryObj<CourseCardComponent>;

export const Free: S = {};
export const Paid: S = { args: { title: 'SQL на живих даних', level: 'Середній', price: '490 ₴', cover: img('cover-data.svg') } };
export const Advanced: S = { args: { title: 'Angular: компоненти на практиці', level: 'Просунутий', price: '890 ₴', cover: img('cover-design.svg') } };
