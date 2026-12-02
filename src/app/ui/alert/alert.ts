import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, input } from '@angular/core';

export type AlertTone = 'info' | 'success' | 'warning' | 'error';
const ICON: Record<AlertTone, string> = { info: 'i', success: '✓', warning: '!', error: '✕' };

/** Повідомлення. Колір не єдиний носій змісту: є іконка й заголовок. */
@Component({
  selector: 'vk-alert',
  template: `
    <span class="vk-alert__icon" aria-hidden="true">{{ icon() }}</span>
    <div><strong class="vk-alert__title">{{ title() }}</strong><div><ng-content /></div></div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'vk-alert', '[attr.data-tone]': 'tone()', '[attr.role]': "tone() === 'error' ? 'alert' : 'status'" },
  styles: `
    .vk-alert { display: flex; gap: var(--vk-space-3); padding: var(--vk-space-4); border: var(--vk-border) solid currentColor; border-radius: var(--vk-radius); background: var(--vk-info-soft); color: var(--vk-info); }
    .vk-alert > div { color: var(--vk-ink); }
    .vk-alert__title { display: block; color: inherit; }
    .vk-alert__icon { flex: none; width: 1.5rem; height: 1.5rem; display: grid; place-items: center; border: 1.5px solid currentColor; border-radius: 50%; font: 600 0.8rem var(--vk-font-mono); }
    .vk-alert[data-tone='success'] { background: var(--vk-success-soft); color: var(--vk-success); }
    .vk-alert[data-tone='warning'] { background: var(--vk-warning-soft); color: var(--vk-warning); }
    .vk-alert[data-tone='error'] { background: var(--vk-error-soft); color: var(--vk-error); }
  `,
})
export class AlertComponent {
  readonly tone = input<AlertTone>('info');
  readonly title = input.required<string>();
  protected readonly icon = computed(() => ICON[this.tone()]);
}
