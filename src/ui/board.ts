import { ITEM_RESOURCES } from "../data/item-resources.ts";
import { estimate } from "../model/impact.ts";
import type { BoardState, ItemStatus } from "../model/state.ts";
import { FLAG_LABELS, checkedInStage, itemStatus } from "../model/state.ts";
import type { KanbanDoc, KanbanItem, KanbanStage, Resource, ResourceGroup, ResourcesDoc } from "../types.ts";
import { escapeHtml, renderItemText } from "./escape.ts";
import { CONFIDENCE_LABELS, itemEstimateText } from "./impact-readout.ts";

function renderResourceList(resources: Resource[]): string {
  return `<ul>${resources.map((resource) => `<li><a class="resource-link" href="${escapeHtml(resource.url)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(resource.name)}</span><span class="resource-description">${escapeHtml(resource.description)}</span></a></li>`).join("")}</ul>`;
}

function renderDropdown(kind: string, label: string, resources: Resource[]): string {
  if (resources.length === 0) return "";
  return `<details class="dropdown dropdown--${kind}" data-dropdown="${kind}"><summary><span class="dropdown-label">${escapeHtml(label)}</span><span class="dropdown-count">${resources.length}</span><svg class="chevron" aria-hidden="true" width="16" height="16"><use href="#icon-arrow-right"></use></svg></summary><div class="dropdown-body"><div class="dropdown-inner">${renderResourceList(resources)}</div></div></details>`;
}

function itemTools(item: KanbanItem, toolsByName: Map<string, Resource>): Resource[] {
  const names = ITEM_RESOURCES[item.id] ?? [];
  return names.flatMap((name) => {
    const resource = toolsByName.get(name);
    return resource ? [resource] : [];
  });
}

function renderItem(item: KanbanItem, status: ItemStatus, state: BoardState, toolsByName: Map<string, Resource>): string {
  const id = escapeHtml(item.id);
  const prefix = item.flags.map((flag) => `\`${flag}\``).join(" ") + " — ";
  const text = item.flags.length > 0 && item.text.startsWith(prefix)
    ? item.text.slice(prefix.length)
    : item.text;
  const inactive = status.state === "inactive";
  const estimateText = itemEstimateText(item.id);
  const tools = itemTools(item, toolsByName);
  const dropdown = tools.length === 0
    ? ""
    : `<details class="dropdown dropdown--item" data-dropdown="item-${id}"><summary><span class="dropdown-label">Tools for this step</span><span class="dropdown-count">${tools.length}</span><svg class="chevron" aria-hidden="true" width="16" height="16"><use href="#icon-arrow-right"></use></svg></summary><div class="dropdown-body"><div class="dropdown-inner">${renderResourceList(tools)}</div></div></details>`;

  return `<li class="item${inactive ? " item--inactive" : ""}"><div class="item-head"><input type="checkbox" id="${id}" data-item="${id}"${state.checked.includes(item.id) ? " checked" : ""}${inactive ? ` disabled aria-describedby="${id}-reason"` : ""}><label for="${id}">${renderItemText(text)}</label>${item.flags.map((flag) => `<span class="flag">${escapeHtml(flag)}</span>`).join("")}</div>${estimateText ? `<p class="item-estimate">${escapeHtml(estimateText)}</p>` : ""}${inactive ? `<p id="${id}-reason" class="item-reason">${escapeHtml(status.reason)}</p>` : ""}${dropdown}</li>`;
}

function renderChecklist(stage: KanbanStage, state: BoardState, toolsByName: Map<string, Resource>): string {
  const grouped = new Map<string | null, KanbanItem[]>();
  for (const item of stage.items) {
    const items = grouped.get(item.group) ?? [];
    items.push(item);
    grouped.set(item.group, items);
  }

  return `<div class="checklist">${[...grouped].map(([group, items]) => `${group === null ? "" : `<h3>${escapeHtml(group)}</h3>`}<ul>${items.map((item) => renderItem(item, itemStatus(item, state.flags), state, toolsByName)).join("")}</ul>`).join("")}</div>`;
}

function renderCard(stage: KanbanStage, state: BoardState): string {
  const result = estimate(state.checked);
  const empty = state.checked.length === 0;
  const noReduction = result.headline.low === 0 && result.headline.high === 0;
  const range = empty
    ? "No items checked yet"
    : noReduction
      ? "No reduction yet"
      : `${Math.min(99, Math.round(result.headline.low))}%–${Math.min(99, Math.round(result.headline.high))}%`;
  const confidence = empty
    ? ""
    : `<span class="confidence confidence--${result.confidence}">${CONFIDENCE_LABELS[result.confidence]}</span>`;
  const chips = state.flags.length === 0
    ? `<p class="chips-empty">No flags set</p>`
    : `<ul class="chips" aria-label="Project flags">${state.flags.map((flag) => `<li class="chip">${escapeHtml(FLAG_LABELS[flag])}</li>`).join("")}</ul>`;

  return `<article class="card" aria-current="step" draggable="true" data-card="${stage.number}"><h3>Neighborhood garden guide</h3>${chips}<p class="card-estimate"><output class="card-range">${range}</output>${confidence}</p><div class="card-nav"><button type="button" data-move="-1"${stage.number === 1 ? " disabled" : ""}><svg aria-hidden="true" width="16" height="16"><use href="#icon-arrow-left"></use></svg>Previous</button><button type="button" data-move="1"${stage.number === 8 ? " disabled" : ""}><svg aria-hidden="true" width="16" height="16"><use href="#icon-arrow-right"></use></svg>Next</button></div></article>`;
}

export function renderLane(stage: KanbanStage, state: BoardState): string {
  const active = state.stage === stage.number;
  const checked = checkedInStage(state, stage).length;
  const progress = active
    ? `${checked} of ${stage.items.length} checked`
    : `${checked} of ${stage.items.length} items checked`;

  return `<section class="lane${active ? " lane--active" : ""}" data-stage="${stage.number}" aria-labelledby="lane-${stage.number}"><h2 id="lane-${stage.number}"><span class="lane-number">${stage.number}</span><span class="lane-title">${escapeHtml(stage.title)}</span></h2><p class="lane-progress">${progress}</p>${active ? `<div class="card-slot" data-card-slot>${renderCard(stage, state)}</div>` : ""}</section>`;
}

export function renderBoard(doc: KanbanDoc, state: BoardState, resources: ResourcesDoc): string {
  const strip = `<div class="board">${doc.stages.map((stage) => renderLane(stage, state)).join("")}</div>`;
  const active = doc.stages.find((stage) => stage.number === state.stage);
  if (!active) return strip;

  const groups: ResourceGroup[] = resources.stages.find((entry) => entry.stage === state.stage)?.groups ?? [];
  const toolsByName = new Map<string, Resource>();
  for (const group of groups) {
    if (group.heading !== null) continue;
    for (const resource of group.resources) toolsByName.set(resource.name, resource);
  }
  const articles = groups.filter((group) => group.heading !== null).flatMap((group) => group.resources);

  return strip
    + `<section class="lane-detail" aria-labelledby="detail-title"><h2 id="detail-title" title="${escapeHtml(active.title)}"><span class="lane-number">${active.number}</span><span class="detail-title">${escapeHtml(active.title)}</span></h2><div class="detail-grid"><div class="detail-main">${renderChecklist(active, state, toolsByName)}</div><aside class="detail-aside" aria-label="Articles for this stage"><div class="card-sentinel" aria-hidden="true"></div>${renderDropdown("articles", "Articles for this stage", articles)}</aside></div></section>`;
}
