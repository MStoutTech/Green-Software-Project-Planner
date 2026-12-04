import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildReport } from "../src/model/emissions.ts";
import type { ExternalEmissions, MeasuredEmissions } from "../src/model/emissions.ts";
import { renderHeader } from "../src/ui/header.ts";

const external = JSON.parse(readFileSync("src/data/emissions-external.json", "utf8")) as ExternalEmissions;
const measured: MeasuredEmissions = {
  measuredAt: "2026-12-03T10:00:00.000Z",
  assets: [],
  totalGzippedBytes: 60_000,
  requestCount: 3,
};
const report = buildReport(measured, external);
const header = (theme: Parameters<typeof renderHeader>[0], level: Parameters<typeof renderHeader>[1]) =>
  renderHeader(theme, level, report);

test("the header renders the grid-aware bar with the supplied level", () => {
  const html = header("system", "high");
  assert.match(html, /<div class="grid-bar" data-grid-bar data-level="high">/);
});

test("the bar credits branch.climateaction.tech", () => {
  const html = header("system", "low");
  assert.match(html, /href="https:\/\/branch\.climateaction\.tech\/"/);
  assert.match(html, /branch\.climateaction\.tech\//);
});

test("the bar says the level is an approximation", () => {
  const html = header("system", "low");
  assert.match(html, /authored approximation/i);
  assert.match(html, /not live grid data/i);
});

test("the bar keeps its information button visible and first", () => {
  const html = header("system", "low");
  assert.match(
    html,
    /<div class="grid-bar"[^>]*><button type="button" class="grid-bar-info" aria-expanded="false" aria-controls="grid-bar-popover" aria-label="About the grid-aware level">/,
  );
});

test("the bar includes a current-color mode caret and manual level options", () => {
  const html = header("system", "low");
  assert.match(html, /<button type="button" class="grid-bar-toggle" data-grid-mode aria-expanded="false"/);
  assert.match(html, /<svg[^>]*class="grid-bar-caret"[^>]*aria-hidden="true"/);
  assert.match(html, /stroke="currentColor"/);
  assert.match(html, /data-grid-level="low"/);
  assert.match(html, /data-grid-level="moderate"/);
  assert.match(html, /data-grid-level="high"/);
});

test("the theme toggle states the current mode and is not a pressed button", () => {
  const html = header("dark", "low");
  const themeToggle = /<button type="button" class="theme-toggle" data-theme-toggle>Theme: Dark<\/button>/.exec(html);
  assert.ok(themeToggle);
  assert.doesNotMatch(themeToggle[0], /aria-pressed/);
});

test("the header keeps the title and the lede", () => {
  const html = header("system", "low");
  assert.match(html, /<h1>Green Software Planner<span class="title-caret" aria-hidden="true"><\/span><\/h1>/);
  assert.match(html, /Use this 8 stage example framework/);
});

test("the page controls sit in a nav above the title container", () => {
  const html = header("system", "low");
  const nav = /<nav class="page-nav" aria-label="Page controls">([\s\S]*?)<\/nav>/.exec(html);
  assert.ok(nav, "no page-nav");
  assert.match(nav[1]!, /<div class="grid-bar"/);
  assert.match(nav[1]!, /class="emissions-ticker" data-emissions-ticker/);
  assert.match(nav[1]!, /data-theme-toggle/);
  assert.ok(nav[1]!.indexOf('<div class="grid-bar"') < nav[1]!.indexOf("data-theme-toggle"));
  assert.ok(nav[1]!.indexOf("data-theme-toggle") < nav[1]!.indexOf('class="emissions-ticker"'));
  assert.ok(html.indexOf("<nav") < html.indexOf("<h1>"), "nav must precede the title");
  assert.doesNotMatch(nav[1]!, /<h1>/);
});
