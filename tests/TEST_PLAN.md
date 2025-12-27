# Bug Busters Test Plan

## Overview
- Verify the single-screen Bug Busters experience meets gameplay, backend, and leaderboard requirements before each release.
- Focus areas: 20-second round loop, live score/timer UI, backend routes (`/health`, `/scores`, `POST /scores`), and the optional leaderboard surface in the frontend.

## Test Environment
- Run the Express backend locally (default port 4000) with in-memory state; restart between suites to reset scores.
- Launch the static frontend via any local web server (e.g., `npm run serve` or `npx http-server frontend`) pointing to the backend origin for leaderboard fetches.
- Use keyboard + mouse input on a desktop browser to validate accessibility cues and gameplay responsiveness.

## Manual checks
- **GET `/health`** returns HTTP 200 plus a JSON body shaped like `{ "status": "ok" }`; fail if status differs or response omits the `status` field.
- **GET `/scores`** returns HTTP 200 and a JSON object containing a `scores` array sorted descending by `score`, trimming to the top 10 entries even after more than 10 submissions.
- **POST `/scores`** enforces validation: a valid payload such as `{ "name": "Ace", "score": 17 }` should return 201 and persist the rounded score, while invalid cases like blank names, >50-char names, non-numeric scores, or negative values must yield HTTP 400 with an `error` message.
- **Frontend leaderboard fetch**: from the leaderboard panel, confirm the UI issues a GET `/scores`, handles empty states, and renders up to 10 ranked items in descending order when the backend responds.

## Gameplay + UI sequencing
- Confirm the layout shows the arena, controls, timer/score HUD, and leaderboard simultaneously without scroll.
- Start a round: bug moves unpredictably and remains clickable; each click increments the visible score immediately.
- Timer counts down from 20 seconds; when it reaches zero, bug stops, the overlay summary appears, submit controls unlock, and no further score increments occur.
- Submit at least one score post-round and ensure the leaderboard updates accordingly without duplicating entries.

## Accessibility & polish
- Tab through controls (start/pause, name input, submit) ensuring clear focus indicators and no keyboard traps.
- Verify timer/score text meets contrast expectations against the background; leaderboard status messages announce loading/error states via `role="status"`.
- Resize the viewport to confirm elements stay readable and the leaderboard list remains accessible when empty or populated.

## Scripted checks
- Run `tests/test.sh` while the backend is online; it exercises `/health`, `/scores`, and `POST /scores` and exits non-zero on any HTTP mismatch.
- After the script, optionally re-run GET `/scores` manually to confirm scores were trimmed to the top 10 and sorted properly for exploratory validation.
