import type { GridLevel } from "../data/grid.ts";
import { themeLabel, type ThemeChoice } from "../model/theme.ts";
import { escapeHtml } from "./escape.ts";
import { renderGridBar, type GridBarSettings } from "./grid-bar.ts";
import type { EmissionsReport } from "../model/emissions.ts";
import { renderEmissionsTicker } from "./emissions.ts";

export function renderHeader(
  theme: ThemeChoice,
  level: GridLevel,
  report: EmissionsReport,
  gridSettings?: GridBarSettings,
): string {
  return `<header class="page-header"><nav class="page-nav" aria-label="Page controls">${renderGridBar(level, gridSettings)}<button type="button" class="theme-toggle" data-theme-toggle>${escapeHtml(themeLabel(theme))}</button>${renderEmissionsTicker(report)}</nav><div class="header-hero"><div class="header-bar"><h1>Green Software Planner<span class="title-caret" aria-hidden="true"></span></h1></div><p class="lede">Use this 8 stage example framework to find ways to cut emissions and make your software more sustainable.</p></div></header>`;
}
