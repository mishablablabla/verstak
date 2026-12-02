import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COURSES } from '../data/courses';
import { ButtonComponent, CourseCardComponent } from '../ui';

@Component({
  selector: 'vk-home',
  imports: [RouterLink, ButtonComponent, CourseCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hero vk-container" aria-labelledby="hero-title">
      <p class="vk-eyebrow">Навчання на практиці</p>
      <h1 id="hero-title">Вчіться, роблячи <em>справжні</em> речі</h1>
      <p class="lead">Короткі практикуми з програмування та дизайну. У кожному кроці — маленьке завдання й миттєва перевірка. Без відео на дві години й без «теорії на потім».</p>
      <div class="actions">
        <a vkButton size="lg" routerLink="/kursy">Обрати практикум</a>
        <a vkButton variant="ghost" size="lg" routerLink="/vkhid">У мене є акаунт</a>
      </div>
    </section>

    <section class="how vk-container" aria-labelledby="how-title">
      <h2 id="how-title">Як це працює</h2>
      <ol class="how__list">
        <li><span class="how__n" aria-hidden="true">01</span><h3>Обираєте заготовку</h3><p>Кожен практикум — це маленький проєкт з чітким результатом.</p></li>
        <li><span class="how__n" aria-hidden="true">02</span><h3>Робите крок</h3><p>Коротке пояснення, одне завдання, редактор поруч.</p></li>
        <li><span class="how__n" aria-hidden="true">03</span><h3>Одразу перевіряєте</h3><p>Підказка вказує, що не так, і не віддає відповідь повністю.</p></li>
      </ol>
    </section>

    <section class="vk-container featured" aria-labelledby="feat-title">
      <div class="featured__head">
        <h2 id="feat-title">З чого почати</h2>
        <a class="vk-link" routerLink="/kursy">Усі практикуми →</a>
      </div>
      <ul class="grid">
        @for (c of featured; track c.slug) {
          <li>
            <vk-course-card [slug]="c.slug" [title]="c.title" [summary]="c.summary" [level]="c.level"
              [lessons]="c.steps.length" [hours]="c.hours" [price]="c.price" [cover]="c.cover" />
          </li>
        }
      </ul>
    </section>
  `,
  styles: `
    :host { display: block; }
    .hero { padding-block: var(--vk-space-8) var(--vk-space-7); }
    .hero h1 { max-width: 16ch; }
    .hero em { font-style: normal; box-shadow: inset 0 -0.3em 0 var(--vk-accent-soft); }
    .lead { font-size: 1.1875rem; color: var(--vk-ink-2); max-width: 56ch; }
    .actions { display: flex; flex-wrap: wrap; gap: var(--vk-space-3); margin-top: var(--vk-space-5); }
    .how { padding-block: var(--vk-space-7); border-top: var(--vk-border) solid var(--vk-ink); }
    .how__list { list-style: none; margin: 0; padding: 0; display: grid; gap: var(--vk-space-5); }
    .how__list li { border-top: 1px solid var(--vk-line-soft); padding-top: var(--vk-space-4); }
    .how__n { font: 500 var(--vk-text-small) var(--vk-font-mono); color: var(--vk-accent); }
    .featured { padding-block: var(--vk-space-7) var(--vk-space-8); border-top: var(--vk-border) solid var(--vk-ink); }
    .featured__head { display: flex; align-items: baseline; justify-content: space-between; gap: var(--vk-space-4); flex-wrap: wrap; }
    .grid { list-style: none; margin: 0; padding: 0; display: grid; gap: var(--vk-space-5); grid-template-columns: repeat(auto-fill, minmax(17rem, 1fr)); }
    @media (min-width: 48rem) { .how__list { grid-template-columns: repeat(3, 1fr); } }
  `,
})
export class HomePage {
  protected readonly featured = COURSES.filter((c) => c.price === 'Безкоштовно').slice(0, 3);
}
