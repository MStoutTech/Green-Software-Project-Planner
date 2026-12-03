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

export type ResourceFlag = "no-url" | "not-https" | "duplicate-url" | "unreachable" | "dropped";

export interface Resource {
  name: string;
  url: string;
  description: string;
  flags: ResourceFlag[];
}

export interface ResourceGroup {
  heading: string | null;
  resources: Resource[];
}

export interface StageResources {
  stage: number;
  groups: ResourceGroup[];
}

export interface BeyondSheet {
  sheet: string;
  groups: ResourceGroup[];
}

export interface ResourcesDoc {
  source: string;
  stages: StageResources[];
  beyond: BeyondSheet[];
}

export interface AuditRow {
  sheet: string;
  name: string;
  url: string;
  flags: ResourceFlag[];
  detail: string;
}
