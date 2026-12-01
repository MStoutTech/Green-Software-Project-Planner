import { test } from "node:test";
import assert from "node:assert/strict";
import { STORAGE_KEY, loadState, saveState } from "../src/model/storage.ts";
import { DEFAULT_STATE } from "../src/model/state.ts";

test("the storage key is versioned", () => {
  assert.equal(STORAGE_KEY, "gpp:v1");
});

test("absent, empty and corrupt payloads fall back to defaults", () => {
  for (const raw of [null, "", "   ", "{", "[]", "null", '"x"', "42"]) {
    assert.deepEqual(loadState(raw), DEFAULT_STATE, `failed for ${JSON.stringify(raw)}`);
  }
});

test("a valid payload round-trips", () => {
  const state = { stage: 4, flags: ["ai" as const], checked: ["s4-1", "s4-2"] };
  assert.deepEqual(loadState(JSON.stringify(state)), state);
});

test("an out-of-range stage is clamped", () => {
  assert.equal(loadState(JSON.stringify({ stage: 99, flags: [], checked: [] })).stage, 8);
  assert.equal(loadState(JSON.stringify({ stage: 0, flags: [], checked: [] })).stage, 1);
  assert.equal(loadState(JSON.stringify({ stage: 2.5, flags: [], checked: [] })).stage, 1);
});

test("unknown flags are dropped and duplicates removed", () => {
  const loaded = loadState(JSON.stringify({ stage: 1, flags: ["ai", "ai", "nope"], checked: [] }));
  assert.deepEqual(loaded.flags, ["ai"]);
});

test("non-string checked entries are dropped", () => {
  const loaded = loadState(JSON.stringify({ stage: 1, flags: [], checked: ["s1-1", 7, null] }));
  assert.deepEqual(loaded.checked, ["s1-1"]);
});

test("saveState reports success and swallows a throwing storage", () => {
  const ok = { setItem: () => {} };
  assert.equal(saveState(DEFAULT_STATE, ok), true);
  const full = {
    setItem: () => {
      throw new Error("QuotaExceededError");
    },
  };
  assert.equal(saveState(DEFAULT_STATE, full), false);
});
