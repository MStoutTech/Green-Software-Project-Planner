import { ALL_FLAGS, FLAG_LABELS } from "../model/state.ts";
import type { BoardState } from "../model/state.ts";

export function renderIntake(state: BoardState): string {
  return `<section aria-labelledby="intake-title"><h2 id="intake-title">Project intake</h2><p>Set the flags that apply to this project. Conditional items are shown in every lane; the ones that do not apply are greyed out with the reason.</p><fieldset><legend>Project flags</legend>${ALL_FLAGS.map((flag) => `<div><input type="checkbox" data-flag="${flag}"${state.flags.includes(flag) ? " checked" : ""} id="flag-${flag}"><label for="flag-${flag}">${FLAG_LABELS[flag]}</label></div>`).join("")}</fieldset></section>`;
}
