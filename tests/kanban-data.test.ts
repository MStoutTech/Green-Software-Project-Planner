import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseKanban } from "../scripts/lib/kanban.mjs";
import type { KanbanDoc } from "../src/types.ts";

const doc = JSON.parse(readFileSync("src/data/kanban.json", "utf8")) as KanbanDoc;

test("eight stages in order with the documented titles", () => {
  assert.equal(doc.stages.length, 8);
  assert.deepEqual(
    doc.stages.map((s) => s.number),
    [1, 2, 3, 4, 5, 6, 7, 8],
  );
  assert.equal(doc.stages[0]?.title, "Ideation & Requirements");
  assert.equal(doc.stages[7]?.title, "Retirement & reuse");
});

test("113 items distributed 14/18/21/16/9/10/14/11", () => {
  assert.deepEqual(
    doc.stages.map((s) => s.items.length),
    [14, 18, 21, 16, 9, 10, 14, 11],
  );
  assert.equal(doc.stages.flatMap((s) => s.items).length, 113);
});

test("marks are counted per stage", () => {
  const counts = doc.stages.map((s) => ({
    core: s.items.filter((i) => i.mark === "core").length,
    if: s.items.filter((i) => i.mark === "if").length,
    stretch: s.items.filter((i) => i.mark === "stretch").length,
  }));
  assert.deepEqual(counts, [
    { core: 9, if: 4, stretch: 1 },
    { core: 11, if: 6, stretch: 1 },
    { core: 14, if: 5, stretch: 2 },
    { core: 12, if: 3, stretch: 1 },
    { core: 5, if: 3, stretch: 1 },
    { core: 5, if: 4, stretch: 1 },
    { core: 9, if: 4, stretch: 1 },
    { core: 7, if: 3, stretch: 1 },
  ]);
});

test("ids are unique and stable in the form s<stage>-<ordinal>", () => {
  const ids = doc.stages.flatMap((s) => s.items.map((i) => i.id));
  assert.equal(new Set(ids).size, 113);
  assert.equal(doc.stages[2]?.items[0]?.id, "s3-1");
  assert.equal(doc.stages[7]?.items[10]?.id, "s8-11");
});

test("only IF items carry flags, and every IF item carries at least one", () => {
  for (const item of doc.stages.flatMap((s) => s.items)) {
    if (item.mark === "if") {
      assert.ok(item.flags.length > 0, `${item.id} has no flag`);
    } else {
      assert.deepEqual(item.flags, [], `${item.id} must not carry flags`);
    }
  }
});

test("backticked code in CORE items is not mistaken for a flag", () => {
  const media = doc.stages[2]?.items.find((i) => i.text.includes("srcset"));
  assert.ok(media);
  assert.deepEqual(media.flags, []);
  assert.ok(media.text.includes("`srcset`"), "backticks are preserved in text");
});

test("the SVG icon practice subsection is preserved as a group", () => {
  const grouped = doc.stages[2]?.items.filter((i) => i.group === "SVG icon practice") ?? [];
  assert.equal(grouped.length, 12);
  assert.equal(grouped.filter((i) => i.mark === "core").length, 5);
});

test("the parser is deterministic over the real source", () => {
  const md = readFileSync("docs/kanban-categories.md", "utf8");
  assert.deepEqual(parseKanban(md), parseKanban(md));
});
