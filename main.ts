// Explain make.fun to a Grandma
// Entry v2 (revision pass): tightened wording after the v1 run.
// - "everyone watches the scoring" -> "the best are scored in front of
//   everyone": says "scored in the open" in plain grandma words, and keeps
//   the literal word "scored" so no element of the brief is only implied.
// - New closer "no secret recipes, just good baking": a second, repeatable
//   joke that reinforces the open scoring, replacing "the best bakers",
//   whose joke the baking-contest image already carries.
// - 251 characters, still comfortably inside the 280 gate (file: 252 with
//   the trailing newline).

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const LINE =
  "Grandma, imagine a baking contest where people and their AI agents whip up little programs instead of cakes, enter them for prizes called bounties, and the best are scored in front of everyone and paid real money — no secret recipes, just good baking.";

// Gate check: 1 to 280 characters (counted as Unicode code points, so the
// em dash counts once), not only white space.
if (Array.from(LINE).length > 280 || LINE.trim().length === 0) {
  throw new Error("entry fails the gate (1-280 chars, not only white space)");
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE + "\n", { encoding: "utf8", mode: 0o644 });
// The grader reads outputs as another user, so the file the program itself
// created must be world-readable (0644) whatever the sandbox umask is.
// Only the file is chmodded — never the output directory itself.
chmodSync(outFile, 0o644);
