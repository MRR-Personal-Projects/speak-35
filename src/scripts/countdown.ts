// <count-down data-minutes="5"> — a simple start / pause timer.
import { fmtTime } from './store';

class CountDown extends HTMLElement {
  private left = 0;
  private total = 0;
  private timer: number | undefined;
  private endAt = 0;

  connectedCallback() {
    this.total = Number(this.dataset.minutes || 5) * 60;
    this.left = this.total;
    this.innerHTML = `
      <div class="timer">
        <div class="timer-time" aria-live="off"></div>
        <div class="timer-actions">
          <button type="button" class="btn primary" data-act="toggle">Start timer</button>
          <button type="button" class="btn ghost" data-act="reset">Reset</button>
        </div>
      </div>`;
    this.querySelector('[data-act="toggle"]')!.addEventListener('click', () => this.toggle());
    this.querySelector('[data-act="reset"]')!.addEventListener('click', () => this.reset());
    this.paint();
  }

  disconnectedCallback() {
    clearInterval(this.timer);
  }

  private toggle() {
    if (this.timer) return this.pause();
    if (this.left <= 0) this.left = this.total;
    this.endAt = Date.now() + this.left * 1000;
    this.timer = window.setInterval(() => this.tick(), 250);
    this.paint();
  }

  private pause() {
    clearInterval(this.timer);
    this.timer = undefined;
    this.paint();
  }

  private reset() {
    this.pause();
    this.left = this.total;
    this.classList.remove('is-over');
    this.paint();
  }

  private tick() {
    this.left = Math.max(0, (this.endAt - Date.now()) / 1000);
    if (this.left <= 0) {
      this.pause();
      this.classList.add('is-over');
      navigator.vibrate?.([200, 100, 200]);
    }
    this.paint();
  }

  private paint() {
    this.querySelector('.timer-time')!.textContent = this.left <= 0 ? 'Time is up' : fmtTime(this.left);
    const btn = this.querySelector('[data-act="toggle"]')!;
    btn.textContent = this.timer ? 'Pause' : this.left < this.total && this.left > 0 ? 'Continue' : 'Start timer';
  }
}

customElements.define('count-down', CountDown);
