import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, input } from '@angular/core';

/** Прогрес у вигляді лінійки: поділки — це кроки курсу. */
@Component({
  selector: 'vk-progress',
  template: `
    <div class="vk-progress__head">
      <span id="{{ labelId }}">{{ label() }}</span>
      <span class="vk-progress__num">{{ value() }} / {{ max() }}</span>
    </div>
    <div class="vk-progress__track" role="progressbar" [attr.aria-labelledby]="labelId"
         aria-valuemin="0" [attr.aria-valuemax]="max()" [attr.aria-valuenow]="value()"
         [attr.aria-valuetext]="value() + ' з ' + max() + ' кроків'">
      <div class="vk-progress__fill" [style.width.%]="percent()"></div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'vk-progress' },
  styles: `
    .vk-progress { display: block; }
    .vk-progress__head { display: flex; justify-content: space-between; gap: var(--vk-space-3); font-size: var(--vk-text-small); font-weight: 600; margin-bottom: var(--vk-space-2); }
    .vk-progress__num { font-family: var(--vk-font-mono); font-weight: 500; color: var(--vk-ink-2); }
    .vk-progress__track {
      height: 14px; border: var(--vk-border) solid var(--vk-ink); border-radius: var(--vk-radius);
      background: repeating-linear-gradient(90deg, transparent 0 19px, var(--vk-line-soft) 19px 20px), var(--vk-paper-raised);
      overflow: hidden;
    }
    .vk-progress__fill { height: 100%; background: var(--vk-secondary); transition: width 0.3s; }
  `,
})
export class ProgressComponent {
  private static n = 0;
  readonly labelId = `vk-progress-${ProgressComponent.n++}`;
  readonly label = input('Прогрес');
  readonly value = input(0);
  readonly max = input(10);
  protected readonly percent = computed(() => (this.max() ? Math.min(100, (this.value() / this.max()) * 100) : 0));
}
