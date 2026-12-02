// Carousel Ride, No Heat — entrypoint that writes the one-liner to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I gave your leftovers a full carousel ride for three minutes — heating was never included in the ticket.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${[...line].length} chars`);
