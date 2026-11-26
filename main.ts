// The Moon Gets One Star — entry program.
// Writes one one-star review of the Moon (<=120 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// One-star review: a rating, a grievance, a reason the Moon earned its single star.
// The Moon shows up every night, uninvited, for billions of years — and offers
// no way out. That is the grievance, and it could only be about the Moon.
const entry =
  "★☆☆☆☆ Shows up uninvited every night for 4.5 billion years and counting. No off switch, no unsubscribe, no refund.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${entry.length} chars to /output/entry.txt`);
