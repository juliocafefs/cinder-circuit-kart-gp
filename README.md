# cinder-circuit-kart-gp

[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/juliocafefs/cinder-circuit-kart-gp/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/juliocafefs/cinder-circuit-kart-gp/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

**Cinder Circuit** is a top-down kart grand prix around a volcano island at
dusk: six karts, three laps, one very smug banana.

- **Drift for speed** — hold Shift through a corner, release for a
  mini-turbo; hold it longer for the super version, sparks tell you when
- **Item boxes** — mushroom boosts, shields that eat one banana, and bananas
  of your own to drop on the racing line
- **Five AI rivals** — Mira, Juno, Pike, Sable and Otto pick their own lines,
  drift the hairpins, use their items and barge each other (and you)
- Live standings, position/lap/time HUD, best-lap tracking, minimap with all
  six karts, countdown lights and a ranked results screen
- Everything drawn in code on a 1280×720 canvas: Catmull-Rom circuit with
  red-white kerbs, lava volcano infield, grandstand crowd, lamps, trees,
  synthesised WebAudio beeps. No assets, no network, no build step

## Controls

Arrow keys / WASD drive · Shift (or X) drift · Space use item · R restart ·
Enter start

## Run it

```sh
node serve.ts   # then open http://localhost:8080
```

Or serve `game/` with any static HTTP server and open `game/index.html`.
`node main.ts` writes the game dossier to `out/dossier.json`
(or `$MAKEFUN_OUTPUT_DIR`).

## License

MIT — see LICENSE.
