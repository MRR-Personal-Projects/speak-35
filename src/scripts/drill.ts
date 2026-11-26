// <sentence-drill> — shows one sentence at a time. You tap after each time you say it.
//   data-items   JSON list of { text, hint? }
//   data-reps    how many times to say each sentence (default 5)
//   data-hide    hide the sentence from this repetition on (default 4; 1 = always hidden)
//   data-key     where progress is saved
import { load, update } from './store';
import { say } from './speak';

interface Item {
  text: string;
  hint?: string;
}

class SentenceDrill extends HTMLElement {
  private items: Item[] = [];
  private reps = 5;
  private hideFrom = 4;
  private key = '';
  private counts: number[] = [];
  private index = 0;
  private peek = false;

  connectedCallback() {
    this.items = JSON.parse(this.dataset.items || '[]');
    this.reps = Number(this.dataset.reps || 5);
    this.hideFrom = Number(this.dataset.hide || 4);
    this.key = this.dataset.key || '';
    const saved = load().reps[this.key] || [];
    this.counts = this.items.map((_, i) => Math.min(saved[i] || 0, this.reps));
    const first = this.counts.findIndex((c) => c < this.reps);
    this.index = first === -1 ? this.items.length : first;

    this.innerHTML = `
      <div class="drill">
        <div class="drill-body">
          <div class="drill-top">
            <span class="drill-pos"></span>
            <span class="drill-dots" aria-hidden="true"></span>
          </div>
          <p class="drill-hint"></p>
          <p class="drill-text"></p>
          <p class="drill-mode"></p>
          <button type="button" class="btn primary big" data-act="said"></button>
          <div class="drill-tools">
            <button type="button" class="btn ghost small" data-act="prev">← Back</button>
            <button type="button" class="btn ghost small listen-btn" data-act="listen">🔊 Listen</button>
            <button type="button" class="btn ghost small" data-act="peek">Show</button>
            <button type="button" class="btn ghost small" data-act="skip">Skip →</button>
          </div>
        </div>
        <div class="drill-done" hidden>
          <div class="check-badge">✓</div>
          <p><b>Drill done.</b> Go to the next step.</p>
          <button type="button" class="btn ghost small" data-act="again">Do it again</button>
        </div>
      </div>`;

    this.addEventListener('click', (e) => {
      const act = (e.target as HTMLElement).closest<HTMLElement>('[data-act]')?.dataset.act;
      if (!act) return;
      if (act === 'said') this.said();
      if (act === 'listen') say(this.items[this.index]?.text || '');
      if (act === 'peek') {
        this.peek = !this.peek;
        this.paint();
      }
      if (act === 'prev' && this.index > 0) this.go(this.index - 1);
      if (act === 'skip') this.go(this.index + 1);
      if (act === 'again') {
        this.counts = this.items.map(() => 0);
        this.persist();
        this.go(0);
      }
    });
    this.paint();
  }

  private persist() {
    update((s) => (s.reps[this.key] = this.counts));
  }

  private go(i: number) {
    this.index = Math.max(0, Math.min(i, this.items.length));
    this.peek = false;
    this.paint();
  }

  private said() {
    if (this.index >= this.items.length) return;
    this.counts[this.index] = Math.min(this.reps, this.counts[this.index] + 1);
    this.peek = false;
    this.persist();
    navigator.vibrate?.(15);
    if (this.counts[this.index] >= this.reps) {
      const next = this.counts.findIndex((c, i) => i > this.index && c < this.reps);
      const any = this.counts.findIndex((c) => c < this.reps);
      this.index = next !== -1 ? next : any !== -1 ? any : this.items.length;
      if (this.index >= this.items.length) this.dispatchEvent(new CustomEvent('complete', { bubbles: true }));
    }
    this.paint();
  }

  private paint() {
    const body = this.querySelector<HTMLElement>('.drill-body')!;
    const done = this.querySelector<HTMLElement>('.drill-done')!;
    const finished = this.index >= this.items.length;
    body.hidden = finished;
    done.hidden = !finished;
    if (finished) return;

    const item = this.items[this.index];
    const count = this.counts[this.index];
    const turn = Math.min(count + 1, this.reps); // which repetition comes next
    const fromMemory = turn >= this.hideFrom && count < this.reps;
    const hidden = fromMemory && !this.peek;

    this.querySelector('.drill-pos')!.textContent = `Sentence ${this.index + 1} of ${this.items.length}`;
    this.querySelector('.drill-dots')!.innerHTML =
      this.reps > 1
        ? Array.from({ length: this.reps }, (_, i) => `<i class="${i < count ? 'on' : ''}"></i>`).join('')
        : '';
    const hint = this.querySelector<HTMLElement>('.drill-hint')!;
    hint.textContent = item.hint || '';
    hint.hidden = !item.hint;

    const text = this.querySelector<HTMLElement>('.drill-text')!;
    text.textContent = item.text;
    text.classList.toggle('is-hidden', hidden);

    const mode = this.querySelector('.drill-mode')!;
    if (count >= this.reps) mode.textContent = 'Done. Tap Skip for the next sentence.';
    else if (fromMemory) mode.textContent = 'Look away. Say it from memory, at normal speed.';
    else mode.textContent = 'Look at the sentence. Say it slowly and clearly.';

    const said = this.querySelector<HTMLButtonElement>('[data-act="said"]')!;
    said.textContent = this.reps > 1 ? `I said it  ·  ${turn} of ${this.reps}` : 'I said it';
    said.disabled = count >= this.reps;

    const peek = this.querySelector<HTMLElement>('[data-act="peek"]')!;
    peek.hidden = !fromMemory;
    peek.textContent = this.peek ? 'Hide' : 'Show';
    this.querySelector<HTMLButtonElement>('[data-act="prev"]')!.disabled = this.index === 0;
  }
}

customElements.define('sentence-drill', SentenceDrill);
