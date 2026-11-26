// <voice-recorder data-key="day-1" data-minutes="15">
// Records your voice with a timer and saves it on this device.
import { getRecording, saveRecording } from './db';
import { dateKey, fmtTime } from './store';

const R = 54;
const C = 2 * Math.PI * R;

function pickMime(): string {
  const types = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];
  if (typeof MediaRecorder === 'undefined') return '';
  return types.find((t) => MediaRecorder.isTypeSupported(t)) || '';
}

class VoiceRecorder extends HTMLElement {
  private key = '';
  private goal = 0;
  private media: MediaRecorder | null = null;
  private stream: MediaStream | null = null;
  private chunks: Blob[] = [];
  /** seconds recorded before the last pause */
  private banked = 0;
  /** when the current stretch started; 0 while paused */
  private startAt = 0;
  private timer: number | undefined;
  /** a session is open (recording or paused) */
  private running = false;
  private paused = false;
  private timerOnly = false;
  private hasSaved = false;
  private hitGoal = false;
  private lock: any = null;
  private url = '';

  connectedCallback() {
    this.key = this.dataset.key || 'day-0';
    this.goal = Number(this.dataset.minutes || 15) * 60;
    this.innerHTML = `
      <div class="rec">
        <div class="rec-ring">
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <defs>
              <linearGradient id="rg-${this.key}" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#c084fc"/><stop offset="1" stop-color="#60a5fa"/>
              </linearGradient>
            </defs>
            <circle class="rec-track" cx="60" cy="60" r="${R}"/>
            <circle class="rec-bar" cx="60" cy="60" r="${R}" stroke="url(#rg-${this.key})"
              stroke-dasharray="${C}" stroke-dashoffset="${C}"/>
          </svg>
          <div class="rec-center">
            <div class="rec-time">${fmtTime(this.goal)}</div>
            <div class="rec-state">Ready</div>
          </div>
        </div>
        <button type="button" class="btn primary big" data-act="main">● Start recording</button>
        <button type="button" class="btn ghost" data-act="stop" hidden>■ Stop and save</button>
        <button type="button" class="btn link" data-act="timer">Use the timer only (no recording)</button>
        <p class="rec-msg" role="status"></p>
        <div class="rec-saved" hidden>
          <p class="rec-saved-label"></p>
          <audio controls preload="metadata"></audio>
        </div>
      </div>`;
    this.querySelector('[data-act="main"]')!.addEventListener('click', () => {
      if (!this.running) this.start(false);
      else if (this.paused) this.resume();
      else this.pause();
    });
    this.querySelector('[data-act="stop"]')!.addEventListener('click', () => this.stop());
    this.querySelector('[data-act="timer"]')!.addEventListener('click', () => this.start(true));
    this.loadSaved();
  }

  disconnectedCallback() {
    clearInterval(this.timer);
    this.stream?.getTracks().forEach((t) => t.stop());
    if (this.url) URL.revokeObjectURL(this.url);
  }

  private msg(text: string) {
    this.querySelector('.rec-msg')!.textContent = text;
  }

  private async loadSaved() {
    try {
      const rec = await getRecording(this.key);
      if (rec) this.showSaved(rec.blob, rec.seconds);
    } catch {
      /* no saved recording */
    }
  }

  private showSaved(blob: Blob, seconds: number) {
    this.hasSaved = true;
    if (this.url) URL.revokeObjectURL(this.url);
    this.url = URL.createObjectURL(blob);
    const box = this.querySelector<HTMLElement>('.rec-saved')!;
    box.hidden = false;
    box.querySelector('.rec-saved-label')!.textContent = `Saved recording · ${fmtTime(seconds)}`;
    box.querySelector('audio')!.src = this.url;
    this.querySelector('[data-act="main"]')!.textContent = '● Record again';
  }

  private async start(timerOnly: boolean) {
    if (this.running) return;
    if (!timerOnly && this.hasSaved && !confirm('Record again? This replaces the saved recording for this day.')) return;
    this.timerOnly = timerOnly;
    this.msg('');

    if (!timerOnly) {
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
        this.msg('This browser cannot record. Use the timer only, and record with your phone recorder.');
        return;
      }
      try {
        this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch {
        this.msg('The microphone is blocked. Allow the microphone for this site, or use the timer only.');
        return;
      }
      const mimeType = pickMime();
      this.chunks = [];
      this.media = new MediaRecorder(this.stream, mimeType ? { mimeType } : undefined);
      this.media.ondataavailable = (e) => e.data.size && this.chunks.push(e.data);
      this.media.onstop = () => this.finish();
      this.media.start(1000);
    }

    this.running = true;
    this.paused = false;
    this.hitGoal = false;
    this.banked = 0;
    this.startAt = Date.now();
    this.classList.add('is-running');
    this.classList.remove('is-goal', 'is-paused');
    this.querySelector('[data-act="main"]')!.textContent = '❚❚ Pause';
    const stopBtn = this.querySelector<HTMLElement>('[data-act="stop"]')!;
    stopBtn.textContent = timerOnly ? '■ Stop' : '■ Stop and save';
    stopBtn.hidden = false;
    this.querySelector<HTMLElement>('[data-act="timer"]')!.hidden = true;
    this.timer = window.setInterval(() => this.tick(), 250);
    this.tick();
    this.keepAwake();
  }

