import { test } from "node:test";
import assert from "node:assert/strict";
import { renderHeader } from "../src/ui/header.ts";

test("the header renders the grid-aware bar with the supplied level", () => {
  const html = renderHeader("system", "high");
  assert.match(html, /<gaw-info-bar data-gaw-level="high"/);
});

test("the bar credits branch.climateaction.tech", () => {
  const html = renderHeader("system", "low");
  assert.match(html, /data-learn-more-link="https:\/\/branch\.climateaction\.tech\/"/);
  assert.match(html, /branch\.climateaction\.tech\//);
});

test("the bar says the level is an approximation", () => {
  const html = renderHeader("system", "low");
  assert.match(html, /authored approximation/i);
  assert.match(html, /not live grid data/i);
});

test("the theme toggle states the current mode and is not a pressed button", () => {
  const html = renderHeader("dark", "low");
  assert.match(html, /<button type="button" class="theme-toggle" data-theme-toggle>Theme: Dark<\/button>/);
  assert.doesNotMatch(html, /aria-pressed/);
});

test("the header keeps the title and the lede", () => {
  const html = renderHeader("system", "low");
  assert.match(html, /<h1>Green Software Planner<\/h1>/);
  assert.match(html, /Use this 8 stage example framework/);
});
