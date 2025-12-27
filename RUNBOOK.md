# Bug Busters Release Runbook

## Scope
Release guidance for the single-screen Bug Busters experience delivered across the frontend (`frontend/`), backend (`backend/`), and verification assets (`tests/`). Follow this when preparing a build, validating functionality, and responding to incidents.

## System Overview
- **Frontend**: Static HTML/CSS/JS bundle (`frontend/index.html`, `styles.css`, `game.js`). Implements the 20-second hunt loop, score/timer HUD, overlay, accessibility announcers, and optional leaderboard hooks. Requires any static file server.
- **Backend**: Express service (`backend/server.js`) providing `GET /health`, `GET /scores`, and `POST /scores`. Stores scores in-memory, trims to top 10, enforces name (≤50 chars) and score (non-negative number) validation.
- **Tests**: Automated smoke script `tests/test.sh` plus manual coverage documented in `tests/TEST_PLAN.md` for gameplay, accessibility, and API behavior.
- **Design/Requirements**: Reference `REQUIREMENTS.md` and `design/design_spec.md` for UX/feature expectations (single screen, 20-second round, optional leaderboard).

## Prerequisites
- Node.js 18+ (Express backend) and npm.
- Curl + bash (for the smoke test script).
- Static server tool such as `npx http-server` (frontend). Any host must proxy `/health` and `/scores` to the backend origin so leaderboard calls succeed.

## Environment Setup
1. **Backend**
   ```bash
   cd backend
   npm install
   PORT=4000 npm start
   ```
   Logs: `Bug Busters backend running on port <PORT>`.
2. **Frontend**
   ```bash
   cd frontend
   npx http-server -P http://localhost:4000?
   # or use any static hosting that proxies /health and /scores
   ```
   Open the served URL in a desktop browser.

## Release Procedure
1. Sync to the target revision; confirm `.pipeline_plan.json` and `.pipeline_manifest.json` remain untouched.
2. Install backend dependencies and start the server with the desired `PORT` (default 4000). Ensure environment variables for hosting (e.g., reverse proxies) forward `/scores` and `/health` to the backend port.
3. Serve the frontend bundle from the same origin when possible; if hosting separately, configure CORS (backend already allows any local origin) and proxy leaderboard routes.
4. Run automated verification (`tests/test.sh`) with the backend online (see Verification section). Fix any failures before proceeding.
5. Perform manual smoke checks in a desktop browser:
   - Start a round, confirm the bug wanders, timer counts down from 20s, and clicking increments the score immediately.
   - Let the timer expire; ensure gameplay freezes, overlay summary appears, submit controls enable, and the score stops changing.
   - Submit a score with a short name and verify leaderboard refresh; refresh leaderboard again to confirm idempotency.
   - Test invalid submissions (blank name, negative score via API client) to see HTTP 400 responses.
6. Capture release notes highlighting gameplay/leaderboard readiness and remind stakeholders the leaderboard resets on backend restarts.

## Verification Checklist
### Automated
```bash
PORT=4000 BASE_URL=http://localhost:4000 ./tests/test.sh
```
- Confirms `/health` → 200, `/scores` → 200, `POST /scores` → 201 (and trims scores array).
### Manual (per `tests/TEST_PLAN.md`)
- Layout shows arena, controls, timer/score HUD, leaderboard without scrolling.
- Bug moves unpredictably; clicks increment score; timer stops exactly at 20s and prevents further scoring.
- Overlay text reflects final score; restart button clears state.
- Leaderboard empty state, populated state, refresh button behavior, and API validation error surfaces.
- Accessibility: focus order through controls, `aria-live` announcements for timer/score, `role="status"` messages for leaderboard errors.

## Monitoring & Alerts
- **Health**: `GET /health` readiness probe. Integrate with uptime monitors hitting backend origin.
- **Score service**: `GET /scores` should return HTTP 200 with up to 10 sorted entries; unexpected HTTP 500s typically indicate malformed payloads or runtime crashes.
- **Logs**: Backend logs via stdout. Watch for repeated 400 errors (client misuse) vs unexpected stack traces (restart service and investigate).
- **State**: Scores live in memory only. Planned restarts require communicating leaderboard resets to users/testers.

## Troubleshooting
- **Leaderboard empty or stale**: Confirm frontend origin can reach backend `/scores`. Use browser devtools network tab; CORS is permissive, so failures usually stem from proxy misconfiguration. Restart backend to clear stuck state.
- **POST /scores rejected**: Validate JSON payload meets name/score rules. Use `curl -X POST -H 'Content-Type: application/json' -d '{"name":"Ace","score":12}' http://localhost:4000/scores`.
- **Timer/bug issues**: Hard refresh the frontend to clear cached JS; ensure only one game tab is open. If gameplay still fails, inspect `frontend/game.js` for recent changes before releasing.
- **Backend crash**: Restart `npm start`; if crashes persist, run `node backend/server.js` manually to view stack traces, fix, rerun tests.

## Rollback/Recovery
- Because the system is stateless apart from in-memory scores, rollback is simply redeploying the previous known-good commit of both frontend assets and backend server.
- Communicate that leaderboard entries from the failed deployment window are lost once the process restarts.

## Ownership & References
- Requirements: `REQUIREMENTS.md`
- Backend contract: `backend/README.md`
- Gameplay/detail spec: `design/design_spec.md`
- Testing guidance: `tests/TEST_PLAN.md`
- Automation: `tests/test.sh`
