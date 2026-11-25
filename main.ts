import { mkdirSync, writeFileSync } from "node:fs";

// Real-Life Patch Notes: The Comedy Changelog
// One-line patch note for a bug in real life / human biology.
// Gate: entry.txt must be UTF-8 text of 1 to 160 characters, not only
// whitespace. This line is 107 characters.
const entry =
  "v2.4.1: fixed a bug where sneezing in public triggered a full audience review instead of a quiet bless-you.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, entry, "utf8");
