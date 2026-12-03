import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("index.html declares the app mount point and no third-party origins", () => {
  const html = readFileSync("index.html", "utf8");
  assert.match(html, /<main id="app">/);
  assert.match(html, /<html lang="en">/);
  assert.doesNotMatch(html, /https?:\/\//);
});

test("vite is configured for the GitHub Pages project path", async () => {
  const { default: config } = await import("../vite.config.ts");
  assert.equal(config.base, "/Green-Software-Project-Planner/");
});

test("the Pages workflow publishes dist on push to main", () => {
  const workflow = readFileSync(".github/workflows/deploy.yml", "utf8");
  assert.match(workflow, /branches: \["main"\]/);
  assert.match(workflow, /^  workflow_dispatch:$/m);
  assert.match(workflow, /actions\/upload-pages-artifact/);
  assert.match(workflow, /actions\/deploy-pages/);
  assert.match(workflow, /path: dist/);
});

test("a .nojekyll file is published so assets are served", () => {
  assert.ok(readFileSync("public/.nojekyll", "utf8") !== undefined);
});
