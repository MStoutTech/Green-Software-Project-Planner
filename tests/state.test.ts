import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  ALL_FLAGS,
  DEFAULT_STATE,
  FLAG_LABELS,
  checkedInStage,
  itemStatus,
  moveCard,
  setStage,
  toggle,
} from "../src/model/state.ts";
import type { KanbanDoc } from "../src/types.ts";

const doc = JSON.parse(readFileSync("src/data/kanban.json", "utf8")) as KanbanDoc;
const stage1 = doc.stages[0]!;

test("the default project declares ui, media, traffic and third-party", () => {
  assert.deepEqual([...DEFAULT_STATE.flags].sort(), ["media", "third-party", "traffic", "ui"]);
  assert.equal(DEFAULT_STATE.stage, 1);
  assert.deepEqual(DEFAULT_STATE.checked, []);
});

test("all eight flags are known and labeled", () => {
  assert.equal(ALL_FLAGS.length, 8);
  for (const f of ALL_FLAGS) {
    assert.ok(FLAG_LABELS[f].length > 0, `${f} has no label`);
  }
});

test("every stage keeps all of its items, whatever the flags", () => {
  assert.deepEqual(
    doc.stages.map((s) => s.items.length),
    [14, 18, 21, 16, 9, 10, 14, 11],
  );
});

test("a CORE item is always active", () => {
  const core = stage1.items.find((i) => i.mark === "core")!;
  assert.deepEqual(itemStatus(core, []), { state: "active" });
});

test("a STRETCH item is always active", () => {
  const stretch = stage1.items.find((i) => i.mark === "stretch")!;
  assert.deepEqual(itemStatus(stretch, []), { state: "active" });
});

test("an IF item is active when one of its flags is declared", () => {
  const ai = stage1.items.find((i) => i.flags.includes("ai"))!;
  assert.deepEqual(itemStatus(ai, ["ai"]), { state: "active" });
});

test("an IF item is inactive with a reason when no flag matches", () => {
  const ai = stage1.items.find((i) => i.flags.includes("ai"))!;
  const status = itemStatus(ai, []);
  assert.equal(status.state, "inactive");
  assert.equal(status.reason, "Not applicable: this project declares no AI capability.");
});

test("an IF item with several flags names all of them in the reason", () => {
  const multi = doc.stages[2]!.items.find((i) => i.flags.length > 1)!;
  assert.deepEqual(multi.flags, ["ui", "traffic"]);
  assert.deepEqual(itemStatus(multi, []), {
    state: "inactive",
    reason: "Not applicable: this project declares no user interface or high traffic.",
  });
});

test("toggle adds then removes, preserving order", () => {
  assert.deepEqual(toggle([], "a"), ["a"]);
  assert.deepEqual(toggle(["a"], "b"), ["a", "b"]);
  assert.deepEqual(toggle(["a", "b"], "a"), ["b"]);
});

test("moveCard clamps at both ends", () => {
  assert.equal(moveCard(DEFAULT_STATE, -1).stage, 1);
  assert.equal(moveCard(DEFAULT_STATE, 1).stage, 2);
  assert.equal(moveCard({ ...DEFAULT_STATE, stage: 8 }, 1).stage, 8);
});

test("moveCard does not mutate its input", () => {
  const before = { ...DEFAULT_STATE };
  moveCard(before, 1);
  assert.equal(before.stage, 1);
});

test("setStage clamps to the eight stages", () => {
  assert.equal(setStage(DEFAULT_STATE, 0).stage, 1);
  assert.equal(setStage(DEFAULT_STATE, -4).stage, 1);
  assert.equal(setStage(DEFAULT_STATE, 9).stage, 8);
  assert.equal(setStage(DEFAULT_STATE, 5).stage, 5);
});

test("setStage rounds a fractional stage", () => {
  assert.equal(setStage(DEFAULT_STATE, 3.4).stage, 3);
  assert.equal(setStage(DEFAULT_STATE, 3.6).stage, 4);
});

test("setStage ignores a non-finite stage", () => {
  assert.equal(setStage(DEFAULT_STATE, Number.NaN), DEFAULT_STATE);
  assert.equal(setStage(DEFAULT_STATE, Number.POSITIVE_INFINITY), DEFAULT_STATE);
});

test("setStage does not mutate its input", () => {
  const before = { ...DEFAULT_STATE };
  setStage(before, 6);
  assert.equal(before.stage, 1);
});

test("checkedInStage returns only ids belonging to that stage", () => {
  const state = { ...DEFAULT_STATE, checked: ["s1-1", "s2-1", "s1-2"] };
  assert.deepEqual(checkedInStage(state, stage1), ["s1-1", "s1-2"]);
});
