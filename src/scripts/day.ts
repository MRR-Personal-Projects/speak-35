// The lesson page: shows one step at a time.
import './drill';
import './countdown';
import './counter';
import './recorder';
import { getRecording } from './db';
import { dateKey, fmtTime, update } from './store';

const root = document.querySelector<HTMLElement>('[data-day]')!;
const day = Number(root.dataset.day);
const steps = Array.from(root.querySelectorAll<HTMLElement>('[data-step]'));
const pills = root.querySelector<HTMLElement>('.pills')!;
const finished = root.querySelector<HTMLElement>('[data-finished]')!;
const nav = root.querySelector<HTMLElement>('.step-nav')!;
const prevBtn = root.querySelector<HTMLButtonElement>('[data-nav="prev"]')!;
const nextBtn = root.querySelector<HTMLButtonElement>('[data-nav="next"]')!;
const memo = `speak35-step-${day}`;

let index = Math.min(Number(sessionStorage.getItem(memo) || 0), steps.length - 1);

// Add a heading to each step and one pill per step.
steps.forEach((step, i) => {
  const label = document.createElement('div');
  label.className = 'step-label';
  const h = document.createElement('h2');
  h.textContent = step.dataset.step || '';
  const small = document.createElement('small');
  small.textContent = `Step ${i + 1} of ${steps.length} · ${step.dataset.time}`;
  label.append(h, small);
  step.prepend(label);

  const pill = document.createElement('button');
  pill.type = 'button';
  pill.setAttribute('aria-label', `Step ${i + 1}: ${step.dataset.step}`);
  pill.addEventListener('click', () => show(i));
  pills.append(pill);
});

async function fillPlayback(box: HTMLElement) {
  const key = box.dataset.playback!;
  box.replaceChildren();
  let rec;
  try {
    rec = await getRecording(key);
  } catch {
    /* not available */
  }
  if (!rec) {
    const p = document.createElement('p');
    p.className = 'empty';
    p.textContent =
      key === 'day-0'
        ? 'No Day 0 recording on this device.'
        : 'No recording saved for this day. If you used another recorder, listen there.';
    box.append(p);
    return;
  }
  const info = document.createElement('p');
  info.className = 'rec-saved-label';
  info.textContent = `${fmtTime(rec.seconds)} · ${rec.date}`;
  const audio = document.createElement('audio');
  audio.controls = true;
  audio.preload = 'metadata';
  audio.src = URL.createObjectURL(rec.blob);
  box.append(info, audio);
}

function show(i: number, scroll = true) {
  index = Math.max(0, Math.min(i, steps.length - 1));
  sessionStorage.setItem(memo, String(index));
  window.speechSynthesis?.cancel();
  steps.forEach((s, k) => (s.hidden = k !== index));
  Array.from(pills.children).forEach((p, k) => {
    p.classList.toggle('is-past', k < index);
    p.classList.toggle('is-now', k === index);
  });
  prevBtn.disabled = index === 0;
  const last = index === steps.length - 1;
  nextBtn.textContent = last ? `✓ Finish Day ${day}` : `Next: ${steps[index + 1].dataset.step} →`;
  steps[index].querySelectorAll<HTMLElement>('[data-playback]').forEach(fillPlayback);
  if (scroll) window.scrollTo({ top: 0 });
}

function finish() {
  update((s) => (s.done[day] = s.done[day] || dateKey()));
  sessionStorage.removeItem(memo);
  steps.forEach((s) => (s.hidden = true));
  pills.hidden = true;
  nav.hidden = true;
  finished.hidden = false;
  navigator.vibrate?.([80, 60, 160]);
  window.scrollTo({ top: 0 });
}

prevBtn.addEventListener('click', () => show(index - 1));
nextBtn.addEventListener('click', () => (index === steps.length - 1 ? finish() : show(index + 1)));

// Warn before leaving the page while a recording is running.
window.addEventListener('beforeunload', (e) => {
  if (document.querySelector('voice-recorder.is-running')) e.preventDefault();
});

show(index, false);
