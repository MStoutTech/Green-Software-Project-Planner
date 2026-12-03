import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { escapeHtml, renderItemText } from "../src/ui/escape.ts";
import { renderBoard } from "../src/ui/board.ts";
import { DEFAULT_STATE } from "../src/model/state.ts";
import { ITEM_RESOURCES } from "../src/data/item-resources.ts";
import type { KanbanDoc, ResourcesDoc } from "../src/types.ts";

const doc = JSON.parse(readFileSync("src/data/kanban.json", "utf8")) as KanbanDoc;
const resources = JSON.parse(readFileSync("src/data/resources.json", "utf8")) as ResourcesDoc;

function stageResources(stage: number) {
  const groups = resources.stages.find((entry) => entry.stage === stage)!.groups;
  const tools = groups.filter((group) => group.heading === null).flatMap((group) => group.resources);
  const articles = groups.filter((group) => group.heading !== null).flatMap((group) => group.resources);
  return { tools, articles };
}

test("escapeHtml neutralises the five dangerous characters", () => {
  assert.equal(escapeHtml('<script>&"\''), "&lt;script&gt;&amp;&quot;&#39;");
});

test("renderItemText escapes first, then marks backticked spans as code", () => {
  assert.equal(renderItemText("use `srcset` <b>"), "use <code>srcset</code> &lt;b&gt;");
});

test("renderItemText leaves an unmatched backtick as literal text", () => {
  assert.equal(renderItemText("a ` b"), "a ` b");
});

test("renderItemText does not let a code span smuggle markup", () => {
  assert.equal(renderItemText("`<img onerror=x>`"), "<code>&lt;img onerror=x&gt;</code>");
});

test("the board renders one section per stage", () => {
  const html = renderBoard(doc, DEFAULT_STATE, resources);
  assert.equal((html.match(/<section class="lane[ "]/g) ?? []).length, 8);
});

test("the card appears in exactly one lane", () => {
  const html = renderBoard(doc, DEFAULT_STATE, resources);
  assert.equal((html.match(/class="card"/g) ?? []).length, 1);
  assert.match(html, /aria-current="step"/);
});

test("only the active lane renders its checklist", () => {
  const html = renderBoard(doc, DEFAULT_STATE, resources);
  assert.equal((html.match(/type="checkbox"/g) ?? []).length, 14);
});

test("every item in the active lane renders, active or inactive", () => {
  const html = renderBoard(doc, DEFAULT_STATE, resources);
  assert.equal((html.match(/class="item[ "]/g) ?? []).length, 14);
});

test("an IF item whose flags are absent renders disabled with its reason", () => {
  const html = renderBoard(doc, { ...DEFAULT_STATE, flags: [] }, resources);
  assert.match(html, /class="item item--inactive"/);
  assert.match(html, /<input[^>]*disabled/);
  assert.match(html, /class="item-reason">Not applicable: this project declares no/);
});

test("an inactive item's reason is wired to its input", () => {
  const html = renderBoard(doc, { ...DEFAULT_STATE, flags: [] }, resources);
  const input = html.match(/<input[^>]*disabled[^>]*>/)?.[0] ?? "";
  const describedBy = input.match(/aria-describedby="([^"]+)"/)?.[1];
  assert.ok(describedBy, "disabled input has no aria-describedby");
  assert.match(html, new RegExp(`id="${describedBy}"`));
});

test("an IF item whose flags are present renders enabled", () => {
  const html = renderBoard(doc, { ...DEFAULT_STATE, flags: ["ai"] }, resources);
  assert.match(html, /id="s1-10"[^>]*>/);
  assert.doesNotMatch(html, /id="s1-10"[^>]*disabled/);
});

test("a lane with no inactive items renders no reason text", () => {
  const html = renderBoard(
    doc,
    { ...DEFAULT_STATE, flags: ["ai", "auth", "traffic", "third-party"] },
    resources,
  );
  assert.doesNotMatch(html, /class="item-reason"/);
});

test("checked items render as checked", () => {
  const html = renderBoard(doc, { ...DEFAULT_STATE, checked: ["s1-1"] }, resources);
  assert.match(html, /id="s1-1"[^>]*checked/);
});

test("an inactive lane summarizes how many of its items are checked", () => {
  const html = renderBoard(doc, { ...DEFAULT_STATE, stage: 2, checked: ["s1-1", "s2-1"] }, resources);
  assert.match(html, /1 of 14 items checked/);
  assert.doesNotMatch(html, /1 of 18 items checked/);
});

