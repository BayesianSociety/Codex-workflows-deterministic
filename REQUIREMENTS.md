# Bug Busters Requirements

## Overview
- Single-screen browser game titled "Bug Busters" where the player hunts a moving bug.
- Player clicks the moving bug to gain points within a single 20-second round.
- At 20 seconds the game stops automatically, and a final score summary appears.
- Optional leaderboard hooks into the backend to show top-10 scores stored in memory.

## Functional Requirements
1. Game area renders exactly one bug that moves randomly and can be clicked for points.
2. Score counter updates immediately after each successful click.
3. A visible timer counts down from 20 seconds and triggers the end-of-game state.
4. When the game ends, freeze gameplay, show the final score, and allow optional score submission to the backend.
5. Backend exposes GET `/health`, GET `/scores`, and POST `/scores` endpoints backed by in-memory storage that trims to the top 10 scores.
6. UI layout includes game area, controls, timer/score display, and an optional leaderboard section, all on one page.

## Deliverable Constraints
- Keep all implementation files in the folders specified per role (plan/overview.md, design/, frontend/, backend/, testing/).
- Framework-free, beginner-friendly HTML/CSS/JS and Express server code only.
- All data persists in memory; do not introduce external databases.
- Files should stay concise, readable, and clearly organized.
- Document validation rules for POST `/scores` within backend/README.md and keep leaderboard optional on the frontend.
