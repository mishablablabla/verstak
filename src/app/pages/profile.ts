import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COURSES } from '../data/courses';
import { LearningState } from '../state/learning';
import { ButtonComponent, ProgressComponent } from '../ui';

@Component({
  selector: 'vk-profile',
  imports: [RouterLink, ButtonComponent, ProgressComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="vk-container page">
      <p class="vk-eyebrow">Особистий кабінет</p>
      <h1>Мій верстак</h1>
      @if (state.user(); as u) {
        <p>Вітаємо, {{ u }}.</p>
        @if (mine().length) {
          <ul class="list">
            @for (c of mine(); track c.slug) {
              <li>
                <h2><a [routerLink]="['/kursy', c.slug]">{{ c.title }}</a></h2>
                <vk-progress label="Прогрес" [value]="state.doneSteps(c.slug).length" [max]="c.steps.length" />
              </li>
            }
          </ul>
        } @else {
          <div class="empty">
            <h2>Ще порожньо</h2>
            <p>Запишіться на перший практикум — він з’явиться тут.</p>
            <a vkButton routerLink="/kursy">До каталогу</a>
          </div>
        }
        <button vkButton variant="ghost" type="button" (click)="state.logout()">Вийти</button>
      } @else {
        <p>Щоб побачити прогрес, увійдіть.</p>
        <a vkButton routerLink="/vkhid">Увійти</a>
      }
    </div>
  `,
  styles: `
    .page { padding-block: var(--vk-space-7) var(--vk-space-8); }
    .list { list-style: none; margin: 0 0 var(--vk-space-6); padding: 0; display: grid; gap: var(--vk-space-5); max-width: 40rem; }
    .list li { padding: var(--vk-space-4) var(--vk-space-5); border: var(--vk-border) solid var(--vk-ink); border-radius: var(--vk-radius); background: var(--vk-paper-raised); }
    .list h2 { font-size: var(--vk-text-h3); }
    .list h2 a { text-decoration: none; }
    .empty { border: var(--vk-border) dashed var(--vk-ink); padding: var(--vk-space-6); margin-bottom: var(--vk-space-5); max-width: 40rem; }
  `,
})
export class ProfilePage {
  protected readonly state = inject(LearningState);
  protected readonly mine = computed(() => COURSES.filter((c) => this.state.enrolledSlugs().includes(c.slug)));
}
