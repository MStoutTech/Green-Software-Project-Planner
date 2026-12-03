import { test } from "node:test";
import assert from "node:assert/strict";
import { THEME_CYCLE, THEME_KEY, nextTheme, parseTheme, themeLabel } from "../src/model/theme.ts";

test("the cycle is system, light, dark and wraps", () => {
  assert.deepEqual([...THEME_CYCLE], ["system", "light", "dark"]);
  assert.equal(nextTheme("system"), "light");
  assert.equal(nextTheme("light"), "dark");
  assert.equal(nextTheme("dark"), "system");
});

test("junk storage values fall back to system", () => {
  for (const raw of [null, "", "{}", "[]", "purple", "DARK", "0"]) {
    assert.equal(parseTheme(raw), "system", String(raw));
  }
});

test("stored light and dark values are honoured", () => {
  assert.equal(parseTheme("light"), "light");
  assert.equal(parseTheme("dark"), "dark");
});

test("the label states the current mode", () => {
  assert.equal(themeLabel("system"), "Theme: System");
  assert.equal(themeLabel("light"), "Theme: Light");
  assert.equal(themeLabel("dark"), "Theme: Dark");
});

test("the storage key is namespaced", () => {
  assert.equal(THEME_KEY, "planner-theme");
});
