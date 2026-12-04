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
  data: "Bytes moved between the browser and your servers. Measure it in the browser devtools Network panel: reload the page, read the total transfer size, then compare before and after the change.",
  compute: "Processor and GPU work spent per request. Measure it as CPU seconds per request with a profiler, or compare the same benchmark run before and after.",
  running: "How long servers, jobs and pipelines stay switched on. Measure it as instance hours or job duration from your billing or scheduler logs.",
  energy: "How carbon-heavy the electricity is where the work runs. Measure it with a grid carbon-intensity feed for that region at that hour, not with a yearly average.",
  avoided: "Work you removed instead of making it cheaper: a request never sent, a job never run, a feature never built. Measure it by counting the removed calls or jobs.",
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
    + `<dt>What a band is</dt><dd>Each item carries a low and a high guess at how much it could move a metric. Both numbers were written by a person, not measured from your project. They are a starting point for a conversation, not a result.</dd>`
    + `<dt>Why the bands differ</dt><dd>Removing work entirely (${avoided.low}% to ${avoided.high}%) can save far more than making the same work smaller (${data.low}% to ${data.high}%), because the cheapest work is the work you never do.</dd>`
    + `<dt>Why savings do not add up</dt><dd>Two 50% savings do not make 100%. They multiply, because the second saving applies only to what is left. That is why the total stays below 100% however many boxes you tick.</dd>`
    + `<dt>How confidence is decided</dt><dd>Confidence comes from measurement coverage, not from how many boxes are ticked. Coverage is the combined band of the items that measure something. At ${high}% or more coverage the estimate is high confidence, at ${medium}% or more it is medium, above zero it is low, and with no measurement at all it is unverified. Ticking many unmeasured items raises the estimate but not the confidence.</dd>`
    + `</dl></div>`;
}

export function renderImpact(result: Estimate, checkedCount: number): string {
  const noReduction = result.headline.low === 0 && result.headline.high === 0;
  const headline = checkedCount === 0
    ? "<p>Nothing checked yet. Check an item to see its estimated effect.</p>"
    : noReduction
      ? `<p class="headline"><span class="confidence confidence--${result.confidence}">${CONFIDENCE_LABELS[result.confidence]}</span> No reduction yet — the checked items measure or verify, they do not lower a metric.</p>`
      : `<p class="headline"><output class="headline-value">${percentage(result.headline.low)}% to ${percentage(result.headline.high)}%</output> <span class="confidence confidence--${result.confidence}">${CONFIDENCE_LABELS[result.confidence]}</span> illustrative estimate, not a measurement</p>`;
  const breakdown = categories.map((category) => renderCategory(category, result)).join("");

  return `<aside class="impact"><h2>Estimated change methodology</h2>${renderMethodology()}<div class="impact-live" aria-live="polite">${headline}<p class="checked-count">${checkedCount} item${checkedCount === 1 ? "" : "s"} checked</p><dl class="breakdown">${breakdown}</dl></div><p class="disclaimer">These are illustrative estimates from authored bands, not a measurement of your project. A sustainability claim needs a date, the guidelines title with its URI, and the list of criteria met. Partial improvement is not evidence of total sustainability. <a href="${guidelinesUrl}" target="_blank" rel="noopener noreferrer">Web Sustainability Guidelines</a></p></aside>`;
}
