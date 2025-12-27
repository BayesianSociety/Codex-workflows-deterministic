# Bug Busters Wireframe

```
+-----------------------------------------------------------------------+
| Header                                                                |
|  BUG BUSTERS  |  tagline "Click the bug before time runs out!"        |
+-----------------------------------------------------------------------+
| Status Bar (full width flex)                                          |
| +-----------+   +-----------+   +------------------------------+      |
| | Time Left |   | Score     |   | Start/Restart  Submit Score  |      |
| | 00:20     |   | 000       |   | [ Primary Btn ] [ Outline ]  |      |
| +-----------+   +-----------+   +------------------------------+      |
+-----------------------------------------------------------------------+
| Main Content Row (max 960px, 24px gap)                                |
| +------------------------------------+  +---------------------------+ |
| |            Game Arena              |  |       Leaderboard         | |
| | 520x520 square, bug dot moves      |  |  card title "Top Busters" | |
| | randomly; final overlay centers     |  |  #  Name        Score    | |
| | "Round Complete" message           |  |  1  Alex        12       | |
| |                                     |  |  ... up to 10 rows      | |
| | [Footer instructions: "Click bug"]  |  |  Empty state message     | |
| +------------------------------------+  +---------------------------+ |
+-----------------------------------------------------------------------+
| Footer: helper text "Use mouse or space bar" + mini health info.     |
+-----------------------------------------------------------------------+
```

## Notes
- Container stays centered with soft shadow background; entire screen fits above the fold on 768px height displays.
- On narrow screens (<900px) the leaderboard card drops beneath the game arena with full width but keeps the same internal list layout.
- Buttons align to the right edge of the status bar on desktop; when stacked, controls appear below timer/score with 12px spacing.
- Bug indicator: 48px circle, shadow showing clickable state; final overlay sits centered with two buttons and final score readout.
- Leaderboard rows use alternating striping for readability; include placeholder text when empty.
