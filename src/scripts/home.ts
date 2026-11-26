import { TOTAL, base, currentDay, doneCount, finishedToday, load, streak } from './store';

interface Meta {
  day: number;
  title: string;
  type: string;
  week: number;
}

const meta: Meta[] = JSON.parse(document.getElementById('meta')!.textContent || '[]');
const s = load();
const cur = currentDay(s);
const t = (name: string) => document.querySelector<HTMLElement>(`[data-t="${name}"]`)!;
const setStat = (name: string, v: number) => (document.querySelector(`[data-s="${name}"]`)!.textContent = String(v));

setStat('streak', streak(s));
setStat('done', doneCount(s));
setStat('left', TOTAL - doneCount(s));

const cta = t('cta') as HTMLAnchorElement;
const alt = t('alt') as HTMLAnchorElement;

if (cur > TOTAL) {
  t('eyebrow').textContent = 'Plan complete';
  t('title').textContent = 'You finished all 35 days.';
  t('sub').textContent = 'Listen to your Day 0 and Day 35 recordings and hear the change.';
  cta.textContent = 'See my progress';
  cta.href = `${base()}progress/`;
} else {
  const lesson = meta.find((m) => m.day === cur)!;
  const last = meta.find((m) => m.day === cur - 1);
  if (finishedToday(s) && last) {
    t('eyebrow').textContent = `Day ${last.day} done today ✓`;
    t('title').textContent = 'Good work. Come back tomorrow.';
    t('sub').textContent = `Next: Day ${lesson.day} — ${lesson.title}`;
    cta.textContent = 'All days';
    cta.href = `${base()}days/`;
    cta.classList.replace('primary', 'ghost');
    alt.hidden = false;
    alt.textContent = `Start Day ${lesson.day} now`;
    alt.href = `${base()}day/${lesson.day}/`;
  } else {
    t('eyebrow').textContent = `Today · Day ${lesson.day} of ${TOTAL}`;
    t('title').textContent = lesson.title;
    t('sub').textContent = `Week ${lesson.week} · about 30 minutes`;
    cta.textContent = `Start Day ${lesson.day}`;
    cta.href = `${base()}day/${lesson.day}/`;
  }
}

if (!s.baseline && cur <= 3) document.getElementById('baseline-card')!.hidden = false;
