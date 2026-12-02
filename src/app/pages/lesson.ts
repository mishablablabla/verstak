import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { RouterLink } from '@angular/router';
import { findCourse } from '../data/courses';
import { LearningState } from '../state/learning';
import { AlertComponent, ButtonComponent, ProgressComponent } from '../ui';

type Result = { ok: boolean } | null;

@Component({
  selector: 'vk-lesson',
  imports: [RouterLink, AlertComponent, ButtonComponent, ProgressComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (course(); as c) {
      @if (step(); as s) {
        <div class="vk-container page">
          <nav aria-label="Навігація хлібними крихтами" class="crumbs"><a class="vk-link" [routerLink]="['/kursy', c.slug]">← {{ c.title }}</a></nav>
          <vk-progress [label]="'Крок ' + num() + ' з ' + c.steps.length" [value]="doneCount()" [max]="c.steps.length" />

          <div class="bench">
            <section aria-labelledby="t">
              <p class="vk-eyebrow">Крок {{ num() }}</p>
              <h1 id="t">{{ s.title }}</h1>
              <p>{{ s.theory }}</p>
              <h2 class="task-h">Завдання</h2>
              <p class="task">{{ s.task }}</p>
              @if (showHint()) {<vk-alert tone="info" title="Підказка">{{ s.hint }}</vk-alert>}
            </section>

            <form class="editor" (submit)="$event.preventDefault(); check()" novalidate>
              <label for="code" class="editor__label">Ваша відповідь</label>
              <textarea id="code" rows="9" spellcheck="false" autocapitalize="off" [value]="answer()"
                        (input)="answer.set($any($event.target).value)"></textarea>
              <div class="editor__bar">
                <button vkButton type="submit">Перевірити</button>
                <button vkButton variant="ghost" type="button" (click)="showHint.set(true)">Підказка</button>
                <button vkButton variant="ghost" type="button" (click)="restart(s.starter)">Почати спочатку</button>
              </div>
              <div class="result">
                @if (result(); as r) {
                  @if (r.ok) {
                    <vk-alert tone="success" title="Зараховано">Крок виконано.</vk-alert>
                    <div class="nav">
                      @if (num() < c.steps.length) {
                        <a vkButton [routerLink]="['/kursy', c.slug, 'krok', num() + 1]">Наступний крок</a>
                      } @else {
                        <a vkButton variant="secondary" routerLink="/moi">Практикум завершено — до мого прогресу</a>
                      }
                    </div>
                  } @else {
                    <vk-alert tone="error" title="Поки не те">У відповіді немає потрібної конструкції. Перегляньте завдання або візьміть підказку.</vk-alert>
                  }
                }
              </div>
            </form>
          </div>
        </div>
      } @else {
        <div class="vk-container page"><h1>Кроку не знайдено</h1><p><a routerLink="/kursy">До каталогу</a></p></div>
      }
    } @else {
      <div class="vk-container page"><h1>Практикум не знайдено</h1><p><a routerLink="/kursy">До каталогу</a></p></div>
    }
  `,
  styles: `
    .page { padding-block: var(--vk-space-6) var(--vk-space-8); }
    .crumbs { margin-bottom: var(--vk-space-4); }
    h1 { font-size: var(--vk-text-h2); }
    .bench { display: grid; gap: var(--vk-space-6); margin-top: var(--vk-space-6); }
    .task-h { font-size: var(--vk-text-h3); }
    .task { padding: var(--vk-space-3) var(--vk-space-4); border-left: 4px solid var(--vk-accent); background: var(--vk-paper-raised); font-weight: 500; }
    .editor__label { display: block; font-weight: 600; margin-bottom: var(--vk-space-2); }
    textarea { width: 100%; padding: var(--vk-space-3); font: 400 0.9375rem / 1.6 var(--vk-font-mono); color: var(--vk-ink); background: #fff; border: var(--vk-border) solid var(--vk-ink); border-radius: var(--vk-radius); resize: vertical; tab-size: 2; }
    .editor__bar { display: flex; flex-wrap: wrap; gap: var(--vk-space-3); margin-top: var(--vk-space-3); }
    .result { margin-top: var(--vk-space-4); display: grid; gap: var(--vk-space-3); }
    @media (min-width: 60rem) { .bench { grid-template-columns: 1fr 1fr; } }
  `,
})
export class LessonPage {
  private readonly state = inject(LearningState);
  readonly slug = input.required<string>();
  readonly n = input.required<string>();

  protected readonly course = computed(() => findCourse(this.slug()));
  protected readonly num = computed(() => Number(this.n()));
  protected readonly step = computed(() => this.course()?.steps[this.num() - 1]);
  protected readonly doneCount = computed(() => this.state.doneSteps(this.slug()).length);

  protected readonly answer = signal('');
  protected readonly showHint = signal(false);
  protected readonly result = signal<Result>(null);
  constructor() {
    // при переході на інший крок (компонент перевикористовується) скидаємо редактор
    effect(() => {
      const starter = this.step()?.starter ?? '';
      untracked(() => { this.answer.set(starter); this.showHint.set(false); this.result.set(null); });
    });
  }

  protected restart(starter: string): void {
    this.answer.set(starter);
    this.result.set(null);
  }

  protected check(): void {
    const s = this.step();
    if (!s) return;
    const ok = new RegExp(s.expect, 'i').test(this.answer());
    this.result.set({ ok });
    if (ok) { this.state.enroll(this.slug()); this.state.complete(this.slug(), this.num() - 1); }
  }
}
