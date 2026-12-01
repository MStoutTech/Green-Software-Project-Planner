import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import type { ResourcesDoc } from "../src/types.ts";

const doc = JSON.parse(readFileSync("src/data/resources.json", "utf8")) as ResourcesDoc;
const stageResources = doc.stages.flatMap((s) => s.groups.flatMap((g) => g.resources));
const beyondResources = doc.beyond.flatMap((b) => b.groups.flatMap((g) => g.resources));

test("258 stage resources across the eight stages", () => {
  assert.deepEqual(
    doc.stages.map((s) => s.groups.flatMap((g) => g.resources).length),
    [92, 44, 17, 34, 16, 18, 35, 2],
  );
  assert.equal(stageResources.length, 258);
});

test("100 beyond-the-board resources across five sheets", () => {
  assert.deepEqual(
    doc.beyond.map((b) => b.sheet),
    ["Organizations", "Communities & Events", "Learning & Certifications", "Jobs", "News & Media"],
  );
  assert.deepEqual(
    doc.beyond.map((b) => b.groups.flatMap((g) => g.resources).length),
    [52, 10, 20, 7, 11],
  );
  assert.equal(beyondResources.length, 100);
});

test("358 resources in total", () => {
  assert.equal(stageResources.length + beyondResources.length, 358);
});

test("every resource has an https URL, a name and a description", () => {
  for (const r of [...stageResources, ...beyondResources]) {
    assert.match(r.url, /^https:\/\//, `${r.name} has a non-https URL`);
    assert.ok(r.name.length > 0);
    assert.ok(r.description.length > 0, `${r.name} has no description`);
  }
});

test("no URL appears twice", () => {
  const urls = [...stageResources, ...beyondResources].map((r) => r.url.replace(/\/$/, "").toLowerCase());
  assert.equal(new Set(urls).size, urls.length);
});

test("no resource is flagged, because the workbook is clean", () => {
  const flagged = [...stageResources, ...beyondResources].filter((r) => r.flags.length > 0);
  assert.deepEqual(flagged.map((r) => `${r.name}: ${r.flags.join(",")}`), []);
});

test("every resource carries a flags array, even when empty", () => {
  for (const r of [...stageResources, ...beyondResources]) {
    assert.ok(Array.isArray(r.flags), `${r.name} has no flags array`);
  }
});

test("the Articles divider becomes a group heading, never a resource", () => {
  const ideation = doc.stages[0];
  assert.ok(ideation);
  assert.deepEqual(
    ideation.groups.map((g) => g.heading),
    [null, "Articles"],
  );
  assert.equal(ideation.groups[0]?.resources.length, 79);
  assert.equal(ideation.groups[1]?.resources.length, 13);
  for (const r of ideation.groups.flatMap((g) => g.resources)) {
    assert.notEqual(r.name, "Articles");
  }
});

test("sheets with no divider produce a single null-heading group", () => {
  const testing = doc.stages[4];
  assert.ok(testing);
  assert.equal(testing.groups.length, 1);
  assert.equal(testing.groups[0]?.heading, null);
  assert.equal(testing.groups[0]?.resources.length, 16);
});
