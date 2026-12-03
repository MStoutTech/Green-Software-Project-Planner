import { test } from "node:test";
import assert from "node:assert/strict";
import { GRID_BANDS, GRID_SOURCE, gridLevelForHour } from "../src/data/grid.ts";

test("every hour of the day maps to a level", () => {
  for (let hour = 0; hour < 24; hour++) {
    assert.ok(["low", "moderate", "high"].includes(gridLevelForHour(hour)), `hour ${hour}`);
  }
});

test("the bands cover 0 to 23 with no gap and no overlap", () => {
  const covered: number[] = [];
  for (const band of GRID_BANDS) {
    for (let hour = band.from; hour <= band.to; hour++) covered.push(hour);
  }
  assert.deepEqual(covered, [...Array(24).keys()]);
});

test("the level varies across the day", () => {
  const levels = new Set([...Array(24).keys()].map(gridLevelForHour));
  assert.equal(levels.size, 3);
});

test("out-of-range and non-finite hours fall back instead of throwing", () => {
  assert.equal(gridLevelForHour(24), gridLevelForHour(0));
  assert.equal(gridLevelForHour(-1), gridLevelForHour(23));
  assert.equal(gridLevelForHour(Number.NaN), "moderate");
});

test("the credit names branch.climateaction.tech", () => {
  assert.equal(GRID_SOURCE, "branch.climateaction.tech/");
});
