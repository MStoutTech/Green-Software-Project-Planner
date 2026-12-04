import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { KWH_PER_GB, buildReport } from "../src/model/emissions.ts";
import type { ExternalEmissions, MeasuredEmissions } from "../src/model/emissions.ts";
import { renderEmissions } from "../src/ui/emissions.ts";

const external = JSON.parse(readFileSync("src/data/emissions-external.json", "utf8")) as ExternalEmissions;

const measured: MeasuredEmissions = {
  measuredAt: "2026-12-03T10:00:00.000Z",
  assets: [{ path: "assets/index.js", gzippedBytes: 60_000 }],
  totalGzippedBytes: 60_000,
  requestCount: 3,
};

test("the shipped external file is entirely unmeasured", () => {
  for (const [key, figure] of Object.entries(external)) {
    assert.equal(figure.value, null, `${key} should ship as null`);
    assert.ok(figure.todo, `${key} needs a TODO`);
  }
});

test("a null grid intensity yields no CO2 figure rather than zero", () => {
  const report = buildReport(measured, external);
  assert.equal(report.co2PerViewG, null);
  assert.equal(report.co2PerThousandViewsG, null);
  assert.ok(report.energyPerViewKwh > 0, "energy needs no grid intensity");
});

test("energy per view follows transfer times kWh per gigabyte", () => {
  const report = buildReport(measured, external);
  assert.ok(Math.abs(report.energyPerViewKwh - (60_000 / 1e9) * KWH_PER_GB) < 1e-12);
});

test("every unmeasured figure is listed as outstanding", () => {
  const report = buildReport(measured, external);
  assert.equal(report.outstanding.length, Object.keys(external).length);
});

test("a supplied grid intensity produces a CO2 figure", () => {
  const filled: ExternalEmissions = {
    ...external,
    gridCarbonIntensity: { ...external.gridCarbonIntensity, value: 400 },
  };
  const report = buildReport(measured, filled);
  assert.ok(report.co2PerViewG !== null);
  assert.ok(Math.abs(report.co2PerViewG - (60_000 / 1e9) * KWH_PER_GB * 400) < 1e-12);
  assert.equal(report.outstanding.length, Object.keys(external).length - 1);
});

test("the report renders the measured bytes and the request count", () => {
  const html = renderEmissions(buildReport(measured, external));
  assert.match(html, /<h2 id="emissions-title">Emissions Report<\/h2>/);
  assert.match(html, /60,000 bytes|58\.6 KB|60 KB/);
  assert.match(html, /3 requests/);
});

test("the report says not yet measured instead of printing a zero", () => {
  const html = renderEmissions(buildReport(measured, external));
  assert.match(html, /Not yet measured/);
  assert.doesNotMatch(html, />0 g/);
  assert.doesNotMatch(html, /NaN/);
});

test("the placeholder measured state does not print false zero fields", () => {
  const placeholder: MeasuredEmissions = {
    measuredAt: null,
    assets: [],
    totalGzippedBytes: 0,
    requestCount: 0,
  };
  const html = renderEmissions(buildReport(placeholder, external));
  assert.match(html, /Not yet measured/);
  assert.doesNotMatch(html, /0\.0 KB/);
  assert.doesNotMatch(html, /0 requests/);
  assert.doesNotMatch(html, /0\.0000 Wh/);
});

test("the report names the third-party request this page makes", () => {
  const html = renderEmissions(buildReport(measured, external));
  assert.match(html, /warmingwatch\.com/);
});

test("the report separates measured from estimated", () => {
  const html = renderEmissions(buildReport(measured, external));
  assert.match(html, /measured/i);
  assert.match(html, /estimated/i);
  assert.match(html, /illustrative/i);
});

test("a populated external figure renders its method with escaping", () => {
  const populated: ExternalEmissions = {
    ...external,
    gridCarbonIntensity: {
      value: 400,
      unit: "gCO2e/kWh",
      source: "Example <source>",
      measuredAt: "2026-12-03",
      method: "Hourly feed & <validated>",
    },
  };
  const html = renderEmissions(buildReport(measured, populated));
  assert.match(html, /Hourly feed &amp; &lt;validated&gt;/);
});

test("the emissions disclosure names the Warming Watch scripts and resources", () => {
  const html = renderEmissions(buildReport(measured, external));
  assert.match(html, /scripts and additional resources/i);
  assert.match(html, /outside the planner's build-time byte\/request measurements/i);
  assert.doesNotMatch(html, /script-free/);
  assert.doesNotMatch(html, /only request that leaves this origin/);
});