  private async keepAwake() {
    try {
      this.lock = await (navigator as any).wakeLock?.request('screen');
    } catch {
      /* the screen may turn off; that is fine */
    }
  }

  private pause() {
    if (!this.running || this.paused) return;
    if (this.media?.state === 'recording') this.media.pause();
    this.banked = this.elapsed();
    this.startAt = 0;
    this.paused = true;
    clearInterval(this.timer);
    this.lock?.release?.();
    this.lock = null;
    this.classList.add('is-paused');
    this.tick();
    this.querySelector('[data-act="main"]')!.textContent = '● Continue';
    this.msg(this.timerOnly ? 'Paused.' : 'Paused. Continue to add to this recording, or stop to save it.');
  }

  private resume() {
    if (!this.running || !this.paused) return;
    if (this.media?.state === 'paused') this.media.resume();
    this.startAt = Date.now();
    this.paused = false;
    this.classList.remove('is-paused');
    this.querySelector('[data-act="main"]')!.textContent = '❚❚ Pause';
    this.msg(this.hitGoal ? 'Goal reached. Stop when you finish your sentence.' : '');
    this.timer = window.setInterval(() => this.tick(), 250);
    this.tick();
    this.keepAwake();
  }

  private elapsed(): number {
    return this.banked + (this.startAt ? (Date.now() - this.startAt) / 1000 : 0);
  }

  private tick() {
    const t = this.elapsed();
    const left = this.goal - t;
    const time = this.querySelector('.rec-time')!;
    const state = this.querySelector('.rec-state')!;
    time.textContent = left > 0 ? fmtTime(left) : `+${fmtTime(-left)}`;
    state.textContent = this.paused
      ? 'Paused'
      : left > 0
        ? this.timerOnly
          ? 'Timer running'
          : 'Recording'
        : 'Goal reached';
    const bar = this.querySelector<SVGCircleElement>('.rec-bar')!;
    bar.style.strokeDashoffset = String(C * (1 - Math.min(1, t / this.goal)));
    if (left <= 0 && !this.hitGoal) {
      this.hitGoal = true;
      this.classList.add('is-goal');
      navigator.vibrate?.([200, 100, 200]);
      this.msg('Goal reached. Stop when you finish your sentence.');
    }
  }

  private stop() {
    if (!this.running) return;
    // Freeze the clock so the saved length does not include time after Stop.
    this.banked = this.elapsed();
    this.startAt = 0;
    this.running = false;
    this.paused = false;
    clearInterval(this.timer);
    this.lock?.release?.();
    this.lock = null;
    this.classList.remove('is-running', 'is-paused');
    this.querySelector('.rec-state')!.textContent = 'Stopped';
    this.querySelector<HTMLElement>('[data-act="stop"]')!.hidden = true;
    this.querySelector<HTMLElement>('[data-act="timer"]')!.hidden = false;
    this.querySelector('[data-act="main"]')!.textContent = this.hasSaved ? '● Record again' : '● Start recording';
    if (this.timerOnly) {
      this.dispatchEvent(new CustomEvent('recorded', { bubbles: true, detail: { saved: false } }));
      return;
    }
    this.media?.stop();
    this.stream?.getTracks().forEach((t) => t.stop());
  }

  private async finish() {
    const seconds = Math.round(this.elapsed());
    const blob = new Blob(this.chunks, { type: this.media?.mimeType || 'audio/webm' });
    this.chunks = [];
    this.media = null;
    this.stream = null;
    try {
      await saveRecording({ key: this.key, blob, seconds, date: dateKey() });
      navigator.storage?.persist?.();
      this.msg('Saved on this device.');
    } catch {
      this.msg('Could not save the recording (storage may be full). You can still play it now.');
    }
    this.showSaved(blob, seconds);
    this.dispatchEvent(new CustomEvent('recorded', { bubbles: true, detail: { saved: true } }));
  }
}

customElements.define('voice-recorder', VoiceRecorder);
