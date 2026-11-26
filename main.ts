import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My Wi-Fi died, my laptop died, and my will to attend died somewhere around the third 'quick sync' — I'll catch up on the notes nobody will write.";

const OUT = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/entry.txt`, LINE, "utf8");
