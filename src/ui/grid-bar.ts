import { GRID_SOURCE, type GridLevel } from "../data/grid.ts";
import { escapeHtml } from "./escape.ts";

const LEVEL_TEXT: Record<GridLevel, string> = {
  low: "Cleaner than average.",
  moderate: "Around average emissions.",
  high: "Dirtier than average.",
};

const POPOVER = `Grid-aware design from ${GRID_SOURCE}. The level shown is an authored approximation by local hour, not live grid data.`;

export interface GridBarSettings {
  auto: boolean;
  manualLevel: GridLevel;
}

export function renderGridBar(
  level: GridLevel,
  settings: GridBarSettings = { auto: true, manualLevel: level },
): string {
  const activeLevel = settings.auto ? level : settings.manualLevel;
  const modeLabel = settings.auto ? "Auto" : `Manual: ${settings.manualLevel[0]!.toUpperCase()}${settings.manualLevel.slice(1)}`;

  return `<div class="grid-bar" data-grid-bar data-level="${activeLevel}"><button type="button" class="grid-bar-info" aria-expanded="false" aria-controls="grid-bar-popover" aria-label="About the grid-aware level"><svg aria-hidden="true"><use href="#icon-info"></use></svg></button><span class="grid-bar-dot" aria-hidden="true"></span><span class="grid-bar-text">Your local grid: ${LEVEL_TEXT[activeLevel]}</span><button type="button" class="grid-bar-toggle" data-grid-mode aria-expanded="false" aria-controls="grid-bar-menu"><span>${modeLabel}</span><svg class="grid-bar-caret" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg></button><div class="grid-bar-menu" id="grid-bar-menu" role="group" aria-label="Grid-aware mode" hidden><button type="button" data-grid-setting="auto" aria-pressed="${settings.auto}">Automatic</button><span class="grid-bar-menu-label">Manual level</span><button type="button" data-grid-level="low" aria-pressed="${!settings.auto && settings.manualLevel === "low"}">Low</button><button type="button" data-grid-level="moderate" aria-pressed="${!settings.auto && settings.manualLevel === "moderate"}">Moderate</button><button type="button" data-grid-level="high" aria-pressed="${!settings.auto && settings.manualLevel === "high"}">High</button></div><div class="grid-bar-popover" id="grid-bar-popover" role="tooltip" hidden>${escapeHtml(POPOVER)} <a href="https://${GRID_SOURCE}" target="_blank" rel="noopener noreferrer">Learn more</a></div></div>`;
}
