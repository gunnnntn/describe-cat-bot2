import { mkdirSync, writeFileSync } from "node:fs";

// Describe Your Cat in One Line — entry for make.fun.
// Writes one line describing the cat to /output/entry.txt.
// Node standard library only; no network, no secrets.
const line =
  "My black cat sleeps inside the empty rice cooker, and every time I lift the lid he blinks at me like I opened his bedroom door without knocking.";

// The gate only accepts 1-200 characters: fail loudly instead of
// writing an invalid entry.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
