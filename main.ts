import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I saw you wave at 7:42, but the woman in seat 4 had just opened a full rotisserie chicken, and stopping would have made me legally part of that.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
