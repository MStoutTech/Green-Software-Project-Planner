import type { BeyondSheet, ResourceGroup } from "../types.ts";
import { escapeHtml } from "./escape.ts";
import type { StretchTool } from "../data/stretch.ts";

function renderGroups(groups: ResourceGroup[]): string {
  return groups.map((group) => `${group.heading === null ? "" : `<h4>${escapeHtml(group.heading)}</h4>`}<ul>${group.resources.map((resource) => `<li><a class="resource-link" href="${escapeHtml(resource.url)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(resource.name)}</span><span class="resource-description">${escapeHtml(resource.description)}</span></a></li>`).join("")}</ul>`).join("");
}

export function renderBeyond(beyond: BeyondSheet[]): string {
  return `<section aria-labelledby="beyond-title"><h2 id="beyond-title">Beyond the board</h2><p>More resources for sustainable software projects.</p>${beyond.map((sheet) => {
    const count = sheet.groups.reduce((total, group) => total + group.resources.length, 0);
    return `<details><summary>${escapeHtml(sheet.sheet)} (${count} resources)</summary>${renderGroups(sheet.groups)}</details>`;
  }).join("")}</section>`;
}

export function renderStretch(tools: StretchTool[]): string {
  return `<section aria-labelledby="stretch-title"><h2 id="stretch-title">Check your own project</h2><p>These are optional third-party checks. Each link opens in a new tab; nothing is embedded, so no third-party script runs on this page.</p><ul aria-label="Optional third party checks">${tools.map((tool) => `<li><a class="stretch-link" href="${escapeHtml(tool.url)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(tool.name)}</span><span class="stretch-tells">${escapeHtml(tool.tells)}</span></a></li>`).join("")}</ul></section>`;
}
