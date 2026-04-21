# CIS 2347 Exam 2 Study App

Local browser-based study app for CIS 2347 Exam 2 built with React, TypeScript, Vite, Tailwind CSS, and `localStorage`.

## What is included

- Dashboard with weak-area alerts and chapter progress
- Study mode for Chapters 6, 7, 8, 9, and 11
- Foundations repair modules for Exam 1 gaps
- Real flip-card flashcards
- Quiz mode with explanations and missed-question review
- Subnetting drill mode with timed practice
- Compare mode for the major exam distinctions
- Explanation lab with weak answers, strong answers, and rubrics
- Notes mode with local autosave
- Timed exam mode
- Embedded chapter PDF companions and repair PDFs inside the study pages
- NotebookLM companion links on chapter and repair study packs
- Two real mini-games:
  - `Network Maze` (Pac-Man style, now with concept objectives and debriefs)
  - `CIDR Flight` (Flappy-style answer gates with study-mode explanations)

## Project structure

```text
materials/
  README.md
  exam2-review-topics.txt
  chapter-slides-and-notes/
src/
  components/
  data/
  games/
    flappy/
    pacman/
  lib/
  pages/
  App.tsx
  main.tsx
public/
  materials/
.github/
  workflows/
    deploy-pages.yml
```

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Open the local Vite URL shown in the terminal.

## Build check

```bash
npm run build
```

## GitHub Pages

This repo is already configured for GitHub Pages deployment:

- Vite uses a relative `base`, so asset paths work on GitHub project pages
- Routing uses `HashRouter`, so direct deep links do not 404 on Pages
- A deployment workflow is included at `.github/workflows/deploy-pages.yml`

### First-time setup

1. Push this repository to GitHub.
2. Open the GitHub repo in your browser.
3. Go to `Settings` -> `Pages`.
4. Under `Build and deployment`, set `Source` to `GitHub Actions`.
5. Make sure your default branch is `main`.
6. Push any commit to `main` or run the Pages workflow manually from the `Actions` tab.

### What gets published

- GitHub Actions runs `npm ci`
- Then it runs `npm run build`
- Then it uploads the `dist/` output to GitHub Pages

### Expected live URL

For this repo, the Pages URL should be:

```text
https://aoadenus.github.io/Network-Infrastructure-Study-App/
```

Because the app uses `HashRouter`, in-app routes will look like this:

```text
https://aoadenus.github.io/Network-Infrastructure-Study-App/#/study/ch6
```

### If the site does not update

1. Open the `Actions` tab and confirm the latest `Deploy to GitHub Pages` run succeeded.
2. Go back to `Settings` -> `Pages` and confirm it still says `GitHub Actions`.
3. Hard refresh the browser.
4. If needed, open the site in an incognito window to bypass a cached asset.

### If PDFs do not show inline

- The chapter and repair PDFs are published from `public/materials/`
- If a browser blocks embedded PDF viewing, the app also provides an `Open PDF` button
- On GitHub Pages, those files are served as static assets alongside the app

## Controls

### Network Maze

- Move with `Arrow keys` or `WASD`
- Press `Space` to pause or resume
- Ordered rounds teach sequences like design phases and risk assessment steps
- Each completed round shows a debrief and a link back to the related study page

### CIDR Flight

- Click the canvas or press `Space` to flap
- Press `P` or use the pause button to pause
- `Study` mode pauses after each gate and explains the answer
- `Arcade` mode keeps the run moving for fast recall practice

## Data and persistence

- All app progress is stored in browser `localStorage`
- No backend, auth, cloud sync, or database
- Structured study content lives in `src/data/`
- Embedded study PDFs live in `public/materials/`
- Raw course files can stay in `materials/` or the repo root
- NotebookLM is linked as an external companion, not embedded as source content

## Notes

- The app is desktop-first but responsive enough to use in a smaller browser window
- The games are lightweight canvas implementations with no external game engine
- The NotebookLM link used in the app points to the notebook URL you provided
