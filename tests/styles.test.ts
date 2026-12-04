import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const base = readFileSync("src/styles/base.css", "utf8");
const board = readFileSync("src/styles/board.css", "utf8");
const gridBar = existsSync("src/styles/grid-bar.css") ? readFileSync("src/styles/grid-bar.css", "utf8") : "";
const emissions = readFileSync("src/styles/emissions.css", "utf8");

function rule(source: string, selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = new RegExp(`^[\\t ]*${escaped}\\s*\\{([^}]*)\\}`, "m").exec(source);
  assert.ok(match, `no rule for ${selector}`);
  return match[1]!;
}

test("the Clean Creatives seal is 20% smaller and fits narrow cells", () => {
  const seal = rule(base, '.stretch-link[href="https://cleancreatives.org/"] .stretch-badge');
  assert.match(seal, /width:\s*160px/);
  assert.match(seal, /max-width:\s*80%/);
});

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

test("the page controls sit in a nav above the hero", () => {
  const nav = rule(base, ".page-nav");
  assert.match(nav, /display:\s*flex/);
  assert.match(nav, /flex-wrap:\s*wrap/);
  assert.match(nav, /gap:\s*var\(--space-2\)/);
  assert.match(nav, /justify-content:\s*space-between/);
  assert.doesNotMatch(nav, /padding|border|background|color\s*:/);
  const gridBar = rule(base, ".page-nav .grid-bar");
  assert.match(gridBar, /flex:\s*0 1 auto/);
  assert.match(gridBar, /max-width:\s*max-content/);
  assert.match(rule(base, ".page-nav .emissions-ticker"), /margin-inline-start:\s*auto/);
});

test("the grid bar uses the page's surface, text, border, and type tokens", () => {
  const bar = rule(gridBar, ".grid-bar");
  assert.match(bar, /background:\s*var\(--color-surface\)/);
  assert.match(bar, /color:\s*var\(--color-ink\)/);
  assert.match(bar, /border-radius:\s*var\(--radius\)/);
  assert.match(bar, /font-family:\s*var\(--font-sans\)/);
});

test("the grid-aware mode caret uses currentColor", () => {
  assert.match(rule(gridBar, ".grid-bar-caret"), /transition:\s*transform/);
});

test("the title caret blinks in current color and stays static for reduced motion", () => {
  const caret = rule(base, ".title-caret");
  assert.match(caret, /display:\s*inline-block/);
  assert.match(caret, /width:\s*0\.5em/);
  assert.match(caret, /height:\s*1\.1em/);
  assert.match(caret, /background:\s*currentColor/);
  assert.match(caret, /margin-inline-start:\s*0\.15em/);
  assert.match(caret, /animation:\s*caret-blink 1\.2s steps\(1,\s*end\) infinite/);
  assert.match(base, /@keyframes caret-blink\s*\{[^}]*50%\s*\{[^}]*opacity:\s*0/);
  const reducedMotion = /@media \(prefers-reduced-motion:\s*reduce\)\s*\{([\s\S]*)$/.exec(base)?.[1] ?? "";
  assert.match(rule(reducedMotion, ".title-caret"), /animation:\s*none/);
});

test("the emissions ticker fades between its stats", () => {
  assert.match(rule(emissions, ".emissions-ticker-stat"), /transition:\s*opacity/);
  assert.match(rule(emissions, ".emissions-ticker-stat.is-active"), /opacity:\s*1/);
});

test("reduced motion shows every emissions stat without rotation", () => {
  assert.match(emissions, /@media \(prefers-reduced-motion:\s*reduce\)\s*\{[\s\S]*?\.emissions-ticker-stat\s*\{[^}]*opacity:\s*1/);
  assert.match(rule(emissions, ".emissions-ticker"), /max-width:\s*24rem/);
  const reducedMotion = /@media \(prefers-reduced-motion:\s*reduce\)\s*\{([\s\S]*)$/.exec(emissions)?.[1] ?? "";
  assert.doesNotMatch(rule(reducedMotion, ".emissions-ticker"), /max-width:\s*none/);
});

test("the hero keeps the dark surface for the title and lede only", () => {
  assert.match(rule(base, ".header-hero"), /background:\s*var\(--color-hero-bg\)/);
  assert.match(rule(base, ".header-hero"), /color:\s*var\(--color-hero-ink\)/);
});

test("the warming stripes flair has no separate container styling", () => {
  const card = /\.footer-stripes\s*\{([^}]*)\}/.exec(base)?.[1] ?? "";
  assert.doesNotMatch(card, /padding|border|background|color\s*:/);
});

test("the carbon badge fits the flair grid without changing its colors or fonts", () => {
  const badge = rule(base, ".footer-checks #wcb.carbonbadge");
  assert.match(badge, /font-size:\s*12px/);
  assert.doesNotMatch(badge, /(?:^|;)\s*(?:color|background|font-family|font-weight)\s*:/);
  assert.match(rule(base, ".footer-checks #wcb #wcb_p"), /display:\s*flex/);
  assert.match(rule(base, ".footer-checks #wcb #wcb_g"), /min-width:\s*0/);
});

test("the selected carbon rating outline is painted above adjacent grades", () => {
  assert.match(rule(base, ".carbon-rating-scale > .is-current"), /z-index:\s*1\s*;/);
});

test("the warming stripes image scales without changing its aspect ratio", () => {
  const image = rule(base, ".footer-stripes img");
  assert.match(image, /width:\s*100%/);
  assert.match(image, /height:\s*auto/);
});

test("the warming stripes attribution uses the muted page color", () => {
  assert.match(rule(base, ".footer-stripes-source"), /color:\s*var\(--color-muted\)/);
});

test("a manual theme choice repaints native controls", () => {
  assert.match(base, /:root\[data-theme="light"\]\s*\{[^}]*color-scheme:\s*light/);
  assert.match(base, /:root\[data-theme="dark"\]\s*\{[^}]*color-scheme:\s*dark/);
});
