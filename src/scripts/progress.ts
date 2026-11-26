import { allRecordings, clearRecordings, dayOfKey, deleteRecording, type Recording } from './db';
import { TOTAL, doneCount, fmtTime, load, reset, streak } from './store';

interface Meta {
  day: number;
  title: string;
  week: number;
}

const meta: Meta[] = JSON.parse(document.getElementById('meta')!.textContent || '[]');
const setStat = (name: string, v: string | number) =>
  document.querySelectorAll(`[data-s="${name}"]`).forEach((el) => (el.textContent = String(v)));

function paintStats() {
  const s = load();
  const done = doneCount(s);
  setStat('done', done);
  setStat('streak', streak(s));
  document.getElementById('overall')!.style.width = `${(done / TOTAL) * 100}%`;
  for (let w = 1; w <= 5; w++) {
    const days = meta.filter((m) => m.week === w);
    const n = days.filter((m) => s.done[m.day]).length;
    document.querySelector<HTMLElement>(`[data-week="${w}"]`)!.style.width = `${(n / days.length) * 100}%`;
    document.querySelector(`[data-week-count="${w}"]`)!.textContent = `${n}/${days.length}`;
  }
}

function ext(blob: Blob): string {
  if (blob.type.includes('mp4')) return 'm4a';
  if (blob.type.includes('ogg')) return 'ogg';
  return 'webm';
}

function label(key: string): string {
  const n = dayOfKey(key);
  if (n === 0) return 'Day 0 — before the plan';
  const m = meta.find((x) => x.day === n);
  return `Day ${n} — ${m ? m.title : ''}`;
}

function player(rec: Recording): HTMLAudioElement {
  const audio = document.createElement('audio');
  audio.controls = true;
  audio.preload = 'metadata';
  audio.src = URL.createObjectURL(rec.blob);
  return audio;
}

async function paintRecordings() {
  let recs: Recording[] = [];
  try {
    recs = await allRecordings();
  } catch {
    /* recordings are not available in this browser mode */
  }
  recs.sort((a, b) => dayOfKey(a.key) - dayOfKey(b.key));
  setStat('recs', recs.length);
  setStat('mins', Math.round(recs.reduce((t, r) => t + r.seconds, 0) / 60));

  for (const key of ['day-0', 'day-35']) {
    const box = document.querySelector<HTMLElement>(`[data-compare="${key}"]`)!;
    const rec = recs.find((r) => r.key === key);
    box.replaceChildren();
    if (rec) box.append(player(rec));
    else box.innerHTML = '<p class="empty">Not recorded yet.</p>';
  }

  const list = document.getElementById('rec-list')!;
  list.replaceChildren();
  if (!recs.length) {
    list.innerHTML = '<p class="empty">No recordings yet.</p>';
    return;
  }
  for (const rec of recs) {
    const item = document.createElement('div');
    item.className = 'rec-item';

    const head = document.createElement('div');
    head.className = 'rec-item-head';
    const name = document.createElement('b');
    name.textContent = label(rec.key);
    const info = document.createElement('small');
    info.textContent = `${fmtTime(rec.seconds)} · ${rec.date}`;
    head.append(name, info);

    const audio = player(rec);

    const actions = document.createElement('div');
    actions.className = 'rec-item-actions';
    const dl = document.createElement('a');
    dl.className = 'btn ghost small';
    dl.textContent = 'Download';
    dl.href = audio.src;
    dl.download = `speak35-${rec.key}.${ext(rec.blob)}`;
    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'btn ghost small';
    del.textContent = 'Delete';
    del.addEventListener('click', async () => {
      if (!confirm(`Delete the recording for ${label(rec.key)}?`)) return;
      await deleteRecording(rec.key);
      paintRecordings();
    });
    actions.append(dl, del);

    item.append(head, audio, actions);
    list.append(item);
  }
}

document.getElementById('reset')!.addEventListener('click', async () => {
  if (!confirm('Remove all progress and all recordings from this device? This cannot be undone.')) return;
  reset();
  try {
    await clearRecordings();
  } catch {
    /* nothing to clear */
  }
  paintStats();
  paintRecordings();
});

paintStats();
paintRecordings();
