import { ALL_FLAGS, FLAG_LABELS } from "../model/state.ts";
import type { BoardState } from "../model/state.ts";

export function renderIntake(state: BoardState): string {
  return `<section class="intake" aria-labelledby="intake-title"><h2 id="intake-title">Project intake: Neighborhood garden guide example project</h2><p class="section-subtitle">Choose the project attributes that apply to update its checklist.</p><fieldset><legend>Project flags</legend><div class="flag-chips">${ALL_FLAGS.map((flag) => `<div class="flag-chip"><input type="checkbox" data-flag="${flag}"${state.flags.includes(flag) ? " checked" : ""} id="flag-${flag}"><label for="flag-${flag}"><svg class="tick" aria-hidden="true" width="16" height="16"><use href="#icon-check"></use></svg><span>${FLAG_LABELS[flag]}</span></label></div>`).join("")}</div></fieldset></section>`;
}
