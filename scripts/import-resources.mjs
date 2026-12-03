import { readFileSync, writeFileSync } from "node:fs";
import { classifyRows, parseWorkbook } from "./lib/resources.mjs";

const { doc, report } = classifyRows(parseWorkbook(readFileSync("docs/green-software-resources-by-kanban-stage.xlsx")));
const dropped = report.filter((row) => row.flags.includes("dropped"));
const flagged = report.filter((row) => !row.flags.includes("dropped"));

writeFileSync("src/data/resources.json", JSON.stringify(doc, null, 2) + "\n");

const count = (groups) => groups.reduce((n, g) => n + g.resources.length, 0);
const stageTotal = doc.stages.reduce((n, s) => n + count(s.groups), 0);
const beyondTotal = doc.beyond.reduce((n, b) => n + count(b.groups), 0);

const lines = [
  "# Resource audit",
  "",
  "Rows below need a human look: the importer can prove these problems offline. Off-topic and unidentifiable rows are dropped by `scripts/lib/curation.mjs` and listed under Dropped.",
  "",
];

if (flagged.length === 0) {
  lines.push(`No rows flagged. All ${stageTotal + beyondTotal} resources have a unique https URL.`);
} else {
  lines.push("| Sheet | Name | URL | Flags | Detail |", "| --- | --- | --- | --- | --- |");
  for (const row of flagged) {
    lines.push(`| ${row.sheet} | ${row.name} | ${row.url} | ${row.flags.join(", ")} | ${row.detail} |`);
  }
}

lines.push("", "## Dropped", "", "Removed by `scripts/lib/curation.mjs` because the entry is not about green software development, or cannot be identified.", "");
if (dropped.length === 0) {
  lines.push("Nothing dropped.");
} else {
  lines.push("| Sheet | Name | URL |", "| --- | --- | --- |");
  for (const row of dropped) lines.push(`| ${row.sheet} | ${row.name} | ${row.url} |`);
}

writeFileSync("docs/resource-audit.md", lines.join("\n") + "\n");

console.log(`${stageTotal} stage, ${beyondTotal} beyond, ${stageTotal + beyondTotal} total, ${dropped.length} dropped, ${report.length - dropped.length} flagged`);
