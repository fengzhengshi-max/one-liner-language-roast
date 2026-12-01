// make.fun one-liner entry: language roast (Go).
// Deterministic, dependency-free, offline: writes the entry text to /output/entry.txt.
// Entry length: 112 characters (limit 160). No trailing newline is added.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Go deleted generics to stay simple, then spent a decade quietly adding them back - minimalism, with a changelog.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
