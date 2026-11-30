import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("index.html declares the app mount point and no third-party origins", () => {
  const html = readFileSync("index.html", "utf8");
  assert.match(html, /<main id="app">/);
  assert.match(html, /<html lang="en">/);
  assert.doesNotMatch(html, /https?:\/\//);
});
