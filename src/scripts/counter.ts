// <tap-counter data-day="1" data-goal="10"> — tap each time you use today's grammar.
import { load, update } from './store';

class TapCounter extends HTMLElement {
  connectedCallback() {
    const day = this.dataset.day || '0';
    const goal = Number(this.dataset.goal || 10);
    this.innerHTML = `
      <div class="counter">
        <button type="button" class="counter-btn" aria-label="Add one">+1</button>
        <div class="counter-info">
          <div class="counter-num"><b></b><span> / ${goal}</span></div>
          <div class="counter-label">Tap each time you use today's grammar</div>
        </div>
        <button type="button" class="btn ghost small" data-act="undo">Undo</button>
      </div>`;
    const num = this.querySelector('b')!;
    const paint = () => {
      const n = load().uses[day] || 0;
      num.textContent = String(n);
      this.classList.toggle('is-goal', n >= goal);
    };
    this.querySelector('.counter-btn')!.addEventListener('click', () => {
      update((s) => (s.uses[day] = (s.uses[day] || 0) + 1));
      navigator.vibrate?.(15);
      paint();
    });
    this.querySelector('[data-act="undo"]')!.addEventListener('click', () => {
      update((s) => (s.uses[day] = Math.max(0, (s.uses[day] || 0) - 1)));
      paint();
    });
    paint();
  }
}

customElements.define('tap-counter', TapCounter);
