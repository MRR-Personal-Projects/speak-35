// "Listen" buttons: the browser reads the text out loud.

export function say(text: string): void {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/_{2,}/g, 'blank'));
  u.lang = 'en-US';
  u.rate = 0.9;
  speechSynthesis.speak(u);
}

export function initListenButtons(): void {
  if (!('speechSynthesis' in window)) {
    document.documentElement.classList.add('no-speech');
    return;
  }
  document.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-listen]');
    if (btn) say(btn.dataset.listen || '');
  });
}
