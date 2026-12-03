import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import type { KanbanDoc } from "../src/types.ts";

const doc = JSON.parse(readFileSync("src/data/kanban.json", "utf8")) as KanbanDoc;

const SMALL_WORDS = new Set(["and", "or", "of", "the", "a", "an", "to", "in", "for", "with", "on", "at", "by"]);

function stripFlagPrefix(text: string): string {
  return text.replace(/^(`[a-z0-9-]+`\s*)+/, "").replace(/^[\u2014\u2013-]\s*/, "");
}

test("every stage title is title-cased", () => {
  const offenders: string[] = [];
  for (const stage of doc.stages) {
    for (const token of stage.title.split(/\s+/)) {
      if (!/^[A-Za-z]/.test(token)) continue;
      if (SMALL_WORDS.has(token.toLowerCase())) continue;
      if (!/^[A-Z]/.test(token)) offenders.push(`${stage.number}: ${stage.title} -> ${token}`);
    }
  }
  assert.deepEqual(offenders, []);
});

test("no checklist item starts lowercase once its flag prefix is stripped", () => {
  const offenders: string[] = [];
  for (const stage of doc.stages) {
    for (const item of stage.items) {
      const visible = stripFlagPrefix(item.text);
      if (!/^[A-Z]/.test(visible)) offenders.push(`${item.id}: ${visible.slice(0, 40)}`);
    }
  }
  assert.deepEqual(offenders, []);
});

test("the flag prefix is still present in the stored text, so the board can strip it", () => {
  const flagged = doc.stages.flatMap((s) => s.items).filter((i) => i.mark === "if");
  assert.equal(flagged.length, 32);
  for (const item of flagged) {
    assert.match(item.text, /^(`[a-z0-9-]+`\s*)+[\u2014\u2013-]\s/, item.id);
  }
});
