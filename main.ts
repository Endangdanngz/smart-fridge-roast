// Smart-fridge roast, one line, for a make.fun one-liner contest.
// The joke lives in two halves: the fridge's complaint, then the comeback.

import { mkdirSync, writeFileSync } from "node:fs";

const parts = [
  "My smart fridge nags me when its door is open ten seconds,",
  "this from a door whose firmware has been updating, do not unplug, since March.",
];

const line = parts.join(" ");

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", line + "\n", "utf8");
console.log(line);
