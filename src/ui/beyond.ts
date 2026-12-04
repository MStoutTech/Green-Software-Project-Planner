import type { BeyondSheet, ResourceGroup } from "../types.ts";
import { escapeHtml } from "./escape.ts";
import type { StretchTool } from "../data/stretch.ts";

function renderGroups(groups: ResourceGroup[]): string {
  return groups.map((group) => `${group.heading === null ? "" : `<h4 class="group-heading">${escapeHtml(group.heading)}</h4>`}<ul>${group.resources.map((resource) => `<li><a class="resource-link" href="${escapeHtml(resource.url)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(resource.name)}</span><span class="resource-description">${escapeHtml(resource.description)}</span></a></li>`).join("")}</ul>`).join("");
}

export function renderBeyond(beyond: BeyondSheet[]): string {
  return `<section class="beyond" aria-labelledby="beyond-title"><h2 id="beyond-title">Beyond the board</h2><p>Explore more guidance on making software sustainable.</p>${beyond.map((sheet) => {
    const count = sheet.groups.reduce((total, group) => total + group.resources.length, 0);
    return `<details class="dropdown dropdown--sheet" data-dropdown="sheet-${escapeHtml(sheet.sheet)}"><summary><span class="dropdown-label">${escapeHtml(sheet.sheet)}</span><span class="dropdown-count">${count}</span><svg class="chevron" aria-hidden="true" width="16" height="16"><use href="#icon-arrow-right"></use></svg></summary><div class="dropdown-body"><div class="dropdown-inner">${renderGroups(sheet.groups)}</div></div></details>`;
  }).join("")}</section>`;
}

const WARMING_STRIPES = (baseUrl: string) => `<li class="footer-stripes"><figure><img src="${escapeHtml(baseUrl)}warming-stripes-los-angeles.svg" alt="Warming stripes for Los Angeles, showing annual temperatures from 1950 through 2025." loading="lazy" width="1600" height="336"><figcaption><span class="footer-stripes-title">Warming stripes</span><span>Los Angeles, United States · 1950–2025</span><span class="footer-stripes-source">Copernicus ERA5 via World Bank CCKP · concept: Ed Hawkins · <a href="https://www.warmingwatch.com/" target="_blank" rel="noopener noreferrer">Warming Watch</a></span></figcaption></figure></li>`;

function renderCarbonRating(rating: NonNullable<StretchTool["carbonRating"]>): string {
  const grades = ["A+", "A", "B", "C", "D", "E"];
  return `<span class="carbon-rating-title">Digital Carbon Rating</span><span class="carbon-rating-row"><strong class="carbon-rating-grade">${escapeHtml(rating.grade)}</strong><span class="carbon-rating-scale" aria-hidden="true">${grades.map((grade) => `<span${grade === rating.grade ? ' class="is-current"' : ""}>${grade}</span>`).join("")}</span></span><span class="stretch-tells">Ecograder score: ${rating.score}/100 · ${escapeHtml(rating.date)}</span>`;
}

export function renderStretch(tools: StretchTool[], baseUrl: string): string {
  return `<div class="footer-checks"><h2 id="stretch-title">Website Flair</h2><ul aria-label="Website flair">${tools.map((tool) => tool.websiteCarbon ? `<li><div id="wcb" class="carbonbadge" hidden></div><div class="carbon-fallback" data-carbon-fallback><div class="carbon-fallback-row"><span>0.01g of CO<sub>2</sub>/view</span><a class="stretch-link" href="${escapeHtml(tool.url)}" target="_blank" rel="noopener noreferrer">Website Carbon</a></div><div>Cleaner than 99% of pages tested</div><div class="carbon-fallback-note">Previous result (date not provided)</div></div></li>` : tool.digitalBeacon ? `<li><div id="dbb"></div><a class="stretch-link" href="${escapeHtml(tool.url)}" target="_blank" rel="noopener noreferrer" data-beacon-fallback>Digital Beacon badge unavailable</a></li>` : `<li><a class="stretch-link" href="${escapeHtml(tool.url)}" target="_blank" rel="noopener noreferrer">${tool.carbonRating ? renderCarbonRating(tool.carbonRating) : tool.badge ? `<img class="stretch-badge" src="${escapeHtml(baseUrl + tool.badge.src)}" alt="${escapeHtml(tool.badge.alt)}" loading="lazy" width="${tool.badge.width}" height="${tool.badge.height}">` : `<span>${escapeHtml(tool.name)}</span><span class="stretch-tells">${escapeHtml(tool.tells)}</span>`}</a></li>`).join("")}${WARMING_STRIPES(baseUrl)}</ul></div>`;
}
