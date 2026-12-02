import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, input, model } from '@angular/core';

let nextId = 0;

/** Поле форми: завжди має видимий <label>, підказку й повідомлення про помилку, зв'язані через aria. */
@Component({
  selector: 'vk-field',
  template: `
    <label class="vk-field__label" [for]="id">
      {{ label() }}@if (required()) {<span class="vk-field__req" aria-hidden="true"> *</span>}
    </label>
    @if (hint()) {<p class="vk-field__hint" [id]="id + '-hint'">{{ hint() }}</p>}
    <input
      class="vk-field__input"
      [id]="id"
      [type]="type()"
      [value]="value()"
      [required]="required()"
      [attr.autocomplete]="autocomplete() || null"
      [attr.placeholder]="placeholder() || null"
      [attr.aria-invalid]="error() ? true : null"
      [attr.aria-describedby]="describedBy()"
      (input)="value.set($any($event.target).value)"
    />
    @if (error()) {<p class="vk-field__error" [id]="id + '-error'" role="alert"><span aria-hidden="true">✕ </span>{{ error() }}</p>}
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'vk-field' },
  styles: `
    .vk-field { display: block; margin-bottom: var(--vk-space-5); }
    .vk-field__label { display: block; font-weight: 600; margin-bottom: var(--vk-space-1); }
    .vk-field__req { color: var(--vk-error); }
    .vk-field__hint { margin: 0 0 var(--vk-space-2); font-size: var(--vk-text-small); color: var(--vk-ink-2); }
    .vk-field__input {
      width: 100%; min-height: var(--vk-tap); padding: 0 var(--vk-space-3);
      font: inherit; color: var(--vk-ink); background: var(--vk-paper-raised);
      border: var(--vk-border) solid var(--vk-ink); border-radius: var(--vk-radius);
    }
    .vk-field__input::placeholder { color: var(--vk-ink-3); }
    .vk-field__input:hover { background: #fff; }
    .vk-field__input:focus-visible { outline: var(--vk-focus); outline-offset: 1px; background: #fff; }
    .vk-field__input[aria-invalid='true'] { border-color: var(--vk-error); background: var(--vk-error-soft); }
    .vk-field__error { margin: var(--vk-space-2) 0 0; font-size: var(--vk-text-small); font-weight: 600; color: var(--vk-error); }
  `,
})
export class FieldComponent {
  readonly id = `vk-field-${nextId++}`;
  readonly label = input.required<string>();
  readonly type = input<'text' | 'email' | 'password' | 'search'>('text');
  readonly hint = input('');
  readonly error = input('');
  readonly placeholder = input('');
  readonly autocomplete = input('');
  readonly required = input(false);
  readonly value = model('');

  protected readonly describedBy = computed(() => {
    const ids = [this.hint() ? `${this.id}-hint` : '', this.error() ? `${this.id}-error` : ''].filter(Boolean);
    return ids.length ? ids.join(' ') : null;
  });
}
