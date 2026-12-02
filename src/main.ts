import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/board.css";
import "./styles/impact.css";

import kanban from "./data/kanban.json";
import resources from "./data/resources.json";
import { STRETCH_TOOLS } from "./data/stretch.ts";
import { estimate } from "./model/impact.ts";
import { ALL_FLAGS, moveCard, toggle } from "./model/state.ts";
import type { BoardState } from "./model/state.ts";
import { STORAGE_KEY, loadState, saveState } from "./model/storage.ts";
import type { Flag, KanbanDoc, ResourcesDoc } from "./types.ts";
import { renderBeyond, renderStretch } from "./ui/beyond.ts";
import { renderBoard } from "./ui/board.ts";
import { ICON_SPRITE } from "./ui/icons.ts";
import { renderImpact } from "./ui/impact-readout.ts";
import { renderIntake } from "./ui/intake.ts";

const boardData = kanban as unknown as KanbanDoc;
const resourceData = resources as unknown as ResourcesDoc;
const app = document.querySelector<HTMLElement>("#app");

if (app) {
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(STORAGE_KEY);
  } catch {
    // Keep the default state when browser storage is unavailable.
  }
  let state: BoardState = loadState(stored);

  const render = () => {
    const focusId = document.activeElement?.id;
    app.innerHTML = ICON_SPRITE
      + renderIntake(state)
      + renderBoard(boardData, state, resourceData)
      + renderImpact(estimate(state.checked), state.checked.length)
      + renderBeyond(resourceData.beyond)
      + renderStretch(STRETCH_TOOLS)
      + `<footer class="page-footer"><p>Illustrative estimates only. Not a carbon measurement. <a href="https://www.w3.org/TR/web-sustainability-guidelines/" target="_blank" rel="noopener noreferrer">Web Sustainability Guidelines</a></p></footer>`;
    for (const button of app.querySelectorAll<HTMLButtonElement>("[data-move]")) {
      button.id = button.dataset.move === "-1" ? "move-previous" : "move-next";
    }
    if (focusId) app.querySelector<HTMLElement>(`#${focusId}`)?.focus();
  };

  render();

  app.addEventListener("change", (event) => {
    if (!(event.target instanceof HTMLInputElement)) return;
    const { item, flag } = event.target.dataset;
    if (item) {
      state.checked = toggle(state.checked, item);
    } else if (flag && ALL_FLAGS.includes(flag as Flag)) {
      state.flags = toggle(state.flags, flag) as Flag[];
    } else {
      return;
    }
    try {
      saveState(state, localStorage);
    } catch {
      // Keep the in-memory state when browser storage is unavailable.
    }
    render();
  });

  app.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest<HTMLButtonElement>("[data-move]");
    if (!button) return;
    const direction = button.dataset.move === "-1" ? -1 : button.dataset.move === "1" ? 1 : null;
    if (direction === null) return;
    state = moveCard(state, direction);
    try {
      saveState(state, localStorage);
    } catch {
      // Keep the in-memory state when browser storage is unavailable.
    }
    render();
  });
}
