import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ICON_SPRITE } from "../src/ui/icons.ts";

const css = readFileSync("src/styles/tokens.css", "utf8");

function block(source: string, start: number): string {
  const open = source.indexOf("{", start);
  let depth = 0;
  for (let i = open; i < source.length; i++) {
    if (source[i] === "{") depth++;
    else if (source[i] === "}") {
      depth--;
      if (depth === 0) return source.slice(open + 1, i);
    }
  }
  throw new Error("unbalanced braces");
}

const lightStart = css.indexOf(":root");
const darkStart = css.indexOf("@media (prefers-color-scheme: dark)");
const light = block(css, lightStart);
const dark = block(css, darkStart);

function tokens(source: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of source.matchAll(/--([a-z-]+):\s*(#[0-9a-f]{6})/gi)) {
    out[m[1]!] = m[2]!.toLowerCase();
  }
  return out;
}

function tokenValue(name: string): string | undefined {
  return css.match(new RegExp(`--${name}:\\s*([^;]+);`))?.[1]?.trim();
}

function luminance(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const channel = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return (
    0.2126 * channel((n >> 16) & 255) +
    0.7152 * channel((n >> 8) & 255) +
    0.0722 * channel(n & 255)
  );
}

function ratio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

const L = tokens(light);
const D = tokens(dark);

test("light mode pins every color token to the plan values", () => {
  for (const [token, value] of [
    ["color-bg", "#e4f8fa"],
    ["color-surface", "#f2fcfc"],
    ["color-ink", "#1d1c18"],
    ["color-muted", "#3c3f2a"],
    ["color-line", "#818650"],
    ["color-accent", "#616a3f"],
    ["color-accent-soft", "#dcf6d6"],
    ["color-warn", "#b0af6a"],
    ["color-info", "#d1e2d9"],
    ["color-focus", "#616a3f"],
  ] as const) {
    assert.equal(L[token], value, `light --${token}`);
  }
});

test("dark mode pins every color token to the plan values", () => {
  for (const [token, value] of [
    ["color-bg", "#1d1c18"],
    ["color-surface", "#2d2c28"],
    ["color-ink", "#e4f8fa"],
    ["color-muted", "#c6c896"],
    ["color-line", "#7d7c4d"],
    ["color-accent", "#9baf78"],
    ["color-accent-soft", "#313324"],
    ["color-warn", "#42412c"],
    ["color-info", "#4b523e"],
    ["color-focus", "#9baf78"],
  ] as const) {
    assert.equal(D[token], value, `dark --${token}`);
  }
});

test("spacing tokens match the plan values", () => {
  for (const [token, value] of [
    ["space-1", "0.25rem"],
    ["space-2", "0.5rem"],
    ["space-3", "0.75rem"],
    ["space-4", "1rem"],
    ["space-5", "1.5rem"],
    ["space-6", "2rem"],
  ] as const) {
    assert.equal(tokenValue(token), value, `--${token}`);
  }
});

test("dimension tokens match the plan values", () => {
  for (const [token, value] of [
    ["radius", "12px"],
    ["radius-sm", "6px"],
    ["border-thin", "1px"],
    ["measure", "68ch"],
  ] as const) {
    assert.equal(tokenValue(token), value, `--${token}`);
  }
});

test("body text clears 4.5:1 on every light surface", () => {
  for (const bg of ["color-bg", "color-surface", "color-accent-soft", "color-warn", "color-info"]) {
    assert.ok(ratio(L["color-ink"]!, L[bg]!) >= 4.5, `ink on ${bg}`);
  }
});

test("muted text clears 4.5:1 on every light surface", () => {
  for (const bg of ["color-bg", "color-surface", "color-accent-soft", "color-warn", "color-info"]) {
    assert.ok(ratio(L["color-muted"]!, L[bg]!) >= 4.5, `muted on ${bg}`);
  }
});

test("accent text clears 4.5:1 on the light page and surface", () => {
  assert.ok(ratio(L["color-accent"]!, L["color-bg"]!) >= 4.5);
  assert.ok(ratio(L["color-accent"]!, L["color-surface"]!) >= 4.5);
});

test("body text clears 4.5:1 on every dark surface", () => {
  for (const bg of ["color-bg", "color-surface", "color-accent-soft", "color-warn", "color-info"]) {
    assert.ok(ratio(D["color-ink"]!, D[bg]!) >= 4.5, `ink on ${bg}`);
  }
});

test("muted text clears 4.5:1 on every dark surface", () => {
  for (const bg of ["color-bg", "color-surface", "color-accent-soft", "color-warn", "color-info"]) {
    assert.ok(ratio(D["color-muted"]!, D[bg]!) >= 4.5, `muted on ${bg}`);
  }
});

test("accent text clears 4.5:1 on the dark page and surface", () => {
  assert.ok(ratio(D["color-accent"]!, D["color-bg"]!) >= 4.5);
  assert.ok(ratio(D["color-accent"]!, D["color-surface"]!) >= 4.5);
});

test("the focus ring clears 3:1 against both backgrounds", () => {
  assert.ok(ratio(L["color-focus"]!, L["color-bg"]!) >= 3);
  assert.ok(ratio(L["color-focus"]!, L["color-surface"]!) >= 3);
  assert.ok(ratio(D["color-focus"]!, D["color-bg"]!) >= 3);
  assert.ok(ratio(D["color-focus"]!, D["color-surface"]!) >= 3);
});

test("borders clear 3:1 against the page so they are visible", () => {
  assert.ok(ratio(L["color-line"]!, L["color-bg"]!) >= 3);
  assert.ok(ratio(D["color-line"]!, D["color-bg"]!) >= 3);
});

test("tokens.css loads no webfont", () => {
  assert.doesNotMatch(css, /fonts\.googleapis|@import\s+url|@font-face/);
});

test("the icon sprite is outline-only and shares one viewBox", () => {
  const symbols = [...ICON_SPRITE.matchAll(/<symbol[^>]*id="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(symbols.sort(), [
    "icon-arrow-left", "icon-arrow-right", "icon-ban", "icon-bolt", "icon-check",
    "icon-clock", "icon-database", "icon-external", "icon-info", "icon-leaf", "icon-ruler",
  ]);
  assert.equal(new Set([...ICON_SPRITE.matchAll(/viewBox="([^"]+)"/g)].map((m) => m[1])).size, 1);
  for (const path of ICON_SPRITE.matchAll(/<path\b[^>]*>/g)) {
    assert.match(path[0], /stroke="currentColor"/);
  }
  assert.doesNotMatch(ICON_SPRITE, /fill="(?!none)/);
  assert.doesNotMatch(ICON_SPRITE, /href="http|src="http/);
});

test("the sprite uses whole-number coordinates only", () => {
  const coords = ICON_SPRITE.match(/\d+\.\d+/g) ?? [];
  assert.deepEqual(coords, []);
});

const manualDarkStart = css.indexOf(':root[data-theme="dark"]');
const manualDark = manualDarkStart === -1 ? "" : block(css, manualDarkStart);
const MD = tokens(manualDark);

test("the three new tokens exist in both modes", () => {
  for (const token of ["color-hero-muted", "color-disabled-bg", "color-disabled-ink"]) {
    assert.ok(L[token], `light --${token} missing`);
    assert.ok(D[token], `dark --${token} missing`);
  }
});

test("the new tokens are pinned to the design values", () => {
  assert.equal(L["color-hero-muted"], "#c6c896");
  assert.equal(D["color-hero-muted"], "#c6c896");
  assert.equal(L["color-disabled-bg"], "#e9f2f0");
  assert.equal(D["color-disabled-bg"], "#26251f");
  assert.equal(L["color-disabled-ink"], "#5f6152");
  assert.equal(D["color-disabled-ink"], "#9a9b7c");
});

test("secondary hero text clears 4.5:1 on the hero in both modes", () => {
  assert.ok(ratio(L["color-hero-muted"]!, L["color-hero-bg"]!) >= 4.5);
  assert.ok(ratio(D["color-hero-muted"]!, D["color-hero-bg"]!) >= 4.5);
});

test("disabled text clears 4.5:1 on its own surface and on the page", () => {
  for (const [set, name] of [[L, "light"], [D, "dark"]] as const) {
    assert.ok(ratio(set["color-disabled-ink"]!, set["color-disabled-bg"]!) >= 4.5, `${name} on disabled bg`);
    assert.ok(ratio(set["color-disabled-ink"]!, set["color-bg"]!) >= 4.5, `${name} on page bg`);
    assert.ok(ratio(set["color-disabled-ink"]!, set["color-surface"]!) >= 4.5, `${name} on surface`);
  }
});

test("the manual dark block mirrors the media-query dark block", () => {
  assert.ok(manualDarkStart !== -1, "no :root[data-theme=\"dark\"] block");
  for (const token of Object.keys(D)) {
    assert.equal(MD[token], D[token], `--${token} differs between dark paths`);
  }
});

test("a manual light choice overrides the OS dark preference", () => {
  assert.match(css, /@media \(prefers-color-scheme: dark\) \{\s*:root:not\(\[data-theme="light"\]\)/);
});
