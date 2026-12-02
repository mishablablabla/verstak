import { ChangeDetectionStrategy, Component, ViewEncapsulation, input } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

/** Кнопка. Атрибутний компонент: лишається нативним <button>/<a>, тож семантика й клавіатура — з коробки. */
@Component({
  selector: 'button[vkButton], a[vkButton]',
  template: `@if (loading()) {<span class="vk-btn__spin" aria-hidden="true"></span>}<ng-content />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'vk-btn',
    '[class.vk-btn--primary]': "variant() === 'primary'",
    '[class.vk-btn--secondary]': "variant() === 'secondary'",
    '[class.vk-btn--ghost]': "variant() === 'ghost'",
    '[class.vk-btn--danger]': "variant() === 'danger'",
    '[class.vk-btn--lg]': "size() === 'lg'",
    '[attr.aria-busy]': 'loading() ? true : null',
  },
  styles: `
    .vk-btn {
      display: inline-flex; align-items: center; justify-content: center; gap: var(--vk-space-2);
      min-height: var(--vk-tap); padding: 0 var(--vk-space-5);
      font: 600 0.9375rem / 1 var(--vk-font-sans);
      border: var(--vk-border) solid var(--vk-ink); border-radius: var(--vk-radius);
      background: var(--vk-paper-raised); color: var(--vk-ink);
      text-decoration: none; cursor: pointer;
      transition: background-color 0.12s, color 0.12s, transform 0.06s;
    }
    .vk-btn:hover { background: var(--vk-ink); color: var(--vk-paper); }
    .vk-btn:active { transform: translateY(1px); }
    .vk-btn--lg { min-height: 52px; padding: 0 var(--vk-space-6); font-size: 1rem; }

    .vk-btn--primary { background: var(--vk-accent); color: #fff; border-color: var(--vk-ink); }
    .vk-btn--primary:hover { background: var(--vk-accent-hover); color: #fff; }

    .vk-btn--secondary { background: var(--vk-secondary); color: #fff; }
    .vk-btn--secondary:hover { background: var(--vk-secondary-hover); color: #fff; }

    .vk-btn--ghost { padding-inline: var(--vk-space-2); background: transparent; border-color: transparent; text-decoration: underline; text-underline-offset: 0.25em; }
    .vk-btn--ghost:hover { background: var(--vk-paper-sunken); color: var(--vk-ink); }

    .vk-btn--danger { background: var(--vk-error); color: #fff; }
    .vk-btn--danger:hover { background: #7e1813; color: #fff; }

    .vk-btn:disabled, .vk-btn[aria-disabled='true'] {
      background: var(--vk-paper-sunken); color: var(--vk-ink-3);
      border-color: var(--vk-line-soft); cursor: not-allowed; transform: none; text-decoration: none;
    }
    .vk-btn__spin {
      width: 1em; height: 1em; border: 2px solid currentColor; border-right-color: transparent;
      border-radius: 50%; animation: vk-spin 0.7s linear infinite;
    }
    @keyframes vk-spin { to { transform: rotate(360deg); } }
  `,
})
export class ButtonComponent {
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<'md' | 'lg'>('md');
  readonly loading = input(false);
}
