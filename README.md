# Speak 35

A 35-day spoken English plan as a small web app. One grammar point a day, said out loud.

- **Today** — opens on your current lesson and walks you through 5 steps: rule, drill, swap drill, speak (with recording), listen back.
- **All days** — the full plan in 5 weeks.
- **Progress** — streak, days done, and all your recordings. Compare Day 0 with Day 35.

Progress and recordings are saved **only in your browser, on your device**. There is no login and no server.

## Run it on your computer

You need Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open the address shown in the terminal (usually http://localhost:4321).

## Put it on GitHub Pages

1. Create a new, empty repository on GitHub (for example `speak-35`).
2. In this folder, run:

   ```bash
   git init
   git add .
   git commit -m "Speak 35"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/speak-35.git
   git push -u origin main
   ```

3. On GitHub, open the repository → **Settings** → **Pages** → under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Open the **Actions** tab. When the "Deploy to GitHub Pages" run is green, your app is live at
   `https://YOUR-USERNAME.github.io/speak-35/`.

Every push to `main` deploys again. You do not need to set the site address anywhere — the workflow does it.

## Use it on your phone

Open the site on your phone, then:

- **Android (Chrome):** menu → **Add to Home screen**.
- **iPhone (Safari):** Share → **Add to Home Screen**.

After the first visit the app also works offline.

Recording needs the microphone. The browser asks for permission the first time. Keep the screen on while you record.

## Good to know

- Recordings stay in the browser's storage for this site. If you clear the browser data, or switch to another phone or browser, they are gone. Use **Progress → Download** to keep the ones you want (at least Day 0 and Day 35).
- If you miss a day, nothing is skipped. The app always shows the first lesson you have not finished.

## Change the lessons

All 35 days are in one file: `src/data/lessons.ts`. Edit the rule, the sentences, the swap patterns, or the topic there.

## Project layout

```
src/data/lessons.ts      the 35 lessons
src/pages/               Today, All days, Progress, Day 0, and day/[n]
src/scripts/             drill, timer, counter, recorder, saved progress
src/styles/global.css    the design
public/                  icons and the offline worker
.github/workflows/       GitHub Pages deploy
```
