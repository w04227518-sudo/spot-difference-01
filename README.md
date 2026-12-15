# Twin Tales — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/w04227518-sudo/spot-difference-01/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/w04227518-sudo/spot-difference-01/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A storybook spot-the-difference game. Twelve hand-drawn pictures — a sunrise
garden, a gull harbor, a lantern fair, a moonlit observatory and more — each
with a mischievous twin. Click a difference on either picture and it rings on
both; the counter always shows how many remain.

## Features

- **12-chapter campaign** with rising difference counts (5 → 10), star ratings
  saved between visits, and a storybook level select
- **Daily Picture** seeded by the date, and an **Endless Trail** of random scenes
- Timer with wrong-click penalties (−5s), streak bonuses, 3 hints per picture
  that glimmer on both sides, pause, and a found-difference log
- Every picture drawn from code on canvas — flowers, boats, pastries,
  mushrooms, lanterns, shells, books, snow friends, cacti, gears, star charms
  and butterflies that vanish, change colour, grow, shrink or turn around
- WebAudio chimes (no audio files), keyboard controls (H hint, P pause, Esc menu)
- Runs offline from static files, no network requests

## Run it

Open `game/index.html` in a desktop browser, or serve the folder:

```sh
npx serve game
```

## Layout

- `game/index.html` — page shell and styling
- `game/src/scenes.js` — the twelve scenes and difference builder
- `game/src/draw.js` — canvas painter for both pictures
- `game/src/main.js` — game state, modes, HUD, input
- `game/src/audio.js` — WebAudio sound effects
- `main.ts` — hand-in program that writes the dossier

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
