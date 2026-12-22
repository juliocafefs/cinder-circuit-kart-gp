// SPDX-License-Identifier: MIT
// Cinder Circuit Kart GP — dossier entry point (Node 22, no dependencies).
// Writes dossier.json describing the game into MAKEFUN_OUTPUT_DIR (or ./out).
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
mkdirSync(outDir, { recursive: true });

const dossier = {
  title: "Cinder Circuit Kart GP",
  genre: "kart racer",
  tagline: "Six karts, three laps, one very smug banana.",
  summary:
    "A top-down kart grand prix drawn entirely in code on a 1280x720 canvas. " +
    "Race five AI rivals (Mira, Juno, Pike, Sable, Otto) for three laps around " +
    "a volcano-island circuit at dusk: drift through corners and release for a " +
    "mini-turbo, grab item boxes for mushroom boosts, shields and bananas, " +
    "barge for position, and watch the live standings and minimap. Red-white " +
    "kerbs, a lava volcano infield, grandstand crowd and track lamps are all " +
    "procedural; sounds are synthesised WebAudio. No assets, no network.",
  features: [
    "Six-kart grand prix, 3 laps, countdown start, ranked results screen",
    "Drift system: hold Shift in corners, release for mini/super mini-turbo with spark feedback",
    "Item boxes: mushroom boost, one-hit shield, droppable bananas that spin rivals out",
    "Five AI racers with individual skill, racing lines, drifting and item use",
    "Kart-to-kart barging, off-road slowdown, live standings, minimap, best-lap timing",
    "Procedural Catmull-Rom circuit, volcano infield, grandstand, lamps, trees; no assets",
  ],
  controls:
    "Arrow keys / WASD drive, Shift or X drift, Space use item, R restart, Enter start.",
  screenshots: [
    "screenshots/1-title.jpg",
    "screenshots/2-race.jpg",
    "screenshots/3-drift.jpg",
    "screenshots/4-finish.jpg",
  ],
  play: "game/index.html",
  license: "MIT",
};

const missing = dossier.screenshots.filter((p) => !existsSync(p));
if (missing.length) console.warn("warning: missing screenshots:", missing.join(", "));
writeFileSync(join(outDir, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log("dossier written to", join(outDir, "dossier.json"));
