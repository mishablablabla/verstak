import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COURSES } from '../data/courses';
import { LearningState } from '../state/learning';
import { ButtonComponent, CourseCardComponent } from '../ui';

@Component({
  selector: 'vk-home',
  imports: [RouterLink, ButtonComponent, CourseCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hero vk-container" aria-labelledby="hero-title">
      <div class="hero__text">
        <p class="vk-eyebrow">Навчання на практиці</p>
        <h1 id="hero-title">Вчіться, роблячи <em>справжні</em> речі</h1>
        <p class="lead">Короткі практикуми з програмування та дизайну. У кожному кроці — маленьке завдання й миттєва перевірка. Без відео на дві години й без «теорії на потім».</p>
        <div class="actions">
          <a vkButton size="lg" routerLink="/kursy">Обрати практикум</a>
          @if (state.user()) {
            <a vkButton variant="ghost" size="lg" routerLink="/moi">Мій верстак</a>
          } @else {
            <a vkButton variant="ghost" size="lg" routerLink="/vkhid">У мене є акаунт</a>
          }
        </div>
      </div>

      <!-- Макет кроку: декоративний, показує, як виглядає робота на верстаку -->
      <div class="bench" aria-hidden="true">
        <div class="bench__bar"><span>Крок 2 з 3</span><span>Смислові теги</span></div>
        <div class="bench__task">Обгорніть основний вміст у <code>&lt;main&gt;</code>.</div>
        <pre class="bench__code"><span class="ln">1</span>&lt;<b>main</b>&gt;
<span class="ln">2</span>  &lt;h1&gt;Олена Коваль&lt;/h1&gt;
<span class="ln">3</span>  &lt;p&gt;Junior-верстальниця&lt;/p&gt;
<span class="ln">4</span>&lt;/<b>main</b>&gt;</pre>
        <div class="bench__ok"><span class="bench__icon">✓</span><div><strong>Зараховано</strong><br>Крок виконано.</div></div>
        <div class="bench__rule"><span style="width: 66%"></span></div>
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
    .hero { padding-block: var(--vk-space-8) var(--vk-space-7); display: grid; gap: var(--vk-space-7); align-items: center; }
    .bench { display: none; }
    .bench { background: var(--vk-paper-raised); border: var(--vk-border) solid var(--vk-ink); border-radius: var(--vk-radius); font-size: var(--vk-text-small); }
    .bench__bar { display: flex; justify-content: space-between; gap: var(--vk-space-3); padding: var(--vk-space-2) var(--vk-space-4); border-bottom: var(--vk-border) solid var(--vk-ink); background: var(--vk-paper-sunken); font: 500 var(--vk-text-caption) var(--vk-font-mono); text-transform: uppercase; letter-spacing: 0.06em; }
    .bench__task { padding: var(--vk-space-3) var(--vk-space-4); border-left: 4px solid var(--vk-accent); margin: var(--vk-space-4); background: var(--vk-paper); font-weight: 500; }
    .bench__task code { font-family: var(--vk-font-mono); }
    .bench__code { margin: 0 var(--vk-space-4); padding: var(--vk-space-3) var(--vk-space-4); background: #fff; border: var(--vk-border) solid var(--vk-ink); font: 400 0.875rem / 1.7 var(--vk-font-mono); white-space: pre; overflow: hidden; }
    .bench__code b { font-weight: 500; color: var(--vk-accent-hover); background: var(--vk-accent-soft); }
    .bench__code .ln { display: inline-block; width: 1.75em; color: var(--vk-ink-3); }
    .bench__ok { display: flex; gap: var(--vk-space-3); margin: var(--vk-space-4); padding: var(--vk-space-3) var(--vk-space-4); border: var(--vk-border) solid var(--vk-success); background: var(--vk-success-soft); color: var(--vk-ink); }
    .bench__ok strong { color: var(--vk-success); }
    .bench__icon { flex: none; width: 1.5rem; height: 1.5rem; display: grid; place-items: center; border: 1.5px solid var(--vk-success); border-radius: 50%; color: var(--vk-success); font: 600 0.8rem var(--vk-font-mono); }
    .bench__rule { height: 14px; margin: 0 var(--vk-space-4) var(--vk-space-4); border: var(--vk-border) solid var(--vk-ink); background: repeating-linear-gradient(90deg, transparent 0 19px, var(--vk-line-soft) 19px 20px), var(--vk-paper); overflow: hidden; }
    .bench__rule span { display: block; height: 100%; background: var(--vk-secondary); }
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
    @media (min-width: 60rem) { .hero { grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr); } .bench { display: block; } }
  `,
})
export class HomePage {
  protected readonly state = inject(LearningState);
  protected readonly featured = COURSES.filter((c) => c.price === 'Безкоштовно').slice(0, 3);
}
