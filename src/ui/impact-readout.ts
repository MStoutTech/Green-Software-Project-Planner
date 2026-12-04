import {
  CATEGORY_BANDS,
  CATEGORY_LABELS,
  CONFIDENCE_THRESHOLDS,
  ITEM_CATEGORY,
  ITEM_OVERRIDES,
  type Confidence,
  type Estimate,
  type ReductionCategory,
} from "../data/impact.ts";

export const CONFIDENCE_LABELS: Record<Confidence, string> = {
  unverified: "Unverified",
  low: "Low confidence",
  medium: "Medium confidence",
  high: "High confidence",
};

const categories: ReductionCategory[] = ["data", "compute", "running", "energy", "avoided"];
const guidelinesUrl = "https://www.w3.org/TR/web-sustainability-guidelines/";

const CATEGORY_HELP: Record<ReductionCategory, string> = {
  data: "Data transferred between the browser and your servers. Measure it in the browser's Network panel: reload the page, note the total transfer size, and compare before and after your change.",
  compute: "CPU and GPU work for each request. Measure it as CPU seconds per request with a profiler, or compare the same benchmark before and after your change.",
  running: "Time that servers, jobs, and pipelines are switched on. Measure it in instance hours or job duration using billing or scheduler logs.",
  energy: "The carbon intensity of electricity where your software runs. Measure it with a regional grid carbon-intensity feed for that hour; yearly averages can hide changes.",
  avoided: "Work removed entirely, such as a request never sent, a job never run, or a feature never built. Measure it by counting the calls or jobs you eliminated.",
};

function percentage(value: number): number {
  return Math.min(99, Math.round(value));
}

export function itemEstimateText(id: string): string {
  if (!Object.prototype.hasOwnProperty.call(ITEM_CATEGORY, id)) return "";
  const category = ITEM_CATEGORY[id];
  if (!category) return "";
  const band = Object.prototype.hasOwnProperty.call(ITEM_OVERRIDES, id)
    ? ITEM_OVERRIDES[id]!
    : CATEGORY_BANDS[category];
  const range = `${percentage(band.low)}%–${percentage(band.high)}%`;
  return category === "measured"
    ? `Illustrative estimate: ${range} measurement coverage, not a saving`
    : `Illustrative estimate: ${range} ${CATEGORY_LABELS[category].toLowerCase()}`;
}

function renderCategory(category: ReductionCategory, result: Estimate): string {
  const band = result.byCategory[category];
  const value = band.low === 0 && band.high === 0
    ? "—"
    : `${percentage(band.low)}% to ${percentage(band.high)}%`;
  const label = CATEGORY_LABELS[category];
  return `<div class="cat"><dt>${label}<span class="info"><button type="button" class="info-btn" aria-label="What ${escapeAttr(label)} means and how to measure it"><svg aria-hidden="true" width="14" height="14"><use href="#icon-info"></use></svg></button><span class="info-tip" role="tooltip">${CATEGORY_HELP[category]}</span></span></dt><dd><span class="cat-value">${value}</span></dd></div>`;
}

function escapeAttr(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function renderMethodology(): string {
  const { high, medium } = CONFIDENCE_THRESHOLDS;
  const avoided = CATEGORY_BANDS.avoided;
  const data = CATEGORY_BANDS.data;
  return `<div class="methodology"><h3>How these numbers are made</h3><dl>`
    + `<dt>What a band is</dt><dd>Each item has low and high estimates for its possible effect on a metric. A person chose both values; they were not measured in your project. Use them to start a discussion, not as results.</dd>`
    + `<dt>Why the bands differ</dt><dd>Removing work entirely (${avoided.low}% to ${avoided.high}%) can save more than making that work smaller (${data.low}% to ${data.high}%). Work you never do uses no resources.</dd>`
    + `<dt>Why savings do not add up</dt><dd>Two 50% savings do not equal 100%. Savings multiply: the second applies to what remains after the first. The total therefore stays below 100%, no matter how many boxes you check.</dd>`
    + `<dt>How confidence is decided</dt><dd>Confidence reflects measurement coverage. Coverage combines the bands for items that measure something. At ${high}% or higher, confidence is high; at ${medium}% or higher, it is medium; any coverage above zero is low; without measurements, it is unverified. Checking unmeasured items can raise the estimate, but not confidence.</dd>`
    + `</dl></div>`;
}

export function renderImpact(result: Estimate, checkedCount: number): string {
  const noReduction = result.headline.low === 0 && result.headline.high === 0;
  const headline = checkedCount === 0
    ? "<p>No items checked. Check an item to see its estimated effect.</p>"
    : noReduction
      ? `<p class="headline"><span class="confidence confidence--${result.confidence}">${CONFIDENCE_LABELS[result.confidence]}</span> No reduction yet. These items help measure or verify metrics; they do not reduce them directly.</p>`
      : `<p class="headline"><output class="headline-value">${percentage(result.headline.low)}% to ${percentage(result.headline.high)}%</output> <span class="confidence confidence--${result.confidence}">${CONFIDENCE_LABELS[result.confidence]}</span> illustrative estimate, not a measurement</p>`;
  const breakdown = categories.map((category) => renderCategory(category, result)).join("");

  return `<aside class="impact"><h2>Estimated change methodology</h2>${renderMethodology()}<div class="impact-live" aria-live="polite">${headline}<p class="checked-count">${checkedCount} item${checkedCount === 1 ? "" : "s"} checked</p><dl class="breakdown">${breakdown}</dl></div><p class="disclaimer">These authored bands are illustrative estimates, not a measurement of your project. For a sustainability claim, include a date, the Web Sustainability Guidelines title and URI, and the criteria you met. A partial improvement alone does not establish that the system is sustainable. <a href="${guidelinesUrl}" target="_blank" rel="noopener noreferrer">Web Sustainability Guidelines</a></p></aside>`;
}
