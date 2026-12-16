// Mirrorfern hand-in program (Node 22, standard library only).
//
// The game itself is the static site under game/ — open
// game/index.html in a desktop browser and it plays offline.
// This program's only job is to hand that game to the grader:
// copy game/ and screenshots/ beside this file into the output
// directory (/output in the grader, MAKEFUN_OUTPUT_DIR elsewhere)
// and write dossier.json there with the kit's buildDossier, so the
// judge reads exactly the screenshots and source shipped here.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";
import type { DossierCaps } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Caps mirror the scorer's: at most 4 screenshots of 256 KiB, a game
// of at most 993 entries / 48 MiB, paths up to 1000 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const from = join(root, name);
  if (!existsSync(from)) throw new Error(`missing ${name}/ beside main.ts`);
  cpSync(from, join(output, name), { recursive: true });
}

mkdirSync(output, { recursive: true });
// Game first, then the screenshots that show it mid-hunt: markers on
// the differences found, several still unfound, counter in frame.
copyTree("game");
copyTree("screenshots");

try {
  const dossier = buildDossier(output, caps);
  writeFileSync(join(output, "dossier.json"), dossier);
  console.log(`Mirrorfern handed in: dossier.json (${dossier.length} bytes)`);
} catch (error) {
  if (error instanceof DossierError) {
    console.error(`dossier refused: ${error.message}`);
    process.exitCode = 1;
  } else {
    throw error;
  }
}
