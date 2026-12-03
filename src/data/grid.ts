// An authored approximation of grid carbon intensity by local hour, not live
// grid data. The bar reads this through data-gaw-level; the tooltip says so.
export type GridLevel = "low" | "moderate" | "high";

export interface GridBand {
  from: number;
  to: number;
  level: GridLevel;
}

export const GRID_SOURCE = "branch.climateaction.tech/";

export const GRID_BANDS: readonly GridBand[] = [
  { from: 0, to: 5, level: "low" },
  { from: 6, to: 8, level: "moderate" },
  { from: 9, to: 11, level: "high" },
  { from: 12, to: 13, level: "moderate" },
  { from: 14, to: 18, level: "high" },
  { from: 19, to: 21, level: "moderate" },
  { from: 22, to: 23, level: "low" },
];

export function gridLevelForHour(hour: number): GridLevel {
  const normalised = Number.isFinite(hour) ? ((Math.floor(hour) % 24) + 24) % 24 : 12;
  const band = GRID_BANDS.find((entry) => normalised >= entry.from && normalised <= entry.to);
  return band ? band.level : "moderate";
}
