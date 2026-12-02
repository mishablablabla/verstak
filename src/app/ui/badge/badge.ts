import { ChangeDetectionStrategy, Component, ViewEncapsulation, input } from '@angular/core';

export type BadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'error' | 'info';

@Component({
  selector: 'vk-badge',
  template: `<ng-content />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'vk-badge', '[attr.data-tone]': 'tone()' },
  styles: `
    .vk-badge {
      display: inline-block; padding: 0.2rem 0.5rem;
      font: 500 var(--vk-text-caption) / 1.2 var(--vk-font-mono);
      text-transform: uppercase; letter-spacing: 0.06em;
      border: 1px solid currentColor; border-radius: var(--vk-radius);
      background: var(--vk-paper-raised); color: var(--vk-ink);
    }
    .vk-badge[data-tone='accent'] { background: var(--vk-accent-soft); color: var(--vk-accent-hover); }
    .vk-badge[data-tone='success'] { background: var(--vk-success-soft); color: var(--vk-success); }
    .vk-badge[data-tone='warning'] { background: var(--vk-warning-soft); color: var(--vk-warning); }
    .vk-badge[data-tone='error'] { background: var(--vk-error-soft); color: var(--vk-error); }
    .vk-badge[data-tone='info'] { background: var(--vk-info-soft); color: var(--vk-info); }
  `,
})
export class BadgeComponent {
  readonly tone = input<BadgeTone>('neutral');
}
