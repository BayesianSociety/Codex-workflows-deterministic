# Bug Busters Test Strategy

## Manual + Exploratory Coverage (Tester -> testing/test-plan.md)
- Verify the UI lays out the game area, controls, timer, score, and leaderboard on a single screen per spec.
- Confirm the bug moves randomly, remains clickable, and increments the live score instantly.
- Start a 20-second round, ensure timer countdown is visible, and that gameplay locks with final score when the timer hits zero.
- Submit a score if the backend is running; verify leaderboard updates without exceeding top 10 entries.
- Exercise basic accessibility: keyboard focus on controls, visible timer/score, readable colors/typography per designer spec.

## Scripted Checks (Tester -> testing/check_routes.sh)
1. `curl http://localhost:<port>/health` returns HTTP 200 with a short status payload.
2. `curl http://localhost:<port>/scores` returns HTTP 200 and a JSON list (possibly empty) of scores.
3. `curl -X POST http://localhost:<port>/scores` with a valid JSON body stores the score in memory, enforces validation rules, and ensures subsequent GET `/scores` reflects top-10 trimming.
4. Script should clearly exit non-zero on failure so CI can catch regressions.

## Dependencies
- Frontend depends on designer assets and backend availability for optional leaderboard UI hooks.
- Backend must be running locally before scripted route checks.
- Tester coordinates with frontend/backend to learn accepted payloads and score schema prior to scripting.
