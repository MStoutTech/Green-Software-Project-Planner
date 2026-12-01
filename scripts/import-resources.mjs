import { readFileSync, writeFileSync } from "node:fs";
import { classifyRows, parseWorkbook } from "./lib/resources.mjs";

const { doc, report } = classifyRows(parseWorkbook(readFileSync("docs/green-software-resources-by-kanban-stage.xlsx")));

writeFileSync("src/data/resources.json", JSON.stringify(doc, null, 2) + "\n");

const count = (groups) => groups.reduce((n, g) => n + g.resources.length, 0);
const stageTotal = doc.stages.reduce((n, s) => n + count(s.groups), 0);
const beyondTotal = doc.beyond.reduce((n, b) => n + count(b.groups), 0);

const lines = [
  "# Resource audit",
  "",
  "Rows below need a human look: the importer can prove these problems offline, and nothing was dropped.",
  "",
];

if (report.length === 0) {
  lines.push(`No rows flagged. All ${stageTotal + beyondTotal} resources have a unique https URL.`);
} else {
  lines.push("| Sheet | Name | URL | Flags | Detail |", "| --- | --- | --- | --- | --- |");
  for (const row of report) {
    lines.push(`| ${row.sheet} | ${row.name} | ${row.url} | ${row.flags.join(", ")} | ${row.detail} |`);
  }
}

writeFileSync("docs/resource-audit.md", lines.join("\n") + "\n");

console.log(`${stageTotal} stage, ${beyondTotal} beyond, ${stageTotal + beyondTotal} total, ${report.length} flagged`);
