import { EXTERNAL_LABELS, KWH_PER_GB, type EmissionsReport, type ExternalEmissions } from "../model/emissions.ts";
import { escapeHtml } from "./escape.ts";

const guidelinesUrl = "https://www.w3.org/TR/web-sustainability-guidelines/";

function kilobytes(bytes: number): string {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function grams(value: number | null): string {
  return value === null ? "Not yet measured" : `${value.toFixed(3)} g CO2e`;
}

function renderExternal(report: EmissionsReport): string {
  const keys = Object.keys(EXTERNAL_LABELS) as (keyof ExternalEmissions)[];
  return keys.map((key) => {
    const figure = report.external[key];
    const value = figure.value === null
      ? `<span class="emissions-missing">Not yet measured</span>`
      : `${escapeHtml(String(figure.value))} ${escapeHtml(figure.unit)}`;
    const provenance = figure.source === null
      ? `<span class="emissions-missing">${escapeHtml(figure.todo ?? "Awaiting measurement.")}</span>`
      : `${escapeHtml(figure.source)}${figure.measuredAt === null ? "" : `, ${escapeHtml(figure.measuredAt)}`}`;
    const method = figure.method === null ? "" : `<span class="emissions-method">Method: ${escapeHtml(figure.method)}</span>`;
    return `<div class="emissions-row"><dt>${escapeHtml(EXTERNAL_LABELS[key])}</dt><dd><span class="emissions-value">${value}</span><span class="emissions-source">${provenance}</span>${method}</dd></div>`;
  }).join("");
}

export function renderEmissions(report: EmissionsReport): string {
  const { measured } = report;
  const hasMeasurement = measured.measuredAt !== null;
  const outstanding = report.outstanding.length === 0
    ? "<p>Every external figure has been measured.</p>"
    : `<p class="emissions-outstanding">Still outstanding: ${report.outstanding.map((label) => escapeHtml(label)).join(", ")}.</p>`;
  const transfer = hasMeasurement
    ? `This page transfers <strong>${kilobytes(measured.totalGzippedBytes)}</strong> gzipped across <strong>${measured.requestCount} request${measured.requestCount === 1 ? "" : "s"}</strong>, measured on ${escapeHtml(measured.measuredAt?.slice(0, 10) ?? "")}. That figure is measured from the build. Everything below it is an estimate.`
    : `<span class="emissions-missing">Not yet measured</span>: this page's build transfer size and request count. Everything below it is an estimate.`;
  const energy = hasMeasurement
    ? `${(report.energyPerViewKwh * 1000).toFixed(4)} Wh`
    : "Not yet measured";
  const measuredStatus = hasMeasurement ? "measured" : "Not yet measured";

  return `<section class="emissions" aria-labelledby="emissions-title"><h2 id="emissions-title">Emissions Report</h2>`
    + `<p>${transfer}</p>`
    + `<dl class="emissions-measured"><div class="emissions-row"><dt>Energy per view</dt><dd><span class="emissions-value">${energy}</span><span class="emissions-source">Transfer size times ${KWH_PER_GB} kWh per GB, the Sustainable Web Design whole-system figure.</span></dd></div>`
    + `<div class="emissions-row"><dt>CO2e per view</dt><dd><span class="emissions-value">${grams(report.co2PerViewG)}</span><span class="emissions-source">Energy per view times the grid carbon intensity for the hosting region.</span></dd></div>`
    + `<div class="emissions-row"><dt>CO2e per 1,000 views</dt><dd><span class="emissions-value">${grams(report.co2PerThousandViewsG)}</span><span class="emissions-source">The per-view figure multiplied by 1,000.</span></dd></div></dl>`
    + `<h3>External figures</h3><dl class="emissions-external">${renderExternal(report)}</dl>${outstanding}`
    + `<h3>Third-party requests</h3><p>This page includes the Warming Watch stripes iframe from <code>warmingwatch.com</code>. The approved third-party iframe may run Cloudflare Insights or an Astro module script and load additional resources; those scripts and additional resources are outside the planner's build-time byte/request measurements. The grid-aware bar in the header is vendored into this bundle, so it makes no request of its own. It stores three functional first-party preferences (<code>gaw-ignore</code>, <code>gaw-user-opt-in</code>, <code>gaw-manual-view</code>) when you use its auto/manual toggle. The planner adds no analytics or telemetry.</p>`
    + `<p class="disclaimer">The byte count and request count are ${measuredStatus}. Every carbon figure is an estimated, illustrative value from a published model, not a measurement of your visit. A sustainability claim needs a date, the guidelines title with its URI, and the list of criteria met. <a href="${guidelinesUrl}" target="_blank" rel="noopener noreferrer">Web Sustainability Guidelines</a></p></section>`;
}
