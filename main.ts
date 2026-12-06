// cats-name-entry — "Your Cat's Name and Why It's Called That: One Line"
// Writes one line of plain text to /output/entry.txt for the make.fun
// program/v1 grader. The line is the entry: a cat's name and the real
// story behind it, in a single line the judge compares two at a time.
// Design, mapped to the judge's brief (most important first):
//  1. One line, name first, reason after the dash — nothing else.
//  2. A real story in the judge's own categories: an accident of fate
//     (moving day) + a place (the box) + a habit (never left).
//  3. One stroke that paints this specific cat: a cat sitting in a box
//     labelled with his own name — you see him, not a generic cat.
//  4. Lands in five seconds: 99 characters, one breath, twist up front
//     ("he named himself") so the punch arrives before the sentence ends.
//  5. Short and honest: plain words, no purple prose, no invented
//     grandeur. The name does the work — an ordinary human name on a cat.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Kevin — he named himself: on moving day he climbed into the only box labelled KEVIN and never left.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
