import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DESCRIPTION_OVERRIDES, DROP_URLS } from "../scripts/lib/curation.mjs";
import { normalise } from "../scripts/lib/resources.mjs";
import type { ResourcesDoc } from "../src/types.ts";

const doc = JSON.parse(readFileSync("src/data/resources.json", "utf8")) as ResourcesDoc;
const stageResources = doc.stages.flatMap((s) => s.groups.flatMap((g) => g.resources));
const beyondResources = doc.beyond.flatMap((b) => b.groups.flatMap((g) => g.resources));
const all = [...stageResources, ...beyondResources];

test("every curation key is already normalised, so membership cannot silently no-op", () => {
  for (const url of DROP_URLS) assert.equal(url, normalise(url), url);
  for (const url of Object.keys(DESCRIPTION_OVERRIDES)) assert.equal(url, normalise(url), url);
});

test("no dropped URL survives in the generated data", () => {
  const survivors = all.filter((r) => DROP_URLS.has(normalise(r.url))).map((r) => r.url);
  assert.deepEqual(survivors, []);
});

test("no drop lands in a stage sheet, because item tool mappings point there", () => {
  const stageUrls = new Set(stageResources.map((r) => normalise(r.url)));
  const collisions = [...DROP_URLS].filter((url) => stageUrls.has(url));
  assert.deepEqual(collisions, []);
});

test("every description override resolves to a surviving resource", () => {
  const urls = new Set(all.map((r) => normalise(r.url)));
  const stale = Object.keys(DESCRIPTION_OVERRIDES).filter((url) => !urls.has(url));
  assert.deepEqual(stale, []);
});

test("every override is actually applied", () => {
  for (const [url, description] of Object.entries(DESCRIPTION_OVERRIDES)) {
    const resource = all.find((r) => normalise(r.url) === url);
    assert.ok(resource, `no resource for ${url}`);
    assert.equal(resource.description, description, url);
  }
});

test("no description carries an internal editorial note", () => {
  const banned = /bookmark|saved separately|kept for completeness|vendor content|networking only|no further detail|content is unidentified|record it as such|title only/i;
  const offenders = all.filter((r) => banned.test(r.description)).map((r) => `${r.name}: ${r.description}`);
  assert.deepEqual(offenders, []);
});

test("the named off-topic resources are gone", () => {
  const names = new Set(all.map((r) => r.name));
  for (const name of ["Garbology NYC", "Ask Professor Green", "Poets for Science", "Branch — A Just and Sustainable Internet for All"]) {
    assert.ok(!names.has(name), `${name} should have been dropped`);
  }
});

test("on-topic Maven courses are kept", () => {
  const urls = all.map((r) => normalise(r.url));
  assert.ok(urls.some((url) => url.startsWith("https://maven.com/p/d3010c")));
  assert.ok(urls.some((url) => url.startsWith("https://maven.com/p/e0be94")));
});
