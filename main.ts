// Drama Queen Houseplant — make.fun entry
// Writes one dramatic line in the voice of a neglected houseplant to /output/entry.txt.
// Deterministic: the entry is a fixed string, no randomness, no I/O besides the write.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "You named me after your grandmother. She survived a war; I can't survive your watering schedule.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
