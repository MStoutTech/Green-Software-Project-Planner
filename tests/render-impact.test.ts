import { test } from "node:test";
import assert from "node:assert/strict";
import { CONFIDENCE_LABELS, renderImpact } from "../src/ui/impact-readout.ts";
import { estimate } from "../src/model/impact.ts";

test("an empty selection says nothing has been checked yet", () => {
  const html = renderImpact(estimate([]), 0);
  assert.match(html, /Nothing checked yet/);
});

test("the headline renders as a low-to-high percentage range", () => {
  const html = renderImpact(estimate(["s3-5"]), 1);
  assert.match(html, /30% to 60%/);
});

test("the headline is labelled as an estimate, not a measurement", () => {
  const html = renderImpact(estimate(["s3-5"]), 1);
  const headline = html.match(/<p class="headline">[\s\S]*?<\/p>/)?.[0] ?? "";
  assert.match(headline, /illustrative estimate/i);
  assert.match(headline, /not a measurement/i);
});

test("the confidence badge names its level", () => {
  const html = renderImpact(estimate(["s3-5"]), 1);
  assert.match(html, /class="confidence confidence--unverified"/);
  assert.match(html, /Unverified/);
});

test("measurement coverage raises the badge without changing the headline", () => {
  const withoutMeasurement = estimate(["s3-5"]);
  const withMeasurement = estimate(["s3-5", "s5-1", "s5-2", "s5-3"]);
  assert.deepEqual(withMeasurement.headline, withoutMeasurement.headline);
  assert.equal(withoutMeasurement.confidence, "unverified");
  assert.equal(withMeasurement.confidence, "high");
  assert.match(renderImpact(withMeasurement, 4), /class="confidence confidence--high"/);
});

test("every confidence level has a label", () => {
  assert.deepEqual(Object.keys(CONFIDENCE_LABELS).sort(), ["high", "low", "medium", "unverified"]);
  for (const label of Object.values(CONFIDENCE_LABELS)) assert.ok(label.length > 0);
});

test("the breakdown lists all five reduction categories", () => {
  const html = renderImpact(estimate(["s3-5"]), 1);
  for (const label of ["Less data sent", "Less compute", "Less time running", "Cleaner energy", "Avoided entirely"]) {
    assert.match(html, new RegExp(label));
  }
});

test("the breakdown never lists the measured category as a reduction", () => {
  const html = renderImpact(estimate(["s5-1"]), 1);
  assert.doesNotMatch(html, /Measured, not saved/);
});

test("a category with no checked items shows a dash, not 0%", () => {
  const html = renderImpact(estimate(["s3-5"]), 1);
  assert.match(html, /class="cat-value">—</);
});

test("the checked count is shown", () => {
  const html = renderImpact(estimate(["s3-5"]), 1);
  assert.match(html, /1 item checked/);
  assert.match(renderImpact(estimate(["s3-5", "s3-6"]), 2), /2 items checked/);
});

test("a full selection never claims total sustainability", () => {
  const html = renderImpact(estimate(["s1-1", "s1-2", "s1-3", "s2-1", "s2-2", "s3-5", "s4-5", "s6-1"]), 8);
  assert.doesNotMatch(html, /100%/);
  assert.doesNotMatch(html, /zero carbon|fully sustainable|carbon neutral/i);
});

test("the greenwashing rule is stated with the guidelines title and URI", () => {
  const html = renderImpact(estimate([]), 0);
  assert.match(html, /Web Sustainability Guidelines/);
  assert.match(html, /https:\/\/www\.w3\.org\/TR\/web-sustainability-guidelines\//);
  assert.match(html, /date/i);
  assert.match(html, /criteria met/i);
});
