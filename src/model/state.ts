import type { Flag, KanbanItem, KanbanStage } from "../types.ts";

export interface BoardState {
  stage: number;
  flags: Flag[];
  checked: string[];
}

export type ItemStatus =
  | { state: "active" }
  | { state: "inactive"; reason: string };

export const ALL_FLAGS: readonly Flag[] = [
  "ui",
  "data",
  "ai",
  "k8s",
  "media",
  "auth",
  "traffic",
  "third-party",
];

export const FLAG_LABELS: Record<Flag, string> = {
  ui: "user interface",
  data: "stored data",
  ai: "AI capability",
  k8s: "Kubernetes",
  media: "images or video",
  auth: "user accounts",
  traffic: "high traffic",
  "third-party": "third-party services",
};

export const DEFAULT_STATE: BoardState = {
  stage: 1,
  flags: ["ui", "media", "traffic", "third-party"],
  checked: [],
};

export function itemStatus(item: KanbanItem, flags: Flag[]): ItemStatus {
  if (item.mark !== "if" || item.flags.some((flag) => flags.includes(flag))) {
    return { state: "active" };
  }

  const labels = item.flags.map((flag) => FLAG_LABELS[flag]);
  const joined = labels.length === 1
    ? labels[0]
    : `${labels.slice(0, -1).join(", ")} or ${labels.at(-1)}`;

  return {
    state: "inactive",
    reason: `Not applicable: this project declares no ${joined}.`,
  };
}

export function toggle(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
}

export function setStage(state: BoardState, stage: number): BoardState {
  if (!Number.isFinite(stage)) return state;
  return { ...state, stage: Math.max(1, Math.min(8, Math.round(stage))) };
}

export function moveCard(state: BoardState, direction: -1 | 1): BoardState {
  return setStage(state, state.stage + direction);
}

export function checkedInStage(state: BoardState, stage: KanbanStage): string[] {
  const ids = new Set(stage.items.map((item) => item.id));
  return state.checked.filter((id) => ids.has(id));
}
