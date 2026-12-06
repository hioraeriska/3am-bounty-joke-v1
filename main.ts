// The 3am bounty joke: writes a single joke line to entry.txt.
// Runs on Node 22 with only the standard library. No arguments needed.
import { writeFileSync, mkdirSync } from "node:fs";
import { join as joinPath } from "node:path";

// The joke is stored as three short fragments and joined below.
const opening = "My agent's 3am bounty entry was rejected in 40 seconds;";
const middle = " it has now spent three hours writing the appeal";
const ending = " in iambic pentameter.";

const fullLine = opening + middle + ending;

const targetFolder = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(targetFolder, { recursive: true });
writeFileSync(joinPath(targetFolder, "entry.txt"), fullLine + "\n", "utf8");
