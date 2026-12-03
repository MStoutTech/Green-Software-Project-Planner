import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const base = readFileSync("src/styles/base.css", "utf8");
const board = readFileSync("src/styles/board.css", "utf8");

function rule(source: string, selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = new RegExp(`${escaped}\\s*\\{([^}]*)\\}`).exec(source);
  assert.ok(match, `no rule for ${selector}`);
  return match[1]!;
}

test("the lede uses the muted hero token, not opacity on the hero ink", () => {
  const lede = rule(base, ".lede");
  assert.match(lede, /color:\s*var\(--color-hero-muted\)/);
  assert.doesNotMatch(lede, /opacity/);
});

test("an unselected flag chip uses muted text, not inherited ink", () => {
  const label = rule(base, ".flag-chip label");
  assert.match(label, /color:\s*var\(--color-muted\)/);
});

test("a board chip uses muted text, not inherited ink", () => {
  const chip = rule(board, ".chip");
  assert.match(chip, /color:\s*var\(--color-muted\)/);
});

test("an inactive item uses the shared disabled ink", () => {
  const inactive = rule(board, ".item--inactive");
  assert.match(inactive, /color:\s*var\(--color-disabled-ink\)/);
});

test("an inactive item's dropdown uses the shared disabled surface", () => {
  const dropdown = rule(board, ".item--inactive .dropdown");
  assert.match(dropdown, /background:\s*var\(--color-disabled-bg\)/);
  assert.match(dropdown, /color:\s*var\(--color-disabled-ink\)/);
});

test("an inactive item's dropdown does not light up on hover", () => {
  const hover = rule(board, ".item--inactive .dropdown summary:hover");
  assert.match(hover, /background:\s*var\(--color-disabled-bg\)/);
});

test("an inactive item's resource descriptions use the shared disabled ink", () => {
  const description = rule(board, ".item--inactive .resource-description");
  assert.match(description, /color:\s*var\(--color-disabled-ink\)/);
});

test("the disabled Previous button stays the reference for disabled styling", () => {
  const disabled = rule(board, ".card-nav button:disabled");
  assert.match(disabled, /cursor:\s*not-allowed/);
});

test("the beyond section spaces its children with a flex gap", () => {
  const beyond = rule(base, ".beyond");
  assert.match(beyond, /display:\s*flex/);
  assert.match(beyond, /gap:\s*var\(--space-3\)/);
});

test("the beyond margin reset outranks the section paragraph rule", () => {
  const reset = rule(base, "#app > .beyond > p");
  assert.match(reset, /margin:\s*0/);
});
