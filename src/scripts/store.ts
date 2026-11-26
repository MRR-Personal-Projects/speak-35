// Progress is saved in the browser (localStorage). Nothing is sent anywhere.

const KEY = 'speak35';
export const TOTAL = 35;

export interface State {
  /** day number -> date finished (YYYY-MM-DD) */
  done: Record<string, string>;
  /** drill key -> how many times each sentence was said */
  reps: Record<string, number[]>;
  /** day number -> grammar counter in the speaking step */
  uses: Record<string, number>;
  /** date the Day 0 recording was made */
  baseline?: string;
}

export function dateKey(d = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

export function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    const s = raw ? JSON.parse(raw) : {};
    return { done: s.done || {}, reps: s.reps || {}, uses: s.uses || {}, baseline: s.baseline };
  } catch {
    return { done: {}, reps: {}, uses: {} };
  }
}

export function save(s: State): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* storage full or blocked: the app still works for this visit */
  }
}

export function update(fn: (s: State) => void): State {
  const s = load();
  fn(s);
  save(s);
  return s;
}

export function reset(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}

/** The first day that is not finished. Returns TOTAL + 1 when all are done. */
export function currentDay(s: State): number {
  for (let n = 1; n <= TOTAL; n++) if (!s.done[n]) return n;
  return TOTAL + 1;
}

export function doneCount(s: State): number {
  return Object.keys(s.done).length;
}

export function finishedToday(s: State): boolean {
  return Object.values(s.done).includes(dateKey());
}

/** Days in a row with at least one finished lesson, ending today or yesterday. */
export function streak(s: State): number {
  const days = new Set(Object.values(s.done));
  const d = new Date();
  if (!days.has(dateKey(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days.has(dateKey(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

/** Site base path, always ending with "/". */
export function base(): string {
  return document.documentElement.dataset.base || '/';
}

export function fmtTime(sec: number): string {
  const s = Math.max(0, Math.round(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
