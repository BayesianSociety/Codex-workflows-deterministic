# Bug Busters
Single-screen reflex game where players chase a single moving bug for one 20-second round, then optionally submit their score to an in-memory leaderboard. The repository contains the full workflow delivered by multiple agents: UX guidance in `design/`, a framework-free frontend in `frontend/`, an Express API in `backend/`, and verification assets in `tests/`.

## Repository Layout
- `frontend/` – `index.html`, `styles.css`, and `game.js` implement the timer, bug logic, overlay, accessibility helpers, and leaderboard hooks exactly as described in `design/design_spec.md`.
- `backend/` – Express server (`server.js`) and usage notes (`README.md`) exposing `/health`, `/scores`, and `POST /scores` with validation plus in-memory top-10 trimming.
- `design/` – Specification and wireframe that lock in the single-screen layout, palette, typography, controls, and responsive behavior.
- `tests/` – Automated smoke script (`test.sh`) plus `TEST_PLAN.md` that enumerates the manual checks for gameplay, accessibility, and API behavior.

## Getting Started
### 1. Run the backend
```bash
cd backend
npm install
PORT=4000 npm start   # change PORT as needed
```
The server logs `Bug Busters backend running on port <PORT>` when ready.

### 2. Serve the frontend
Any static server works because the frontend is plain HTML/CSS/JS. The leaderboard fetches `/scores` relative to the page origin, so proxy unmatched requests to the backend port if you host the assets elsewhere:
```bash
cd frontend
npx http-server -P http://localhost:4000?
```
Alternatively, configure your preferred static server/proxy so `/scores` and `/health` forward to the backend.

### 3. Play the game
1. Load the frontend in a modern desktop browser.
2. Click **Start Hunt** (or press Enter/Space while the bug is focused).
3. Chase the glowing bug for 20 seconds; every click increments the live score counter.
4. When the timer hits zero the bug freezes, the overlay announces the result, and the **Submit Score** buttons unlock (disabled if you caught zero bugs).
5. Enter a name (24-character UI limit) and submit to post to the leaderboard. The UI fetches fresh standings via `GET /scores` after a successful submission and whenever **Refresh leaderboard** is pressed.

## Backend API
- `GET /health` → `{ "status": "ok" }` for readiness checks.
- `GET /scores` → `{ "scores": [{ "name": "Player", "score": 10 }, ...] }`, sorted descending and trimmed to the top 10 entries that currently reside in memory.
- `POST /scores` → accepts `{ "name": "Player", "score": 12 }` (name must be a non-empty string ≤ 50 chars, score must be a non-negative number). Payloads are trimmed/rounded before storage; invalid data returns HTTP 400 with `{ "error": "<message>" }`. Successful submissions respond with HTTP 201 and the refreshed leaderboard array.

Scores live only for the current process lifetime—restart the server to reset the board.

## Frontend Notes
- `game.js` orchestrates a 20-second `ROUND_DURATION`, random bug motion (new position every 0.8‑1.2s), keyboard/mouse interactions, live score/timer updates, and the final overlay tied to `aria-live` announcers for accessibility.
- `styles.css` mirrors the palette, typography, and responsive layout in the design spec: centered 960px shell, card-style HUD, square arena with crosshair cursor, optional leaderboard card that stacks below 900px widths, and focus-visible rings on all interactive elements.
- Leaderboard data is optional—if requests fail, messaging in `role="status"` placeholders communicates the issue and the list hides gracefully.

## Testing
- Automated smoke check: with the backend running, execute `tests/test.sh`. It pings `/health`, `/scores`, and performs a `POST /scores`, exiting non-zero on any HTTP mismatch.
- Manual coverage: follow `tests/TEST_PLAN.md` to validate gameplay flow (timer stops at 20s, score freeze, overlay state), leaderboard empty & populated states, API validation failures, and accessibility cues (focus rings, `aria-live` announcements, keyboard play).

## Development Tips
- Keep the frontend static bundle framework-free; editing `frontend/index.html` + `styles.css` is sufficient for layout tweaks.
- When iterating on backend validation rules, update `backend/README.md` alongside `server.js` so the contract remains in sync.
- Because the leaderboard relies on in-memory storage, coordinate restarts between play sessions or scripted testing to avoid stale data.

Happy bug hunting!
