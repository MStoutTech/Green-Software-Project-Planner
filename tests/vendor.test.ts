import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync("src/vendor/gaw-info-bar.mjs", "utf8");

test("the vendored bundle records its provenance", () => {
  assert.match(source, /@greenweb\/gaw-info-bar v1\.2\.1/);
  assert.match(source, /MIT/);
  assert.match(source, /Retrieved: 2026-12-03/);
});

test("the vendored bundle makes no network request", () => {
  assert.doesNotMatch(source, /\bfetch\s*\(/);
  assert.doesNotMatch(source, /XMLHttpRequest/);
  assert.doesNotMatch(source, /\bimport\s*\(/);
  assert.doesNotMatch(source, /navigator\.sendBeacon/);
});

test("the vendored bundle stays inside the budget", () => {
  assert.ok(Buffer.byteLength(source) < 60 * 1024, "vendored bundle grew past 60 KB");
});

test("the vendored file is the real bundle, not a re-export shim", () => {
  // A shim is ~200 bytes and re-exports from a CDN path, which would make a
  // network request at runtime. The real bundle is ~50 KB and self-contained.
  assert.ok(Buffer.byteLength(source) > 40 * 1024, "vendored file is too small to be the bundle");
  assert.match(source, /customElements\.define/);
  assert.doesNotMatch(source, /from\s*["']https?:\/\//);
});
