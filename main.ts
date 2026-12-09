import { mkdirSync, writeFileSync } from "node:fs";

const excuseLine = "I missed the deadline because my upload bar hit 99%, got cold feet, and moved back in with my drafts folder.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuseLine + "\n");
console.log(excuseLine);
