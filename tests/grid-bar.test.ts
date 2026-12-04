import { test } from "node:test";
import assert from "node:assert/strict";
import { renderGridBar } from "../src/ui/grid-bar.ts";

test("the grid bar renders the supplied level and accessible controls", () => {
  const html = renderGridBar("high");
  assert.match(html, /data-level="high"/);
  assert.match(html, /Your local grid: Dirtier than average\./);
  assert.match(html, /aria-label="About the grid-aware level"/);
  assert.match(html, /aria-controls="grid-bar-popover"/);
  assert.match(html, /class="grid-bar-popover" id="grid-bar-popover" role="tooltip" hidden/);
});

test("manual mode renders its selected level", () => {
  const html = renderGridBar("low", { auto: false, manualLevel: "moderate" });
  assert.match(html, /data-level="moderate"/);
  assert.match(html, /class="grid-bar-toggle" data-grid-mode[^>]*><span>Manual: Moderate<\/span>/);
  assert.match(html, /data-grid-level="moderate" aria-pressed="true"/);
});
