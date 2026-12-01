import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { parseKanban } from "./lib/kanban.mjs";

const doc = parseKanban(readFileSync("docs/kanban-categories.md", "utf8"));

mkdirSync("src/data", { recursive: true });
writeFileSync("src/data/kanban.json", JSON.stringify(doc, null, 2) + "\n");

const total = doc.stages.reduce((n, s) => n + s.items.length, 0);
console.log(`${doc.stages.length} stages, ${total} items`);
