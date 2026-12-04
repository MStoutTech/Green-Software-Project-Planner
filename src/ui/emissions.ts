import type { EmissionsReport } from "../model/emissions.ts";

function kilobytes(bytes: number): string {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function grams(value: number | null): string {
  return value === null ? "Not yet measured" : `${value.toFixed(3)} g CO2e`;
}

export function renderEmissionsTicker(report: EmissionsReport): string {
  const measured = report.measured.measuredAt !== null;
  const requests = report.measured.requestCount;
  const stats = [
    measured ? `${kilobytes(report.measured.totalGzippedBytes)} transferred` : "Not yet measured transfer",
    measured ? `${requests} request${requests === 1 ? "" : "s"}` : "Not yet measured requests",
    measured ? `${(report.energyPerViewKwh * 1000).toFixed(4)} Wh per view` : "Not yet measured energy per view",
    `${grams(report.co2PerViewG)} per view`,
    `${grams(report.co2PerThousandViewsG)} per 1,000 views`,
  ];

  return `<div class="emissions-ticker" data-emissions-ticker><span class="emissions-ticker-label">Emissions report:</span><span class="emissions-ticker-stage" aria-live="off">${stats.map((stat, index) => `<span class="emissions-ticker-stat${index === 0 ? " is-active" : ""}" data-stat="${index}">${stat}</span>`).join("")}</span><span class="emissions-ticker-est">est.</span></div>`;
}
