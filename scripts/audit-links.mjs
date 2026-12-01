import { readFileSync, writeFileSync } from "node:fs";

const TIMEOUT_MS = 7000;
const CONCURRENCY = 10;

const doc = JSON.parse(readFileSync("src/data/resources.json", "utf8"));

const targets = [];
for (const stage of doc.stages) {
  for (const group of stage.groups) {
    for (const resource of group.resources) targets.push({ sheet: `Stage ${stage.stage}`, resource });
  }
}
for (const sheet of doc.beyond) {
  for (const group of sheet.groups) {
    for (const resource of group.resources) targets.push({ sheet: sheet.sheet, resource });
  }
}

async function probe(url) {
  const attempt = async (method) => {
    const response = await fetch(url, {
      method,
      redirect: "follow",
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { "user-agent": "green-software-project-planner link audit" },
    });
    await response.body?.cancel();
    return response.status;
  };

  try {
    let status = await attempt("HEAD");
    if (status === 405) status = await attempt("GET");
    return status;
  } catch {
    return null;
  }
}

function classify(status) {
  if (status === null) return { kind: "no-response", detail: "no response — verify by hand" };
  if (status >= 200 && status < 400) return { kind: "reachable", detail: "" };
  if (status === 401 || status === 403 || status === 429) {
    return { kind: "blocked", detail: `blocked (HTTP ${status}) — likely bot protection, verify by hand` };
  }
  if (status === 404 || status === 410) return { kind: "dead", detail: `dead (HTTP ${status})` };
  if (status >= 500) return { kind: "dead", detail: `server error (HTTP ${status})` };
  return { kind: "dead", detail: `unexpected (HTTP ${status})` };
}

const results = new Array(targets.length);
let next = 0;

async function worker() {
  while (next < targets.length) {
    const index = next++;
    const { resource } = targets[index];
    results[index] = classify(await probe(resource.url));
  }
}

await Promise.all(Array.from({ length: Math.min(CONCURRENCY, targets.length) }, worker));

const counts = { reachable: 0, blocked: 0, dead: 0, "no-response": 0 };
const rows = [];

targets.forEach(({ sheet, resource }, index) => {
  const result = results[index];
  counts[result.kind] += 1;
  const offline = resource.flags.filter((flag) => flag !== "unreachable");
  resource.flags = result.kind === "reachable" ? offline : [...offline, "unreachable"];
  if (result.kind !== "reachable") {
    rows.push({ sheet, name: resource.name, url: resource.url, kind: result.kind, detail: result.detail });
  }
});

writeFileSync("src/data/resources.json", JSON.stringify(doc, null, 2) + "\n");

const sections = [
  ["dead", "Dead", "The server answered and the page is gone or erroring. Replace or remove these."],
  ["blocked", "Blocked", "The server refused the probe. Likely bot protection, not a dead page — verify by hand."],
  ["no-response", "No response", "The probe timed out or DNS failed. Verify by hand."],
];

const lines = [
  "# Resource audit",
  "",
  "Reachability probe results. Dead, blocked and no-response are different problems and are listed separately.",
  "",
  `Reachable: ${counts.reachable}. Flagged: ${rows.length}.`,
  "",
];

for (const [kind, title, note] of sections) {
  const section = rows.filter((row) => row.kind === kind);
  if (section.length === 0) continue;
  lines.push(`## ${title} (${section.length})`, "", note, "", "| Sheet | Name | URL | Detail |", "| --- | --- | --- | --- |");
  for (const row of section) lines.push(`| ${row.sheet} | ${row.name} | ${row.url} | ${row.detail} |`);
  lines.push("");
}

writeFileSync("docs/resource-audit.md", lines.join("\n") + "\n");

console.log(
  `${counts.reachable} reachable, ${counts.blocked} blocked, ${counts.dead} dead, ${counts["no-response"]} no response`,
);
