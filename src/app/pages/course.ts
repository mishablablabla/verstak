import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { findCourse } from '../data/courses';
import { LearningState } from '../state/learning';
import { BadgeComponent, ButtonComponent, ProgressComponent } from '../ui';

@Component({
  selector: 'vk-course',
  imports: [RouterLink, BadgeComponent, ButtonComponent, ProgressComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (course(); as c) {
      <div class="vk-container page">
        <nav aria-label="Навігація хлібними крихтами" class="crumbs"><a class="vk-link" routerLink="/kursy">← Каталог</a></nav>
        <div class="layout">
          <div>
            <p class="vk-eyebrow">{{ c.hours }} год · {{ c.steps.length }} кроків</p>
            <h1>{{ c.title }}</h1>
            <p class="lead">{{ c.summary }}</p>
            <h2>Що вийде в кінці</h2>
            <p>{{ c.outcome }}</p>

            <h2>Програма</h2>
            <ol class="steps">
              @for (s of c.steps; track s.title; let i = $index) {
                <li [class.is-done]="done().includes(i)">
                  <span class="steps__n" aria-hidden="true">{{ i + 1 }}</span>
                  <div>
                    <h3>{{ s.title }}</h3>
                    <p>{{ s.task }}</p>
                  </div>
                  @if (done().includes(i)) {<vk-badge tone="success">Пройдено</vk-badge>}
                </li>
              }
            </ol>
          </div>

          <aside class="side" aria-label="Запис на практикум">
            <img [src]="c.cover" [alt]="c.coverAlt" width="640" height="320" />
            <div class="side__body">
              <vk-badge [tone]="c.level === 'Старт' ? 'success' : c.level === 'Середній' ? 'warning' : 'error'">{{ c.level }}</vk-badge>
              <p class="price">{{ c.price }}</p>
              @if (state.enrolled(c.slug)) {
                <vk-progress label="Ваш прогрес" [value]="done().length" [max]="c.steps.length" />
                <a vkButton size="lg" class="wide" [routerLink]="['/kursy', c.slug, 'krok', next()]">Продовжити</a>
              } @else {
                <button vkButton size="lg" class="wide" type="button" (click)="enroll(c.slug)">Записатися</button>
                @if (c.price !== 'Безкоштовно') {
                  <p class="note" data-testid="demo-note">Демо-версія: оплата не підключена, запис безкоштовний.</p>
                } @else {
                  <p class="note">Реєстрація займе півхвилини.</p>
                }
              }
            </div>
          </aside>
        </div>
      </div>
    } @else {
      <div class="vk-container page"><h1>Практикум не знайдено</h1><p><a routerLink="/kursy">Повернутися до каталогу</a></p></div>
    }
  `,
  styles: `
    .page { padding-block: var(--vk-space-6) var(--vk-space-8); }
    .crumbs { margin-bottom: var(--vk-space-5); }
    h1 { font-size: var(--vk-text-h2); }
    h2 { font-size: var(--vk-text-h3); margin-top: var(--vk-space-6); }
    .lead { font-size: 1.1875rem; color: var(--vk-ink-2); }
    .layout { display: grid; gap: var(--vk-space-6); }
    .steps { list-style: none; margin: 0; padding: 0; border-top: var(--vk-border) solid var(--vk-ink); }
    .steps li { display: grid; grid-template-columns: 2.5rem 1fr auto; gap: var(--vk-space-3); align-items: start; padding: var(--vk-space-4) 0; border-bottom: 1px solid var(--vk-line-soft); }
    .steps h3 { margin-bottom: var(--vk-space-1); }
    .steps p { margin: 0; color: var(--vk-ink-2); font-size: var(--vk-text-small); }
    .steps__n { font: 600 1.25rem var(--vk-font-mono); color: var(--vk-accent); }
    .side { align-self: start; border: var(--vk-border) solid var(--vk-ink); border-radius: var(--vk-radius); background: var(--vk-paper-raised); }
    .side img { display: block; width: 100%; height: auto; border-bottom: var(--vk-border) solid var(--vk-ink); }
    .side__body { padding: var(--vk-space-5); display: grid; gap: var(--vk-space-4); }
    .price { margin: 0; font: 700 1.75rem var(--vk-font-serif); }
    .wide { width: 100%; }
    .note { margin: 0; font-size: var(--vk-text-small); color: var(--vk-ink-2); }
    @media (min-width: 60rem) { .layout { grid-template-columns: minmax(0, 1fr) 22rem; } .side { position: sticky; top: var(--vk-space-4); } }
  `,
})
export class CoursePage {
  protected readonly state = inject(LearningState);
  private readonly router = inject(Router);
  readonly slug = input.required<string>();
  protected readonly course = computed(() => findCourse(this.slug()));
  protected readonly done = computed(() => this.state.doneSteps(this.slug()));
  protected readonly next = computed(() => {
    const total = this.course()?.steps.length ?? 1;
    const first = Array.from({ length: total }, (_, i) => i).find((i) => !this.done().includes(i));
    return (first ?? 0) + 1;
  });

  protected enroll(slug: string): void {
    if (!this.state.user()) { void this.router.navigate(['/vkhid'], { queryParams: { next: `/kursy/${slug}` } }); return; }
    this.state.enroll(slug);
  }
}
