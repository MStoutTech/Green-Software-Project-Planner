export type ThemeChoice = "system" | "light" | "dark";

export const THEME_KEY = "planner-theme";

export const THEME_CYCLE: readonly ThemeChoice[] = ["system", "light", "dark"];

const LABELS: Record<ThemeChoice, string> = {
  system: "Theme: System",
  light: "Theme: Light",
  dark: "Theme: Dark",
};

export function parseTheme(raw: string | null): ThemeChoice {
  return raw === "light" || raw === "dark" ? raw : "system";
}

export function nextTheme(current: ThemeChoice): ThemeChoice {
  const index = THEME_CYCLE.indexOf(current);
  return THEME_CYCLE[(index + 1) % THEME_CYCLE.length] ?? "system";
}

export function themeLabel(choice: ThemeChoice): string {
  return LABELS[choice];
}

export function applyTheme(choice: ThemeChoice, root: HTMLElement): void {
  if (choice === "system") delete root.dataset.theme;
  else root.dataset.theme = choice;
}
