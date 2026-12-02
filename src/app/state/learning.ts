import { Injectable, computed, signal } from '@angular/core';

const KEY = 'verstak-state-v1';
interface Persisted { user: string | null; done: Record<string, number[]>; }

function load(): Persisted {
  try { return JSON.parse(localStorage.getItem(KEY) ?? '') as Persisted; } catch { return { user: null, done: {} }; }
}

/** Стан застосунку: хто увійшов і які кроки пройдені. Один сервіс на сигналах — для цього обсягу глобальний стан не потрібен. */
@Injectable({ providedIn: 'root' })
export class LearningState {
  private readonly state = signal<Persisted>(load());
  readonly user = computed(() => this.state().user);

  login(name: string): void { this.update({ ...this.state(), user: name }); }
  logout(): void { this.update({ ...this.state(), user: null }); }

  enrolled(slug: string): boolean { return slug in this.state().done; }
  enroll(slug: string): void {
    if (!this.enrolled(slug)) this.update({ ...this.state(), done: { ...this.state().done, [slug]: [] } });
  }
  doneSteps(slug: string): number[] { return this.state().done[slug] ?? []; }
  complete(slug: string, step: number): void {
    const cur = this.doneSteps(slug);
    if (!cur.includes(step)) this.update({ ...this.state(), done: { ...this.state().done, [slug]: [...cur, step] } });
  }
  readonly enrolledSlugs = computed(() => Object.keys(this.state().done));

  private update(next: Persisted): void {
    this.state.set(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* приватний режим */ }
  }
}
