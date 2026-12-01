// The Dinner Table Argument Line — entry program (Angle: potluck freeloader).
// Writes exactly one line to /output/entry.txt.
// Deterministic, Node stdlib only, no network, no randomness.
// Verified: the line is 124 characters / 126 bytes, one sentence, no trailing
// newline, inside the bounty gate of 1–180 characters; two runs byte-identical.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You brought nothing to the potluck and ate like you cooked the roast — enjoy the one dish you actually made: an empty plate.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
