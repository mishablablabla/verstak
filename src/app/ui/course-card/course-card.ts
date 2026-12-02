import { ChangeDetectionStrategy, Component, ViewEncapsulation, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BadgeComponent } from '../badge/badge';

export type Level = 'Старт' | 'Середній' | 'Просунутий';

/** Картка курсу. Вся картка клікабельна через заголовок-посилання (stretched link), тож для скрінрідера це одне посилання. */
@Component({
  selector: 'vk-course-card',
  imports: [RouterLink, BadgeComponent],
  template: `
    <img class="vk-card__cover" [src]="cover()" [alt]="coverAlt()" width="640" height="320" loading="lazy" />
    <div class="vk-card__body">
      <p class="vk-eyebrow vk-card__meta">{{ lessons() }} кроків · {{ hours() }} год</p>
      <h3 class="vk-card__title"><a [routerLink]="['/kursy', slug()]">{{ title() }}</a></h3>
      <p class="vk-card__text">{{ summary() }}</p>
      <div class="vk-card__foot">
        <vk-badge [tone]="level() === 'Старт' ? 'success' : level() === 'Середній' ? 'warning' : 'error'">{{ level() }}</vk-badge>
        <span class="vk-card__price">{{ price() }}</span>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'vk-card' },
  styles: `
    .vk-card { position: relative; display: flex; flex-direction: column; background: var(--vk-paper-raised); border: var(--vk-border) solid var(--vk-ink); border-radius: var(--vk-radius); transition: background-color 0.12s; }
    .vk-card:hover { background: #fff; }
    .vk-card:focus-within { outline: var(--vk-focus); outline-offset: var(--vk-focus-offset); }
    .vk-card__cover { display: block; width: 100%; height: auto; border-bottom: var(--vk-border) solid var(--vk-ink); background: var(--vk-paper-sunken); }
    .vk-card__body { display: flex; flex-direction: column; flex: 1; padding: var(--vk-space-4) var(--vk-space-5) var(--vk-space-5); }
    .vk-card__meta { margin: 0 0 var(--vk-space-2); }
    .vk-card__title { margin-bottom: var(--vk-space-2); }
    .vk-card__title a { text-decoration: none; }
    .vk-card__title a::after { content: ''; position: absolute; inset: 0; }
    .vk-card__title a:focus-visible { outline: none; }
    .vk-card__text { color: var(--vk-ink-2); font-size: var(--vk-text-small); flex: 1; }
    .vk-card__foot { display: flex; justify-content: space-between; align-items: center; gap: var(--vk-space-3); }
    .vk-card__price { font: 600 var(--vk-text-small) var(--vk-font-mono); }
  `,
})
export class CourseCardComponent {
  readonly slug = input.required<string>();
  readonly title = input.required<string>();
  readonly summary = input.required<string>();
  readonly level = input<Level>('Старт');
  readonly lessons = input(8);
  readonly hours = input(6);
  readonly price = input('Безкоштовно');
  readonly cover = input('img/cover-code.svg');
  /** Обкладинка декоративна (поруч є заголовок), тому за замовчуванням alt порожній. */
  readonly coverAlt = input('');
}
