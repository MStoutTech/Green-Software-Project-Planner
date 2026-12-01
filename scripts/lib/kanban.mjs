const FLAGS = new Set(["ui", "data", "ai", "k8s", "media", "auth", "traffic", "third-party"]);

const MARKS = [
  ["\u25c6 CORE", "core"],
  ["\u25c7 IF", "if"],
  ["\u25cb STRETCH", "stretch"],
];

export function parseKanban(markdown) {
  const stages = [];
  let stage = null;
  let group = null;
  let mark = null;

  for (const line of markdown.split("\n")) {
    const stageMatch = /^## Stage (\d+) \u2014 (.+)$/.exec(line);
    if (stageMatch) {
      stage = { number: Number(stageMatch[1]), title: stageMatch[2].trim(), items: [] };
      stages.push(stage);
      group = null;
      mark = null;
      continue;
    }

    if (line.startsWith("### ")) {
      group = line.slice(4).trim();
      mark = null;
      continue;
    }

    const stripped = line.trim();

    const markMatch = MARKS.find(([prefix]) => stripped.startsWith(prefix));
    if (markMatch) {
      mark = markMatch[1];
      continue;
    }

    if (!stage || !stripped.startsWith("- [ ] ")) continue;

    const text = stripped.slice(6).trim();
    const flags = mark === "if" ? [...text.matchAll(/`([a-z0-9-]+)`/g)].map((m) => m[1]).filter((f) => FLAGS.has(f)) : [];
    stage.items.push({
      id: `s${stage.number}-${stage.items.length + 1}`,
      stage: stage.number,
      mark,
      group,
      flags,
      text,
    });
  }

  return { source: "docs/kanban-categories.md", stages };
}
