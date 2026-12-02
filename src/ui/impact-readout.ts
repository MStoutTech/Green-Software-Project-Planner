import { CATEGORY_LABELS, type Confidence, type Estimate, type ReductionCategory } from "../data/impact.ts";

export const CONFIDENCE_LABELS: Record<Confidence, string> = {
  unverified: "Unverified",
  low: "Low confidence",
  medium: "Medium confidence",
  high: "High confidence",
};

const categories: ReductionCategory[] = ["data", "compute", "running", "energy", "avoided"];
const guidelinesUrl = "https://www.w3.org/TR/web-sustainability-guidelines/";

function percentage(value: number): number {
  return Math.min(99, Math.round(value));
}

export function renderImpact(result: Estimate, checkedCount: number): string {
  const isEmpty = result.headline.low === 0 && result.headline.high === 0 && checkedCount === 0;
  const headline = isEmpty
    ? "<p>Nothing checked yet. Check an item to see its estimated effect.</p>"
    : `<p class="headline"><output class="headline-value">${percentage(result.headline.low)}% to ${percentage(result.headline.high)}%</output> <span class="confidence confidence--${result.confidence}">${CONFIDENCE_LABELS[result.confidence]}</span> illustrative estimate, not a measurement</p>`;
  const breakdown = categories.map((category) => {
    const band = result.byCategory[category];
    const value = band.low === 0 && band.high === 0
      ? "—"
      : `${percentage(band.low)}% to ${percentage(band.high)}%`;
    return `<dt>${CATEGORY_LABELS[category]}</dt><dd><span class="cat-value">${value}</span></dd>`;
  }).join("");

  return `<aside class="impact" aria-live="polite"><h2>Estimated change</h2>${headline}<p class="checked-count">${checkedCount} item${checkedCount === 1 ? "" : "s"} checked</p><dl class="breakdown">${breakdown}</dl><p class="disclaimer">These are illustrative estimates from authored bands, not a measurement of your project. A sustainability claim needs a date, the guidelines title with its URI, and the list of criteria met. Partial improvement is not evidence of total sustainability. <a href="${guidelinesUrl}" target="_blank" rel="noopener noreferrer">Web Sustainability Guidelines</a></p></aside>`;
}
