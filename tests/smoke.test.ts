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

test("the footer is rendered once and kept across re-renders", () => {
  // Rebuilding the footer would detach the Warming Watch iframe and restart its
  // navigation on every interaction, so render() must move the existing node.
  const main = readFileSync("src/main.ts", "utf8");
  assert.match(main, /const FOOTER_HTML = `<footer class="page-footer">/);
  assert.doesNotMatch(main, /app\.innerHTML\s*=/);
  assert.match(main, /app\.insertBefore\(next\.content, footer\)/);
});

test("the Digital Beacon badge link is refreshed when the vendor replaces its content", () => {
  const main = readFileSync("src/main.ts", "utf8");
  assert.match(main, /new MutationObserver\(linkBeaconBadge\)/);
  assert.match(main, /beaconLink\.href = "https:\/\/digitalbeacon\.co\/"/);
  assert.match(main, /observe\(beaconBadge, \{ childList: true \}\)/);
});
