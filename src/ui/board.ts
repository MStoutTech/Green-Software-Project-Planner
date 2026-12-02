import type { BoardState, ItemStatus } from "../model/state.ts";
import { checkedInStage, itemStatus } from "../model/state.ts";
import type { KanbanDoc, KanbanItem, KanbanStage, ResourceGroup, ResourcesDoc } from "../types.ts";
import { escapeHtml, renderItemText } from "./escape.ts";

function renderItem(item: KanbanItem, status: ItemStatus, state: BoardState): string {
  const id = escapeHtml(item.id);
  const prefix = item.flags.map((flag) => `\`${flag}\``).join(" ") + " — ";
  const text = item.flags.length > 0 && item.text.startsWith(prefix)
    ? item.text.slice(prefix.length)
    : item.text;
  const inactive = status.state === "inactive";

  return `<li class="item${inactive ? " item--inactive" : ""}"><input type="checkbox" id="${id}" data-item="${id}"${state.checked.includes(item.id) ? " checked" : ""}${inactive ? ` disabled aria-describedby="${id}-reason"` : ""}><label for="${id}">${renderItemText(text)}</label>${inactive ? `<p id="${id}-reason" class="item-reason">${escapeHtml(status.reason)}</p>` : ""}${item.flags.map((flag) => `<span class="flag">${escapeHtml(flag)}</span>`).join("")}</li>`;
}

function renderChecklist(stage: KanbanStage, state: BoardState): string {
  const grouped = new Map<string | null, KanbanItem[]>();
  for (const item of stage.items) {
    const items = grouped.get(item.group) ?? [];
    items.push(item);
    grouped.set(item.group, items);
  }

  return `<div class="checklist">${[...grouped].map(([group, items]) => `${group === null ? "" : `<h3>${escapeHtml(group)}</h3>`}<ul>${items.map((item) => renderItem(item, itemStatus(item, state.flags), state)).join("")}</ul>`).join("")}</div>`;
}

function renderResources(groups: ResourceGroup[]): string {
  return groups.map((group) => `${group.heading === null ? "" : `<h3>${escapeHtml(group.heading)}</h3>`}<ul>${group.resources.map((resource) => `<li><a class="resource-link" href="${escapeHtml(resource.url)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(resource.name)}</span><span class="resource-description">${escapeHtml(resource.description)}</span></a></li>`).join("")}</ul>`).join("");
}

export function renderLane(stage: KanbanStage, state: BoardState, groups: ResourceGroup[]): string {
  const active = state.stage === stage.number;
  const card = active
    ? `<article class="card" aria-current="step"><h3>Neighbourhood garden guide</h3><button type="button" data-move="-1"${stage.number === 1 ? " disabled" : ""}><svg aria-hidden="true" width="16" height="16"><use href="#icon-arrow-left"></use></svg>Previous</button><button type="button" data-move="1"${stage.number === 8 ? " disabled" : ""}><svg aria-hidden="true" width="16" height="16"><use href="#icon-arrow-right"></use></svg>Next</button></article>`
    : "";
  const checklist = active ? renderChecklist(stage, state) : "";
  const summary = active ? "" : `<p>${checkedInStage(state, stage).length} of ${stage.items.length} items checked</p>`;

  return `<section class="lane" aria-labelledby="lane-${stage.number}"><h2 id="lane-${stage.number}">${stage.number}. ${escapeHtml(stage.title)}</h2>${card}${checklist}${summary}${renderResources(groups)}</section>`;
}

export function renderBoard(doc: KanbanDoc, state: BoardState, resources: ResourcesDoc): string {
  return `<div class="board">${doc.stages.map((stage) => renderLane(stage, state, resources.stages.find((entry) => entry.stage === stage.number)?.groups ?? [])).join("")}</div>`;
}
