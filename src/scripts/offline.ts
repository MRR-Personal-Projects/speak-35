// Makes the app work offline after the first visit.
import { base } from './store';
import { TOTAL } from './store';

const CACHE = 'speak35-v1';

async function precache() {
  const b = base();
  const pages = [b, `${b}days/`, `${b}progress/`, `${b}baseline/`];
  for (let n = 1; n <= TOTAL; n++) pages.push(`${b}day/${n}/`);
  const cache = await caches.open(CACHE);

  // Files this page already loaded (CSS, JS, fonts, icons).
  const assets = new Set<string>();
  for (const e of performance.getEntriesByType('resource')) {
    if (e.name.startsWith(location.origin)) assets.add(e.name);
  }

  // Each kind of page has its own script. Find them in the HTML.
  for (const p of [b, `${b}days/`, `${b}progress/`, `${b}baseline/`, `${b}day/1/`, `${b}day/7/`]) {
    try {
      const html = await (await fetch(p)).text();
      for (const m of html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g)) {
        assets.add(new URL(m[1], location.origin + p).href);
      }
    } catch {
      /* offline right now */
    }
  }

  await Promise.allSettled([...pages, ...assets].map((u) => cache.add(u)));
}

export function initOffline() {
  if (!('serviceWorker' in navigator) || !('caches' in window)) return;
  window.addEventListener('load', async () => {
    try {
      await navigator.serviceWorker.register(`${base()}sw.js`, { scope: base() });
      if (!sessionStorage.getItem('speak35-cached')) {
        sessionStorage.setItem('speak35-cached', '1');
        await precache();
      }
    } catch {
      /* offline mode is optional */
    }
  });
}
