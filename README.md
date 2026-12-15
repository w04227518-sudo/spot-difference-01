# Twin Tales III — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/w04227518-sudo/spot-difference-01/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/w04227518-sudo/spot-difference-01/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A storybook spot-the-difference game, third edition. **Twenty-four hand-drawn
pictures in three books** — sunrise garden, lantern fair, kite festival, pumpkin
hollow, rocket yard, crystal cavern, penguin parade, balloon regatta, honey meadow, dragon castle and more — each with a
mischievous twin. Pip the fox and Oona the owl narrate every chapter, react to
your finds and misses, and offer a tip per picture. Click a difference on
either picture and it rings on both; the counter always shows how many remain.

## Features

- **24-chapter campaign** (Books One–Three) with story dialogue, rising
  difference counts (5 → 14), star ratings saved between visits
- **Six ways to play**: Story, Daily Picture (date-seeded), Endless Trail,
  ⚡ Blitz (60s, double points), 🍃 Zen (no timer), 💀 Hardcore (1 hint, −10s)
- **16 trophies** to unlock (Sharp Eyes, Owl's Pride, Story Master…), accuracy
  tracking, streak bonuses, time bonuses, best-score record
- Six difference kinds: vanish, appear, change colour, grow, shrink, turn
  around — across 24 object families drawn from code on canvas
- Layered scenes: gradient skies, landmarks (ferris wheel, lighthouse beam,
  rainbow falls, crystal cluster), dense foreground dressing, mascot guides
- WebAudio chimes (no audio files), keyboard controls (H hint, P pause,
  Esc storybook, A trophies), runs offline from static files

## Run it

Open `game/index.html` in a desktop browser, or serve the folder:

```sh
npx serve game
```

## Layout

- `game/index.html` — page shell and styling
- `game/src/scenes.js` — the twenty-four scenes and difference builder
- `game/src/draw.js` — canvas painter for both pictures
- `game/src/main.js` — game state, modes, HUD, input
- `game/src/audio.js` — WebAudio sound effects
- `main.ts` — hand-in program that writes the dossier

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
