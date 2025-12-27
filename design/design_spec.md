# Bug Busters UI Specification

## 1. Experience Goals
- Deliver a playful, single-screen browser game that works on desktop/laptop resolutions (min 1024px wide) without scrolling.
- Reinforce the “bug hunt” theme with lively colors, rounded cards, and a high-contrast game area.
- Keep controls minimal and obvious for beginners: one primary action (Start/Restart) plus an optional Submit Score button after the round.

## 2. Layout Structure
```
| Header (title + short instructions)                                   |
| --------------------------------------------------------------------- |
| Upper status row: Timer (left) | Score (center) | Start/Restart + Submit |
| Main content row:                                                   |
|   Left: Game Arena (square, 520x520 px max, responsive)              |
|   Right: Leaderboard card (optional, 260 px min width)               |
| Footer hint: keyboard/assistive cues + attribution                   |
```
- The layout uses a max-width 960px centered container with 24px padding.
- Status row items align with flexbox, stacking vertically below 640px.
- Leaderboard collapses below 900px: it moves under the game arena with full-width cards so everything remains on one screen height-wise.

## 3. Color Palette
- Background: `#f5f7fb` light neutral to reduce eye strain.
- Card/arena background: `#ffffff` with 8px shadow `rgba(0,0,0,0.08)` for separation.
- Accent color: `#ff6b35` (Start button, active bug glow) for energy.
- Secondary accent: `#3d5af1` (timer border, Submit button) for contrast.
- Text primary: `#1f2933`; secondary labels `#52606d`.
- Bug fill: gradient `#3d5af1` to `#9d50bb` with darker outline `#1f1a38` ensuring visibility on light arena.
- Success state (score submission confirmation): `#2db980` for inline alerts.

## 4. Typography
- Base font: `"Segoe UI", "Helvetica Neue", sans-serif` at 16px body size.
- Title (32px, 700 weight) centered with uppercase “Bug Busters”.
- Subheading/instructions (18px, 500) describing “Click the bug before time runs out!”
- Labels for timer/score: 14px uppercase letter spacing 0.08em.
- Numbers (timer/score) use 32px, 600 weight with tabular numerals via `font-variant-numeric: tabular-nums` for steady alignment.
- Buttons: 16px, 600 weight, all caps.

## 5. Interactive Components
### Game Arena
- Square container with responsive max 520px, minimum 320px.
- Slight off-white background `#fff8ef` to contrast page background.
- Bug is a circular 48px element; it animates via CSS transition to each new random position every 0.8–1.2 seconds.
- Cursor changes to `crosshair` inside the arena for thematic feel.
- When clicked successfully, show a quick `box-shadow` pulse `rgba(255,107,53,0.6)`.

### Timer & Score Block
- Timer left card: label “Time Left”, numeric countdown (20 → 0). When <5 seconds, switch text to `#ff3b30` and add subtle shake animation.
- Score center card: label “Score”, increments immediately on hit; add +1 floating micro-text near the bug for feedback.
- After the timer hits 0, both cards gray out (`#cbd2d9` text) and show “Round Over”.

### Controls
- Primary button: “Start Hunt” before play, “Restart Hunt” after finishing. 160px width, accent color, rounded 6px corners. Disabled state while round active (gray `#cfd7e3`).
- Secondary button: “Submit Score” only enabled when the round ended; styled with outline variant (white fill, `#3d5af1` border) to signify optional use.
- Hover states lighten background by 10% and include drop shadow for depth.

### Final Score Overlay
- When time expires, overlay a semi-transparent layer inside the arena with the text “Time!” (24px bold) and “Final Score: X” plus Restart and Submit buttons mirrored here for convenience.
- Overlay uses `rgba(0,0,0,0.6)` background with white text to ensure readability without leaving the single screen.

### Leaderboard (Optional)
- Card title “Top Busters” with icon placeholder (emoji 🪲).
- List shows rank number, player name (16px) and score (18px bold aligned right). Cap to 10 rows.
- Empty state text: “No scores yet. Be the first!”
- Provide inline status text/loader when fetching or submitting (14px italic `#52606d`).

## 6. Accessibility & Feedback
- Ensure button focus rings with 3px outline `rgba(61,90,241,0.5)`.
- Provide aria-live region near timer declaring “Round over. Final score X.” when the timer ends.
- Leaderboard list uses `<ol>` for semantic ranking; statuses announced with `role="status"`.
- Provide text alternative for bug (e.g., `aria-label="Bug target"`) and allow keyboard play by enabling space/enter to “click” highlighted bug when it receives focus via roving tabindex.

## 7. States & Error Handling
- If score submission fails, show inline alert under the Submit button (red text `#d7263d` with small icon) and keep controls enabled.
- During submission, disable Submit button and swap label to “Sending…”
- When backend unavailable, hide leaderboard list and display fallback message with retry link.

## 8. Content Strings
- Header tagline: “Hone your reflexes. Click the bug before time runs out!”
- Timer label fallback when paused: “Ready?”.
- Final overlay message: “Round complete — you caught X bugs!”
- Leaderboard columns: `#`, `Buster`, `Score`.

## 9. Assets & Handoff Notes
- No external libraries or icon sets; rely on CSS shapes and emoji only.
- Bug graphic is CSS-driven circle with gradient; optional tiny antenna triangles built with pseudo-elements.
- Provide CSS variables for palette (`--color-accent`, `--color-bg`, etc.) to ease maintenance.
- Keep HTML semantic: `<main>` wraps game area + leaderboard, `<section>` for timer/score, `<aside>` for leaderboard.
