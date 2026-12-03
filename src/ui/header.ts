import { GRID_SOURCE, type GridLevel } from "../data/grid.ts";
import { themeLabel, type ThemeChoice } from "../model/theme.ts";
import { escapeHtml } from "./escape.ts";

const POPOVER = `Grid-aware design from ${GRID_SOURCE}. The level shown is an authored approximation by local hour, not live grid data.`;

export function renderHeader(theme: ThemeChoice, level: GridLevel): string {
  return `<header class="page-header"><div class="header-bar"><h1>Green Software Planner</h1><div class="header-tools"><gaw-info-bar data-gaw-level="${level}" data-gaw-location="Los Angeles" data-learn-more-link="https://${GRID_SOURCE}" data-popover-text="${escapeHtml(POPOVER)}"></gaw-info-bar><button type="button" class="theme-toggle" data-theme-toggle>${escapeHtml(themeLabel(theme))}</button></div></div><p class="lede">Use this 8 stage example framework to improve the sustainability and emissions of your projects.</p></header>`;
}
