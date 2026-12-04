import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { KWH_PER_GB, buildReport } from "../src/model/emissions.ts";
import type { ExternalEmissions, MeasuredEmissions } from "../src/model/emissions.ts";
import { renderEmissionsTicker } from "../src/ui/emissions.ts";

const external = JSON.parse(readFileSync("src/data/emissions-external.json", "utf8")) as ExternalEmissions;

const measured: MeasuredEmissions = {
  measuredAt: "2026-12-03T10:00:00.000Z",
  assets: [{ path: "assets/index.js", gzippedBytes: 60_000 }],
  totalGzippedBytes: 60_000,
  requestCount: 3,
};

const report = () => buildReport(measured, external);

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

test("the ticker labels the report and includes every statistic", () => {
  const html = renderEmissionsTicker(report());
  assert.match(html, /Emissions report:/);
  assert.match(html, /58\.6 KB transferred/);
  assert.match(html, /3 requests/);
  assert.match(html, /0\.0486 Wh per view/);
  assert.match(html, /Not yet measured per view/);
  assert.match(html, /Not yet measured per 1,000 views/);
  assert.match(html, /<span class="emissions-ticker-est">est\.<\/span>/);
});

test("the ticker exposes all stats without a live announcement", () => {
  const html = renderEmissionsTicker(report());
  assert.match(html, /class="emissions-ticker-stage" aria-live="off"/);
  assert.equal((html.match(/data-stat="\d+"/g) ?? []).length, 5);
  assert.match(html, /class="emissions-ticker-stat is-active" data-stat="0"/);
});

test("the ticker contains no report section or explanatory copy", () => {
  const html = renderEmissionsTicker(report());
  assert.doesNotMatch(html, /<(?:section|dl)\b/i);
  assert.doesNotMatch(html, /illustrative|estimated|warmingwatch\.com|external figures/i);
});

test("the ticker omits false zero metrics when build measurements are unavailable", () => {
  const placeholder: MeasuredEmissions = {
    measuredAt: null,
    assets: [],
    totalGzippedBytes: 0,
    requestCount: 0,
  };
  const html = renderEmissionsTicker(buildReport(placeholder, external));
  assert.match(html, /Not yet measured/);
  assert.doesNotMatch(html, /0\.0 KB|0 requests|0\.0000 Wh|NaN/);
});

test("the ticker uses supplied carbon data when it is available", () => {
  const populated: ExternalEmissions = {
    ...external,
    gridCarbonIntensity: { ...external.gridCarbonIntensity, value: 400 },
  };
  const html = renderEmissionsTicker(buildReport(measured, populated));
  assert.match(html, /0\.019 g CO2e per view/);
  assert.match(html, /19\.440 g CO2e per 1,000 views/);
  assert.doesNotMatch(html, /Not yet measured per view/);
});

test("the ticker does not print NaN for any metric", () => {
  const html = renderEmissionsTicker(report());
  assert.doesNotMatch(html, /NaN/);
});
