import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { STRETCH_TOOLS } from "../src/data/stretch.ts";
import { renderBeyond, renderStretch } from "../src/ui/beyond.ts";
import type { ResourcesDoc } from "../src/types.ts";

const resources = JSON.parse(readFileSync("src/data/resources.json", "utf8")) as ResourcesDoc;

test("eleven stretch tools, all https, all with a description", () => {
  assert.equal(STRETCH_TOOLS.length, 11);
  for (const t of STRETCH_TOOLS) {
    assert.match(t.url, /^https:\/\//);
    assert.ok(t.tells.length > 0);
  }
});

test("the stretch panel links out and never embeds", () => {
  const html = renderStretch(STRETCH_TOOLS);
  assert.equal((html.match(/class="stretch-link"/g) ?? []).length, 11);
  assert.doesNotMatch(html, /<iframe|<script|<embed|<object/);
  for (const tag of html.match(/<a [^>]*>/g) ?? []) {
    assert.match(tag, /rel="noopener noreferrer"/);
    assert.match(tag, /target="_blank"/);
  }
});

test("the stretch panel says these are optional third-party checks", () => {
  const html = renderStretch(STRETCH_TOOLS);
  assert.match(html, /optional/i);
  assert.match(html, /third part/i);
});

test("beyond the board renders five collapsible sheets", () => {
  const html = renderBeyond(resources.beyond);
  assert.equal((html.match(/<details/g) ?? []).length, 5);
  assert.equal((html.match(/class="resource-link"/g) ?? []).length, 100);
});

test("beyond the board keeps the Articles divider as a heading", () => {
  const html = renderBeyond(resources.beyond);
  assert.match(html, /<h4>Articles<\/h4>/);
});

test("beyond the board escapes resource names", () => {
  const html = renderBeyond([
    {
      sheet: "Test",
      groups: [
        {
          heading: null,
          resources: [{ name: "<b>x</b>", url: "https://e.test/", description: "d", flags: [] }],
        },
      ],
    },
  ]);
  assert.match(html, /&lt;b&gt;x&lt;\/b&gt;/);
  assert.doesNotMatch(html, /<b>x<\/b>/);
});
