import { ChangeDetectionStrategy, Component, ViewEncapsulation, input, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

export interface NavItem { label: string; link: string; }

@Component({
  selector: 'vk-header',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <div class="vk-container vk-header__row">
      <a class="vk-header__brand" routerLink="/" aria-label="Верстак — на головну">
        <span class="vk-header__mark" aria-hidden="true"></span>Верстак
      </a>
      <button type="button" class="vk-header__toggle" [attr.aria-expanded]="open()" aria-controls="vk-nav"
              (click)="open.set(!open())">
        {{ open() ? 'Закрити' : 'Меню' }}
      </button>
      <nav id="vk-nav" class="vk-header__nav" [class.is-open]="open()" aria-label="Головна навігація">
        <ul>
          @for (item of items(); track item.link) {
            <li><a [routerLink]="item.link" routerLinkActive="is-active" ariaCurrentWhenActive="page"
                   [routerLinkActiveOptions]="{ exact: item.link === '/' }" (click)="open.set(false)">{{ item.label }}</a></li>
          }
        </ul>
        <ng-content />
      </nav>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'vk-header' },
  styles: `
    .vk-header { display: block; border-bottom: var(--vk-border) solid var(--vk-ink); background: var(--vk-paper); }
    .vk-header__row { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: var(--vk-space-3); min-height: 64px; }
    .vk-header__brand { display: inline-flex; align-items: center; gap: var(--vk-space-2); font: 700 1.5rem / 1 var(--vk-font-serif); text-decoration: none; min-height: var(--vk-tap); }
    .vk-header__mark { width: 14px; height: 14px; background: var(--vk-accent); border: var(--vk-border) solid var(--vk-ink); }
    .vk-header__toggle { min-height: var(--vk-tap); padding: 0 var(--vk-space-4); font: 600 0.9375rem var(--vk-font-sans); color: var(--vk-ink); background: transparent; border: var(--vk-border) solid var(--vk-ink); border-radius: var(--vk-radius); cursor: pointer; }
    .vk-header__nav { display: none; width: 100%; padding-bottom: var(--vk-space-4); }
    .vk-header__nav.is-open { display: block; }
    .vk-header__nav ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }
    .vk-header__nav li a { display: flex; align-items: center; min-height: var(--vk-tap); text-decoration: none; font-weight: 500; border-bottom: 1px solid var(--vk-line-soft); }
    .vk-header__nav li a.is-active { font-weight: 700; box-shadow: inset 0 -3px 0 var(--vk-accent); }
    @media (min-width: 48rem) {
      .vk-header__toggle { display: none; }
      .vk-header__nav { display: flex; align-items: center; gap: var(--vk-space-5); width: auto; padding: 0; }
      .vk-header__nav ul { flex-direction: row; gap: var(--vk-space-5); }
      .vk-header__nav li a { border: 0; }
    }
  `,
})
export class HeaderComponent {
  readonly items = input<NavItem[]>([]);
  protected readonly open = signal(false);
}
