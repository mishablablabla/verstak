import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { COURSES } from '../data/courses';
import { CourseCardComponent, FieldComponent } from '../ui';

type Filter = 'Усі' | 'Старт' | 'Середній' | 'Просунутий';

@Component({
  selector: 'vk-catalog',
  imports: [CourseCardComponent, FieldComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="vk-container page">
      <p class="vk-eyebrow">Каталог</p>
      <h1>Практикуми</h1>

      <div class="tools">
        <vk-field label="Пошук за назвою" type="search" placeholder="Наприклад, SQL" [(value)]="query" />
        <fieldset class="levels">
          <legend>Рівень</legend>
          @for (f of filters; track f) {
            <label class="chip" [class.is-on]="level() === f">
              <input type="radio" name="level" [value]="f" [checked]="level() === f" (change)="level.set(f)" />
              <span>{{ f }}</span>
            </label>
          }
        </fieldset>
      </div>

      <p class="count" aria-live="polite">Знайдено: {{ shown().length }}</p>

      @if (shown().length) {
        <h2 class="vk-visually-hidden">Список практикумів</h2>
        <ul class="grid">
          @for (c of shown(); track c.slug) {
            <li>
              <vk-course-card [slug]="c.slug" [title]="c.title" [summary]="c.summary" [level]="c.level"
                [lessons]="c.steps.length" [hours]="c.hours" [price]="c.price" [cover]="c.cover" />
            </li>
          }
        </ul>
      } @else {
        <div class="empty">
          <h2>Нічого не знайдено</h2>
          <p>Спробуйте інше слово або скиньте фільтр рівня.</p>
        </div>
      }
    </div>
  `,
  styles: `
    .page { padding-block: var(--vk-space-7) var(--vk-space-8); }
    .tools { display: grid; gap: var(--vk-space-4); margin-bottom: var(--vk-space-4); align-items: start; }
    .levels { border: 0; padding: 0; margin: 0 0 var(--vk-space-4); }
    .levels legend { font-weight: 600; margin-bottom: var(--vk-space-1); padding: 0; }
    .chip { display: inline-block; position: relative; margin: 0 var(--vk-space-2) var(--vk-space-2) 0; }
    .chip input { position: absolute; opacity: 0; inset: 0; width: 100%; height: 100%; margin: 0; cursor: pointer; }
    .chip span { display: inline-flex; align-items: center; min-height: var(--vk-tap); padding: 0 var(--vk-space-4); border: var(--vk-border) solid var(--vk-ink); border-radius: var(--vk-radius); background: var(--vk-paper-raised); font-weight: 600; font-size: 0.9375rem; }
    .chip:hover span { background: #fff; }
    .chip.is-on span { background: var(--vk-ink); color: var(--vk-paper); }
    .chip:focus-within span { outline: var(--vk-focus); outline-offset: var(--vk-focus-offset); }
    .count { font: 500 var(--vk-text-small) var(--vk-font-mono); color: var(--vk-ink-2); }
    .grid { list-style: none; margin: 0; padding: 0; display: grid; gap: var(--vk-space-5); grid-template-columns: repeat(auto-fill, minmax(17rem, 1fr)); }
    .empty { border: var(--vk-border) dashed var(--vk-ink); padding: var(--vk-space-6); }
    @media (min-width: 48rem) { .tools { grid-template-columns: minmax(0, 22rem) 1fr; gap: var(--vk-space-6); } }
  `,
})
export class CatalogPage {
  protected readonly filters: Filter[] = ['Усі', 'Старт', 'Середній', 'Просунутий'];
  protected readonly query = signal('');
  protected readonly level = signal<Filter>('Усі');
  protected readonly shown = computed(() => {
    const q = this.query().trim().toLowerCase();
    return COURSES.filter((c) => (this.level() === 'Усі' || c.level === this.level()) && c.title.toLowerCase().includes(q));
  });
}
