# Bug Busters Agent Tasks

## Project Manager
- Produce `plan/overview.md` that restates these requirements and maps dependencies between roles.
- Ensure plan reflects single-screen, 20-second Bug Busters experience and that each role’s deliverables support the full workflow.

## Designer
- Create `design/ui-spec.md` describing layout, colors, typography, control interactions, timer, score display, and leaderboard section.
- Deliver `design/wireframe.png` that illustrates the single-screen arrangement for game area, controls, timer/score block, and optional leaderboard.
- Coordinate with PM to keep assets framework-free and accessible for beginners.

## Frontend Developer
- Build `frontend/index.html`, `frontend/styles.css`, and `frontend/game.js` implementing the designer spec.
- Render a moving bug that can be clicked for points, update score live, and stop gameplay at 20 seconds showing the final score.
- Provide optional leaderboard hooks that can call backend endpoints if they are available.
- Keep code readable, organized, and free of framework dependencies.

## Backend Developer
- Implement `backend/server.js` with Express providing GET `/health`, GET `/scores`, and POST `/scores` routes.
- Document usage, validation, and in-memory top-10 score trimming behavior in `backend/README.md`.
- Ensure API is simple for the frontend and tester to invoke without extra setup.

## Tester
- Author `testing/test-plan.md` covering UI interactions, timer completion state, leaderboard behavior, and API routes.
- Write `testing/check_routes.sh` that pings `/health` and `/scores`, and verifies POST `/scores` works with validation and top-10 trimming.
- Coordinate timing with backend readiness and frontend builds so the tests accurately reflect the current functionality.
