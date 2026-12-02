import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LearningState } from './state/learning';
import { HeaderComponent, NavItem } from './ui';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="vk-skip" href="#main" (click)="focusMain($event)">Перейти до вмісту</a>
    <vk-header [items]="nav()" />
    <main id="main" tabindex="-1"><router-outlet /></main>
    <footer class="foot">
      <div class="vk-container foot__row">
        <span>© 2026 Верстак · навчальний проєкт</span>
        <span class="vk-eyebrow">Зуєв М. А., КС-41</span>
      </div>
    </footer>
  `,
  styles: `
    main { display: block; min-height: 60vh; }
    main:focus { outline: none; }
    .foot { border-top: var(--vk-border) solid var(--vk-ink); padding-block: var(--vk-space-5); font-size: var(--vk-text-small); }
    .foot__row { display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--vk-space-3); }
  `,
})
export class App {
  protected readonly state = inject(LearningState);
  protected readonly nav = computed<NavItem[]>(() => [
    { label: 'Практикуми', link: '/kursy' },
    { label: 'Мій верстак', link: '/moi' },
    ...(this.state.user() ? [] : [{ label: 'Увійти', link: '/vkhid' }]),
  ]);
  protected focusMain(e: Event): void {
    e.preventDefault();
    document.getElementById('main')?.focus();
  }
}
