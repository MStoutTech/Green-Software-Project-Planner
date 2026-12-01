import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  CATEGORY_BANDS,
  ITEM_CATEGORY,
  ITEM_OVERRIDES,
} from "../src/data/impact.ts";
import type { ImpactCategory } from "../src/data/impact.ts";
import { combine, estimate } from "../src/model/impact.ts";
import type { KanbanDoc } from "../src/types.ts";

const doc = JSON.parse(readFileSync("src/data/kanban.json", "utf8")) as KanbanDoc;
const allIds = doc.stages.flatMap((s) => s.items.map((i) => i.id));

test("combine of nothing is zero", () => {
  assert.equal(combine([]), 0);
});

test("combine of one percent is that percent", () => {
  assert.equal(combine([25]), 25);
});

test("combine is order independent", () => {
  assert.equal(combine([10, 20, 30]), combine([30, 10, 20]));
});

test("combine uses diminishing returns, not addition", () => {
  assert.equal(combine([50, 50]), 75);
  assert.ok(combine([50, 50]) < 100);
});

test("combine stays strictly below 100 for any input", () => {
  assert.ok(combine([99, 99, 99, 99, 99]) < 100);
  assert.ok(combine(Array.from({ length: 113 }, () => 60)) < 100);
});

test("combine is monotonic in each input", () => {
  assert.ok(combine([10, 20]) <= combine([10, 21]));
  assert.ok(combine([10]) <= combine([10, 1]));
});

test("every item id has a category and every category is valid", () => {
  for (const id of allIds) {
    assert.ok(id in ITEM_CATEGORY, `${id} has no category`);
    assert.ok(ITEM_CATEGORY[id]! in CATEGORY_BANDS, `${id} has an unknown category`);
  }
  assert.equal(Object.keys(ITEM_CATEGORY).length, 113);
});

test("no item is left uncategorised", () => {
  const counts = Object.values(ITEM_CATEGORY).reduce<Record<string, number>>((acc, c) => {
    acc[c] = (acc[c] ?? 0) + 1;
    return acc;
  }, {});
  assert.deepEqual(counts, {
    data: 37,
    compute: 18,
    running: 13,
    energy: 11,
    avoided: 14,
    measured: 20,
  });
});

test("the categories are distributed as approved across the stages", () => {
  const perStage = doc.stages.map((s) => {
    const row: Record<string, number> = {};
    for (const i of s.items) {
      const c = ITEM_CATEGORY[i.id]!;
      row[c] = (row[c] ?? 0) + 1;
    }
    return row;
  });
  assert.deepEqual(perStage, [
    { avoided: 3, energy: 2, measured: 6, data: 2, running: 1 },
    { running: 4, energy: 3, compute: 4, data: 6, avoided: 1 },
    { data: 16, energy: 1, measured: 1, compute: 2, avoided: 1 },
    { compute: 6, data: 7, running: 1, avoided: 2 },
    { measured: 9 },
    { running: 2, data: 2, compute: 3, energy: 3 },
    { measured: 2, compute: 3, running: 2, data: 2, avoided: 3, energy: 2 },
    { avoided: 4, running: 3, data: 2, measured: 2 },
  ]);
});

test("every override targets a real item and stays inside 0-100", () => {
  for (const [id, band] of Object.entries(ITEM_OVERRIDES)) {
    assert.ok(allIds.includes(id), `${id} is not a real item`);
    assert.ok(band.low >= 0 && band.high <= 100, `${id} is out of range`);
    assert.ok(band.low < band.high, `${id} has an inverted band`);
  }
  assert.equal(Object.keys(ITEM_OVERRIDES).length, 12);
});

test("estimate of nothing is zero everywhere and unverified", () => {
  const result = estimate([]);
  assert.deepEqual(result.headline, { low: 0, high: 0 });
  assert.deepEqual(result.coverage, { low: 0, high: 0 });
  assert.equal(result.confidence, "unverified");
});

test("estimate puts a measured item in coverage, not in the headline", () => {
  const result = estimate(["s5-1"]);
  assert.deepEqual(result.headline, { low: 0, high: 0 });
  assert.deepEqual(result.coverage, { low: 5, high: 15 });
});

test("estimate puts a reduction item in the headline, not in coverage", () => {
  const result = estimate(["s3-5"]);
  assert.deepEqual(result.coverage, { low: 0, high: 0 });
  assert.deepEqual(result.byCategory.data, { low: 30, high: 60 });
  assert.deepEqual(result.headline, { low: 30, high: 60 });
});

test("an override replaces the category band for that item only", () => {
  const overridden = estimate(["s6-1"]);
  const plain = estimate(["s6-1"], ITEM_CATEGORY, {});
  assert.deepEqual(overridden.byCategory.running, { low: 40, high: 80 });
  assert.deepEqual(plain.byCategory.running, { low: 10, high: 40 });
});

test("confidence rises with measurement coverage", () => {
  assert.equal(estimate([]).confidence, "unverified");
  assert.equal(estimate(["s5-1"]).confidence, "low");
  assert.equal(estimate(["s5-1", "s5-2"]).confidence, "medium");
  assert.equal(estimate(["s5-1", "s5-2", "s5-3"]).confidence, "high");
});

test("estimate of every item stays below 100 on every category", () => {
  const result = estimate(allIds);
  assert.ok(result.headline.low < 100);
  assert.ok(result.headline.high < 100);
  assert.ok(result.headline.low <= result.headline.high);
  for (const band of Object.values(result.byCategory)) {
    assert.ok(band.low < 100);
    assert.ok(band.high < 100);
    assert.ok(band.low <= band.high);
  }
});

test("estimate of an unknown id contributes nothing", () => {
  assert.deepEqual(estimate(["nope"]), estimate([]));
});

test("estimate treats inherited property names as unknown ids", () => {
  assert.deepEqual(estimate(["toString"]), estimate([]));
  assert.deepEqual(estimate(["constructor"]), estimate([]));
  assert.deepEqual(estimate(["__proto__"]), estimate([]));
});

test("estimate ignores inherited override properties", () => {
  const itemCategory: Record<string, ImpactCategory> = Object.create(null);
  Object.defineProperty(itemCategory, "toString", { value: "data", enumerable: true });
  const result = estimate(["toString"], itemCategory, {});
  assert.deepEqual(result.byCategory.data, { low: 5, high: 25 });
});
