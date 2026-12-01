export type Mark = "core" | "if" | "stretch";

export type Flag =
  | "ui"
  | "data"
  | "ai"
  | "k8s"
  | "media"
  | "auth"
  | "traffic"
  | "third-party";

export interface KanbanItem {
  id: string;
  stage: number;
  mark: Mark;
  group: string | null;
  flags: Flag[];
  text: string;
}

export interface KanbanStage {
  number: number;
  title: string;
  items: KanbanItem[];
}

export interface KanbanDoc {
  source: string;
  stages: KanbanStage[];
}
