import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { LearningState } from '../state/learning';
import { AlertComponent, ButtonComponent, FieldComponent } from '../ui';

@Component({
  selector: 'vk-login',
  imports: [AlertComponent, ButtonComponent, FieldComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="vk-container page">
      <p class="vk-eyebrow">Вхід</p>
      <h1>Увійти до Верстака</h1>
      @if (next()) {<vk-alert tone="info" title="Потрібен акаунт">Щоб записатися на практикум, спочатку увійдіть.</vk-alert>}
      <form class="form" (submit)="$event.preventDefault(); submit()" novalidate>
        <vk-field label="Ім’я" hint="Так вас бачитимуть у кабінеті." autocomplete="name" [required]="true"
                  [(value)]="name" [error]="nameError()" />
        <vk-field label="Електронна пошта" type="email" autocomplete="email" [required]="true"
                  [(value)]="email" [error]="emailError()" />
        <button vkButton size="lg" type="submit">Увійти</button>
        <p class="note">Це навчальна демонстрація: дані зберігаються лише у вашому браузері.</p>
      </form>
    </div>
  `,
  styles: `
    .page { padding-block: var(--vk-space-7) var(--vk-space-8); max-width: 34rem; margin-inline: auto; }
    .form { margin-top: var(--vk-space-5); }
    .note { margin-top: var(--vk-space-4); font-size: var(--vk-text-small); color: var(--vk-ink-2); }
  `,
})
export class LoginPage {
  private readonly state = inject(LearningState);
  private readonly router = inject(Router);
  readonly next = input('');

  protected readonly name = signal('');
  protected readonly email = signal('');
  protected readonly nameError = signal('');
  protected readonly emailError = signal('');

  protected submit(): void {
    this.nameError.set(this.name().trim() ? '' : 'Вкажіть ім’я.');
    this.emailError.set(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email()) ? '' : 'Введіть пошту у форматі name@example.com.');
    if (this.nameError() || this.emailError()) return;
    this.state.login(this.name().trim());
    void this.router.navigateByUrl(this.next() || '/moi');
  }
}
