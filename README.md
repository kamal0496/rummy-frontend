# Rummy Scoreboard: Frontend

[![Frontend CI](https://github.com/kamal0496/rummy-frontend/actions/workflows/frontend-ci.yml/badge.svg)](https://github.com/kamal0496/rummy-frontend/actions/workflows/frontend-ci.yml)

A mobile-friendly web app for keeping score in Rummy games, built with React and Vite. It talks to the `rummy-scoreboard` backend API and supports **Points Rummy** and **Pool Rummy** (101, 201 or a custom limit).

## Features

- **Games list:** active and finished games as cards, with status and winner
- **Create a game:** choose Points, Pool 101, Pool 201 or a custom limit, and enter 2 to 12 players
- **Game page:**
  - Standings with rank, total, a progress bar toward the elimination limit, and OUT and rejoin badges
  - A round-by-round grid with totals (the round column stays pinned on small screens)
- **Add a round** in a modal: one tap per player (Winner, Drop, Mid drop, Full count, or typed points), with the same rules the backend enforces
- **Rejoin** eliminated players, **add players** before the first round, **complete** a game (pick the winner when tied), **cancel** a game, and **undo the last round**
- **Live updates:** the game page refreshes every 5 seconds while a game is active, pauses while the tab is hidden, and warns you if the game changed while you were entering a round
- Keeps the phone screen awake during a game (where the browser allows it)
- Loading placeholders, friendly error messages, and a crash screen instead of a blank page

## Tech stack

| Area | Technology |
|---|---|
| UI | React (JavaScript) |
| Build tool | Vite |
| Routing | React Router |
| HTTP | Fetch API |
| Styling | Plain CSS (mobile-first) |
| Linting | ESLint |
| CI/CD | GitHub Actions |
| Hosting | Render (static site) |

## Getting started (local)

**You need:** Node.js 22 and the backend running at `http://localhost:8080` (see the backend repository).

```bash
npm ci            # install the exact versions from package-lock.json
npm run dev       # start the dev server at http://localhost:5173
```

To try it on your phone, run `npm run dev -- --host` and open `http://<your-computer-ip>:5173`.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Make the production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Check the code with ESLint |

## How it talks to the backend

The app always calls **relative addresses** such as `/api/games`, so it never needs to know the backend's address.

- **In development**, the Vite dev server forwards `/api` to `http://localhost:8080` (see `vite.config.js`), so no CORS setup is needed.
- **In production**, the Render static site forwards `/api/*` to the backend (see Deployment). The browser only ever sees one address.

## How the data flows

- Every page loads data through a small hook, `useAsyncData`, which handles loading, errors, background refresh and cancellation.
- Writes that return a scoreboard (add round, rejoin, undo) put the server's answer straight into the page. Other writes refetch the scoreboard.
- A request counter makes sure a slow background refresh can never overwrite newer data.
- The server owns all game logic (totals, eliminations, winners). The app only sends actions and shows the result.

## Project structure

```
src/
  api/          fetch wrapper and one function per backend endpoint
  hooks/        useAsyncData, useScoreboard, useGames, useWakeLock, useDocumentTitle
  pages/        GamesListPage, CreateGamePage, GamePage, NotFoundPage
  components/   standings, rounds grid, modals, forms, shared pieces
  utils/        constants, formatting, scoreboard and form helpers
  styles/       global.css
.github/workflows/frontend-ci.yml
```

## CI/CD

The workflow in `.github/workflows/frontend-ci.yml` runs on every push and pull request to `main`:

1. **Lint and build:** installs the libraries (`npm ci`), runs ESLint and makes the production build.
2. **Deploy to Render** (pushes to `main` only, and only if step 1 passed): calls the site's deploy hook with the exact commit that was tested.

The deploy hook URL is stored as the GitHub Actions secret `RENDER_DEPLOY_HOOK`. It is never committed to the repository.

## Deployment (Render static site)

Create a **Static Site** on Render from this repository:

| Setting | Value |
|---|---|
| Build command | `npm ci && npm run build` |
| Publish directory | `dist` |
| Auto-deploy | Off (the pipeline deploys) |

Then add these two rules under **Redirects/Rewrites**, **in this order**, and make sure both are of type **Rewrite**:

| # | Type | Source | Destination |
|---|---|---|---|
| 1 | Rewrite | `/api/*` | `https://<your-backend>.onrender.com/api/*` |
| 2 | Rewrite | `/*` | `/index.html` |

## Troubleshooting

| Problem | Cause and fix |
|---|---|
| "Cannot reach the server" or a CORS error in the browser console | The `/api/*` rule is a *Redirect*. It must be a *Rewrite*, otherwise the browser calls the backend directly. |
| Refreshing a page like `/games/5` gives a 404 | The `/*` to `/index.html` rewrite is missing, or it sits above the `/api/*` rule. |
| The first page load is slow or shows an error banner | The free backend was asleep (about a minute to wake). Wait and press **Try again**. |
| CI fails on an import that works on Windows | Linux treats file names as case-sensitive. Make the import match the exact file name. |

## Roadmap

- A per-game secret key, so other people can't open or score your games
- Automated tests with Vitest
- Dark mode