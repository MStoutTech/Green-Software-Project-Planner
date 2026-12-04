import { test } from "node:test";
import assert from "node:assert/strict";
import { renderImpact } from "../src/ui/impact-readout.ts";
import { estimate } from "../src/model/impact.ts";

test("impact names the methodology in its heading", () => {
  const html = renderImpact(estimate([]), 0);
  assert.match(html, /<h2>Estimated change methodology<\/h2>/);
});

test("impact says nothing is checked yet when the list is empty", () => {
  const html = renderImpact(estimate([]), 0);
  assert.match(html, /No items checked/);
});

test("impact reports the checked count with correct pluralisation", () => {
  assert.match(renderImpact(estimate(["s1-1"]), 1), /1 item checked/);
  assert.match(renderImpact(estimate(["s1-1", "s1-2"]), 2), /2 items checked/);
});

test("impact renders a headline range once items are checked", () => {
  const html = renderImpact(estimate(["s1-1", "s1-2", "s1-3"]), 3);
  assert.match(html, /class="headline-value">\d+% to \d+%/);
});

test("impact renders one row per reduction category", () => {
  const html = renderImpact(estimate([]), 0);
  assert.equal((html.match(/class="cat"/g) ?? []).length, 5);
  for (const label of ["Less data sent", "Less compute", "Less time running", "Cleaner energy", "Avoided entirely"]) {
    assert.match(html, new RegExp(label));
  }
});

test("an untouched category shows an em dash instead of a range", () => {
  const html = renderImpact(estimate([]), 0);
  assert.match(html, /class="cat-value">—</);
});

test("every category carries an info button and a tooltip", () => {
  const html = renderImpact(estimate([]), 0);
  assert.equal((html.match(/class="info-btn"/g) ?? []).length, 5);
  assert.equal((html.match(/class="info-tip" role="tooltip"/g) ?? []).length, 5);
});

test("each tooltip explains the category and how to measure it", () => {
  const html = renderImpact(estimate([]), 0);
  const tips = [...html.matchAll(/<span class="info-tip" role="tooltip">([^<]+)<\/span>/g)].map((match) => match[1]!);
  assert.equal(tips.length, 5);
  for (const tip of tips) {
    assert.ok(tip.length > 40, `tooltip too short: ${tip}`);
    assert.match(tip, /Measure it/);
  }
});

test("each info button is labeled for assistive technology", () => {
  const html = renderImpact(estimate([]), 0);
  const labels = [...html.matchAll(/class="info-btn" aria-label="([^"]+)"/g)].map((match) => match[1]!);
  assert.equal(labels.length, 5);
  for (const label of labels) {
    assert.match(label, /^What .+ means and how to measure it$/);
  }
});

test("impact carries the claim disclaimer and the guidelines link", () => {
  const html = renderImpact(estimate([]), 0);
  assert.match(html, /not a measurement of your project/);
  assert.match(html, /href="https:\/\/www\.w3\.org\/TR\/web-sustainability-guidelines\/"/);
  assert.match(html, /rel="noopener noreferrer"/);
});

test("impact announces updates politely", () => {
  const html = renderImpact(estimate([]), 0);
  assert.match(html, /aria-live="polite"/);
});

test("impact explains what a band is, in plain language", () => {
  const html = renderImpact(estimate([]), 0);
  assert.match(html, /class="methodology"/);
  assert.match(html, /low and high estimates/i);
  assert.match(html, /A person chose both values; they were not measured in your project/i);
});

test("static methodology is outside the polite live region", () => {
  const html = renderImpact(estimate(["s1-1"]), 1);
  const liveStart = html.indexOf('<aside class="impact"');
  const liveEnd = html.indexOf("</aside>", liveStart);
  const live = html.slice(liveStart, liveEnd);
  assert.doesNotMatch(live, /<aside class="impact"[^>]*aria-live="polite"[\s\S]*class="methodology"/);
  assert.match(live, /<div class="impact-live" aria-live="polite"/);
});

test("impact explains why the bands differ per category", () => {
  const html = renderImpact(estimate([]), 0);
  assert.match(html, /work you never do/i);
  assert.match(html, /25% to 100%/);
  assert.match(html, /5% to 25%/);
});

test("impact explains that savings multiply rather than add", () => {
  const html = renderImpact(estimate([]), 0);
  assert.match(html, /do not equal 100%/i);
  assert.match(html, /savings multiply/i);
});

test("impact names the confidence thresholds it actually uses", () => {
  const html = renderImpact(estimate([]), 0);
  assert.match(html, /30%/);
  assert.match(html, /15%/);
  assert.match(html, /measurement coverage/i);
});

test("the methodology block sits above the breakdown", () => {
  const html = renderImpact(estimate([]), 0);
  assert.ok(html.indexOf('class="methodology"') < html.indexOf('class="breakdown"'));
});
