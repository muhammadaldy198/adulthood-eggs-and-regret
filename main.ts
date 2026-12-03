import { mkdirSync, writeFileSync } from "node:fs";
// One sentence, 21 words: a milk run that somehow bought no dinner.

const line =
  "One star: I went in for just milk, spent $73 on everything except dinner, and came home to eggs and regret.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
