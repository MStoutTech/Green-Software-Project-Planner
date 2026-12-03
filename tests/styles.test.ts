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

test("the stage title pins to the top of the scrollport", () => {
  assert.match(board, /#app > \.lane-detail > h2\s*\{[^}]*position:\s*sticky/);
  assert.match(board, /#app > \.lane-detail > h2\s*\{[^}]*top:\s*0\s*;/);
  assert.match(board, /#app > \.lane-detail > h2\s*\{[^}]*block-size:\s*var\(--sticky-title-height\)/);
});

test("the aside pins below the title and scrolls internally", () => {
  assert.match(board, /\.detail-aside\s*\{[^}]*position:\s*sticky/);
  assert.match(board, /\.detail-aside\s*\{[^}]*top:\s*calc\(var\(--sticky-title-height\)/);
  assert.match(board, /\.detail-aside\s*\{[^}]*overflow-y:\s*auto/);
});

test("the lane detail declares the sticky title height the aside reads", () => {
  assert.match(rule(board, ".lane-detail"), /--sticky-title-height:\s*3\.25rem/);
});

test("the sticky stage title truncates instead of overflowing its fixed height", () => {
  const title = rule(board, ".detail-title");
  assert.match(title, /overflow:\s*hidden/);
  assert.match(title, /text-overflow:\s*ellipsis/);
  assert.match(title, /white-space:\s*nowrap/);
});

test("the header bar title drops the stacked-header bottom margin", () => {
  const title = rule(base, ".header-bar h1");
  assert.match(title, /margin:\s*0\s*;/);
});

test("the grid bar and theme toggle share available header width", () => {
  assert.match(rule(base, ".header-tools"), /flex:\s*1\s*;/);
  assert.match(rule(base, ".header-tools gaw-info-bar"), /flex:\s*1\s*;/);
});

test("a manual theme choice repaints native controls", () => {
  assert.match(base, /:root\[data-theme="light"\]\s*\{[^}]*color-scheme:\s*light/);
  assert.match(base, /:root\[data-theme="dark"\]\s*\{[^}]*color-scheme:\s*dark/);
});
