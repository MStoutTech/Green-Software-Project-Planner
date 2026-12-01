import { ALL_FLAGS, DEFAULT_STATE } from "./state.ts";
import type { BoardState } from "./state.ts";
import type { Flag } from "../types.ts";

export const STORAGE_KEY = "gpp:v1";

export function loadState(raw: string | null): BoardState {
  if (raw === null) return DEFAULT_STATE;

  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return DEFAULT_STATE;
    }

    const value = parsed as Record<string, unknown>;
    const stage = typeof value.stage === "number" && Number.isInteger(value.stage)
      ? Math.max(1, Math.min(8, value.stage))
      : 1;

    const flags: Flag[] = [];
    if (Array.isArray(value.flags)) {
      for (const flag of value.flags) {
        if (ALL_FLAGS.includes(flag as Flag) && !flags.includes(flag as Flag)) {
          flags.push(flag as Flag);
        }
      }
    }

    const checked = Array.isArray(value.checked)
      ? value.checked.filter((id): id is string => typeof id === "string")
      : [];

    return { stage, flags, checked };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveState(state: BoardState, storage: Pick<Storage, "setItem">): boolean {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
