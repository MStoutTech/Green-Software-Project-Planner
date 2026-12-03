import type { BeyondSheet, ResourceGroup } from "../types.ts";
import { escapeHtml } from "./escape.ts";
import type { StretchTool } from "../data/stretch.ts";

function renderGroups(groups: ResourceGroup[]): string {
  return groups.map((group) => `${group.heading === null ? "" : `<h4 class="group-heading">${escapeHtml(group.heading)}</h4>`}<ul>${group.resources.map((resource) => `<li><a class="resource-link" href="${escapeHtml(resource.url)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(resource.name)}</span><span class="resource-description">${escapeHtml(resource.description)}</span></a></li>`).join("")}</ul>`).join("");
}

export function renderBeyond(beyond: BeyondSheet[]): string {
  return `<section class="beyond" aria-labelledby="beyond-title"><h2 id="beyond-title">Beyond the board</h2><p>More resources for sustainable software projects.</p>${beyond.map((sheet) => {
    const count = sheet.groups.reduce((total, group) => total + group.resources.length, 0);
    return `<details class="dropdown dropdown--sheet" data-dropdown="sheet-${escapeHtml(sheet.sheet)}"><summary><span class="dropdown-label">${escapeHtml(sheet.sheet)}</span><span class="dropdown-count">${count}</span><svg class="chevron" aria-hidden="true" width="16" height="16"><use href="#icon-arrow-right"></use></svg></summary><div class="dropdown-body"><div class="dropdown-inner">${renderGroups(sheet.groups)}</div></div></details>`;
  }).join("")}</section>`;
}

const WARMING_STRIPES = `<iframe src="https://www.warmingwatch.com/embed/stripes/?place=city-los-angeles" title="Warming stripes: Los Angeles – Warming Watch" width="100%" height="200" style="border:0" loading="lazy"></iframe>`;

export function renderStretch(tools: StretchTool[]): string {
  return `<div class="footer-checks"><h2 id="stretch-title">Website Flair</h2><ul aria-label="Website flair checks">${tools.map((tool) => `<li><a class="stretch-link" href="${escapeHtml(tool.url)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(tool.name)}</span><span class="stretch-tells">${escapeHtml(tool.tells)}</span></a></li>`).join("")}</ul>${WARMING_STRIPES}</div>`;
}
