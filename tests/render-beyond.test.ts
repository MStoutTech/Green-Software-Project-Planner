import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { renderBeyond, renderStretch } from "../src/ui/beyond.ts";
import { STRETCH_TOOLS } from "../src/data/stretch.ts";
import type { BeyondSheet } from "../src/types.ts";

const beyond = JSON.parse(readFileSync("src/data/resources.json", "utf8")).beyond as BeyondSheet[];
const BASE_URL = "/Green-Software-Project-Planner/";

test("beyond renders one dropdown per sheet", () => {
  const html = renderBeyond(beyond);
  assert.equal((html.match(/<details class="dropdown dropdown--sheet"/g) ?? []).length, 5);
});

test("beyond names each sheet in its summary", () => {
  const html = renderBeyond(beyond);
  for (const sheet of beyond) {
    const escaped = sheet.sheet.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    assert.match(html, new RegExp(escaped.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
});

test("beyond renders every resource link", () => {
  const html = renderBeyond(beyond);
  const total = beyond.reduce(
    (sum, sheet) => sum + sheet.groups.reduce((count, group) => count + group.resources.length, 0),
    0,
  );
  assert.equal((html.match(/class="resource-link"/g) ?? []).length, total);
});

test("beyond marks group headings with the group-heading class", () => {
  const html = renderBeyond(beyond);
  assert.match(html, /<h4 class="group-heading">Articles<\/h4>/);
});

test("beyond renders no heading element for an ungrouped list", () => {
  const html = renderBeyond(beyond);
  assert.doesNotMatch(html, /<h4 class="group-heading"><\/h4>/);
});

test("stretch renders as footer content, not a bordered section", () => {
  const html = renderStretch(STRETCH_TOOLS, BASE_URL);
  assert.match(html, /^<div class="footer-checks">/);
  assert.doesNotMatch(html, /<section/);
});

test("stretch lists every tool as an external link", () => {
  const html = renderStretch(STRETCH_TOOLS, BASE_URL);
  assert.equal((html.match(/class="stretch-link"/g) ?? []).length, 9);
  for (const tag of html.match(/<a [^>]*>/g) ?? []) {
    assert.match(tag, /rel="noopener noreferrer"/);
    assert.match(tag, /target="_blank"/);
  }
});

test("stretch is headed Website Flair with no subtitle", () => {
  const html = renderStretch(STRETCH_TOOLS, BASE_URL);
  assert.match(html, /<h2 id="stretch-title">Website Flair<\/h2>/);
  assert.doesNotMatch(html, /<p>/);
  assert.doesNotMatch(html, /optional/i);
  assert.doesNotMatch(html, /third party/i);
});

test("Branch and Warming Watch are no longer listed as tools", () => {
  const names = STRETCH_TOOLS.map((tool) => tool.name);
  assert.ok(!names.includes("Branch"));
  assert.ok(!names.includes("Warming Watch"));
});

test("the warming stripes card uses an accessible local SVG in the flair grid", () => {
  const html = renderStretch(STRETCH_TOOLS, BASE_URL);
  assert.doesNotMatch(html, /<iframe/);
  assert.match(html, /<ul aria-label="Website flair">[\s\S]*<li class="footer-stripes">[\s\S]*<figure/);
  assert.match(html, /<img src="\/Green-Software-Project-Planner\/warming-stripes-los-angeles\.svg" alt="[^"]+"/);
  assert.match(html, /<figcaption>[\s\S]*Los Angeles[\s\S]*1950–2025[\s\S]*Copernicus ERA5 via World Bank CCKP[\s\S]*Warming Watch/);
});

test("the warming stripes SVG retains the artwork aspect ratio without its footer", () => {
  const svg = readFileSync("public/warming-stripes-los-angeles.svg", "utf8");
  assert.match(svg, /viewBox="0 0 1600 336"/);
  assert.match(svg, /width="1600" height="336"/);
});

test("stretch escapes tool names and descriptions", () => {
  const html = renderStretch([{ name: "<b>", url: "https://example.com", tells: "a & b" }], BASE_URL);
  assert.match(html, /&lt;b&gt;/);
  assert.match(html, /a &amp; b/);
});