test("the flag prefix is stripped from the visible label", () => {
  const html = renderBoard(doc, { ...DEFAULT_STATE, flags: ["ai"] }, resources);
  assert.doesNotMatch(html, /<label[^>]*>`ai`/);
  assert.match(html, /class="flag">ai</);
});

test("each checklist item carries its own tools dropdown", () => {
  const html = renderBoard(doc, DEFAULT_STATE, resources);
  const stage = doc.stages.find((entry) => entry.number === DEFAULT_STATE.stage)!;
  const withTools = stage.items.filter((item) => (ITEM_RESOURCES[item.id] ?? []).length > 0);
  assert.equal((html.match(/class="dropdown dropdown--item"/g) ?? []).length, withTools.length);
  for (const item of withTools) {
    assert.match(html, new RegExp(`data-dropdown="item-${item.id}"`));
  }
});

test("no stage-wide tools dropdown is rendered any more", () => {
  const html = renderBoard(doc, DEFAULT_STATE, resources);
  assert.doesNotMatch(html, /dropdown--tools/);
  assert.doesNotMatch(html, /Tools for this stage/);
});

test("the articles dropdown stays in the aside", () => {
  const html = renderBoard(doc, DEFAULT_STATE, resources);
  assert.match(html, /<details class="dropdown dropdown--articles" data-dropdown="articles">/);
  assert.equal((html.match(/<details class="dropdown/g) ?? []).length, 15);
});

test("the active lane carries exactly its own resource links", () => {
  const html = renderBoard(doc, DEFAULT_STATE, resources);
  const { tools, articles } = stageResources(DEFAULT_STATE.stage);
  const stage = doc.stages.find((entry) => entry.number === DEFAULT_STATE.stage)!;
  const attached = stage.items.reduce(
    (total, item) => total + (ITEM_RESOURCES[item.id] ?? []).length,
    0,
  );
  assert.equal((html.match(/class="resource-link"/g) ?? []).length, attached + articles.length);
  assert.ok(tools.length > 0);
});

test("every stage's articles are reachable by moving the card", () => {
  for (const stage of doc.stages) {
    const html = renderBoard(doc, { ...DEFAULT_STATE, stage: stage.number }, resources);
    const { articles } = stageResources(stage.number);
    if (articles.length === 0) {
      assert.doesNotMatch(html, /data-dropdown="articles"/);
      continue;
    }
    assert.match(html, /data-dropdown="articles"/);
  }
});

test("the card shows the selected flags as chips", () => {
  const html = renderBoard(doc, { ...DEFAULT_STATE, flags: ["ai", "auth"] }, resources);
  assert.match(html, /<ul class="chips" aria-label="Project flags">/);
  assert.equal((html.match(/<li class="chip">/g) ?? []).length, 2);
  assert.match(html, /<li class="chip">AI capability<\/li>/);
});

test("the card says so when no flags are set", () => {
  const html = renderBoard(doc, { ...DEFAULT_STATE, flags: [] }, resources);
  assert.match(html, /class="chips-empty">No flags set</);
});

test("each item carries an illustrative estimate line", () => {
  const html = renderBoard(doc, DEFAULT_STATE, resources);
  assert.equal((html.match(/class="item-estimate"/g) ?? []).length, 14);
  assert.match(html, /Illustrative estimate: \d+%–\d+%/);
});

test("no rendered link is missing rel or target", () => {
  const html = renderBoard(doc, DEFAULT_STATE, resources);
  for (const tag of html.match(/<a [^>]*>/g) ?? []) {
    assert.match(tag, /rel="noopener noreferrer"/);
    assert.match(tag, /target="_blank"/);
  }
});

test("the active lane wraps its card in an observable slot", () => {
  const html = renderBoard(doc, DEFAULT_STATE, resources);
  assert.equal((html.match(/class="card-slot" data-card-slot/g) ?? []).length, 1);
  assert.match(html, /<div class="card-slot" data-card-slot><article class="card"/);
});

test("the aside carries a sentinel above the articles dropdown", () => {
  const html = renderBoard(doc, DEFAULT_STATE, resources);
  assert.match(html, /<aside class="detail-aside"[^>]*><div class="card-sentinel" aria-hidden="true"><\/div>/);
});

test("the sentinel is hidden from assistive technology", () => {
  const html = renderBoard(doc, DEFAULT_STATE, resources);
  assert.match(html, /class="card-sentinel" aria-hidden="true"/);
});

test("the detail title is wrapped so it can truncate", () => {
  const html = renderBoard(doc, DEFAULT_STATE, resources);
  assert.match(
    html,
    /<h2 id="detail-title" title="[^"]+"><span class="lane-number">\d<\/span><span class="detail-title">[^<]+<\/span><\/h2>/,
  );
});
