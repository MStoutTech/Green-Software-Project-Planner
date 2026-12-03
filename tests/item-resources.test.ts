import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ITEM_RESOURCES } from "../src/data/item-resources.ts";
import type { KanbanDoc, ResourcesDoc } from "../src/types.ts";

const doc = JSON.parse(readFileSync("src/data/kanban.json", "utf8")) as KanbanDoc;
const resources = JSON.parse(readFileSync("src/data/resources.json", "utf8")) as ResourcesDoc;

const allItems = doc.stages.flatMap((stage) => stage.items.map((item) => ({ stage: stage.number, item })));

function toolsFor(stage: number): Set<string> {
  const groups = resources.stages.find((entry) => entry.stage === stage)?.groups ?? [];
  return new Set(groups.filter((group) => group.heading === null).flatMap((group) => group.resources.map((resource) => resource.name)));
}

test("every checklist item has a tool mapping", () => {
  const missing = allItems.filter(({ item }) => !(item.id in ITEM_RESOURCES)).map(({ item }) => item.id);
  assert.deepEqual(missing, []);
});

test("no mapping exists for an item that is not in the board", () => {
  const ids = new Set(allItems.map(({ item }) => item.id));
  const orphans = Object.keys(ITEM_RESOURCES).filter((id) => !ids.has(id));
  assert.deepEqual(orphans, []);
});

test("no item maps to an empty tool list", () => {
  const empty = Object.entries(ITEM_RESOURCES).filter(([, names]) => names.length === 0).map(([id]) => id);
  assert.deepEqual(empty, []);
});

test("every mapped tool name exists in that item's stage", () => {
  const unknown: string[] = [];
  for (const { stage, item } of allItems) {
    const available = toolsFor(stage);
    for (const name of ITEM_RESOURCES[item.id] ?? []) {
      if (!available.has(name)) unknown.push(`${item.id}: ${name}`);
    }
  }
  assert.deepEqual(unknown, []);
});

test("no item lists the same tool twice", () => {
  const duplicates = Object.entries(ITEM_RESOURCES)
    .filter(([, names]) => new Set(names).size !== names.length)
    .map(([id]) => id);
  assert.deepEqual(duplicates, []);
});

test("every stage tool is reachable from at least one item", () => {
  const unreachable: string[] = [];
  for (const stage of doc.stages) {
    const used = new Set(stage.items.flatMap((item) => ITEM_RESOURCES[item.id] ?? []));
    for (const name of toolsFor(stage.number)) {
      if (!used.has(name)) unreachable.push(`stage ${stage.number}: ${name}`);
    }
  }
  assert.deepEqual(unreachable, []);
});
