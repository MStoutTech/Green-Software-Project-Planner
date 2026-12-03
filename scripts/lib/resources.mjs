import { inflateRawSync } from "node:zlib";
import { DESCRIPTION_OVERRIDES, DROP_URLS } from "./curation.mjs";

const EOCD_SIGNATURE = 0x06054b50;
const CENTRAL_HEADER_SIGNATURE = 0x02014b50;
const DEFLATE = 8;

function readZip(buffer) {
  let eocd = -1;
  for (let i = buffer.length - 22; i >= 0; i--) {
    if (buffer.readUInt32LE(i) === EOCD_SIGNATURE) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new Error("not a zip archive: end of central directory not found");

  const count = buffer.readUInt16LE(eocd + 10);
  let offset = buffer.readUInt32LE(eocd + 16);
  const entries = new Map();

  for (let n = 0; n < count; n++) {
    if (buffer.readUInt32LE(offset) !== CENTRAL_HEADER_SIGNATURE) {
      throw new Error("corrupt zip archive: bad central directory header");
    }
    const method = buffer.readUInt16LE(offset + 10);
    const compressedSize = buffer.readUInt32LE(offset + 20);
    const nameLen = buffer.readUInt16LE(offset + 28);
    const extraLen = buffer.readUInt16LE(offset + 30);
    const commentLen = buffer.readUInt16LE(offset + 32);
    const localHeaderOffset = buffer.readUInt32LE(offset + 42);
    const name = buffer.toString("utf8", offset + 46, offset + 46 + nameLen);
    entries.set(name, { method, compressedSize, localHeaderOffset });
    offset += 46 + nameLen + extraLen + commentLen;
  }

  return (name) => {
    const entry = entries.get(name);
    if (!entry) throw new Error(`missing zip entry: ${name}`);
    const nameLen = buffer.readUInt16LE(entry.localHeaderOffset + 26);
    const extraLen = buffer.readUInt16LE(entry.localHeaderOffset + 28);
    const start = entry.localHeaderOffset + 30 + nameLen + extraLen;
    const slice = buffer.subarray(start, start + entry.compressedSize);
    return entry.method === DEFLATE ? inflateRawSync(slice) : slice;
  };
}

function unescapeXml(text) {
  return text
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&amp;/g, "&");
}

function parseAttrs(source) {
  const attrs = {};
  for (const match of source.matchAll(/([\w:]+)="([^"]*)"/g)) attrs[match[1]] = match[2];
  return attrs;
}

function parseSharedStrings(xml) {
  const strings = [];
  for (const si of xml.matchAll(/<si(?:\s[^>]*)?>([\s\S]*?)<\/si>/g)) {
    let text = "";
    for (const t of si[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)) text += t[1];
    strings.push(unescapeXml(text));
  }
  return strings;
}

function parseSheets(workbookXml, relsXml) {
  const targets = new Map();
  for (const rel of relsXml.matchAll(/<Relationship\b([^>]*?)\/?>/g)) {
    const attrs = parseAttrs(rel[1]);
    targets.set(attrs.Id, attrs.Target);
  }

  const sheets = [];
  for (const sheet of workbookXml.matchAll(/<sheet\b([^>]*?)\/?>/g)) {
    const attrs = parseAttrs(sheet[1]);
    const target = targets.get(attrs["r:id"]);
    if (!target) throw new Error(`no relationship for sheet ${attrs.name}`);
    sheets.push({
      name: unescapeXml(attrs.name),
      path: target.startsWith("xl/") ? target : `xl/${target}`,
    });
  }
  return sheets;
}

function parseRows(xml, shared) {
  const rows = [];
  for (const row of xml.matchAll(/<row\b[^>]*>([\s\S]*?)<\/row>/g)) {
    const cells = {};
    for (const cell of row[1].matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const attrs = parseAttrs(cell[1]);
      const column = /^([A-Z]+)/.exec(attrs.r ?? "")?.[1];
      if (!column) continue;
      const body = cell[2] ?? "";
      const value = /<v>([\s\S]*?)<\/v>/.exec(body)?.[1] ?? "";
      if (attrs.t === "s") {
        cells[column] = (shared[Number(value)] ?? "").trim();
      } else if (attrs.t === "inlineStr") {
        const inline = /<is>([\s\S]*?)<\/is>/.exec(body)?.[1] ?? "";
        const text = [...inline.matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((m) => m[1]).join("");
        cells[column] = unescapeXml(text).trim();
      } else {
        cells[column] = unescapeXml(value).trim();
      }
    }
    rows.push(cells);
  }
  return rows;
}

function buildGroups(rows) {
  const groups = [];
  let current = { heading: null, resources: [] };
  for (const row of rows) {
    const name = row.A ?? "";
    const url = row.B ?? "";
    if (name && !url) {
      groups.push(current);
      current = { heading: name, resources: [] };
    } else if (url) {
      current.resources.push({ name, url, description: row.C ?? "", flags: [] });
    }
  }
  groups.push(current);
  return groups;
}

export function parseWorkbook(buffer) {
  const readEntry = readZip(buffer);
  const shared = parseSharedStrings(readEntry("xl/sharedStrings.xml").toString("utf8"));
  const sheets = parseSheets(
    readEntry("xl/workbook.xml").toString("utf8"),
    readEntry("xl/_rels/workbook.xml.rels").toString("utf8"),
  );

  const stages = [];
  const beyond = [];
  sheets.forEach((sheet, index) => {
    const rows = parseRows(readEntry(sheet.path).toString("utf8"), shared).slice(1);
    const groups = buildGroups(rows);
    if (index < 8) stages.push({ stage: index + 1, groups });
    else beyond.push({ sheet: sheet.name, groups });
  });

  return { source: "docs/green-software-resources-by-kanban-stage.xlsx", stages, beyond };
}

export const normalise = (url) => url.trim().replace(/\/$/, "").toLowerCase();

const DETAIL = {
  "no-url": "No URL is recorded for this row.",
  "not-https": "The URL does not use https.",
  "duplicate-url": "The URL duplicates an earlier row.",
  dropped: "Removed: not about green software development, or not identifiable.",
};

export function classifyRows(doc) {
  const seen = new Set();
  const report = [];

  const annotate = (sheet, resources) =>
    resources.flatMap((resource) => {
      const url = resource.url.trim();
      const key = normalise(url);

      if (url && DROP_URLS.has(key)) {
        report.push({
          sheet,
          name: resource.name,
          url: resource.url,
          flags: ["dropped"],
          detail: DETAIL.dropped,
        });
        return [];
      }

      const description = DESCRIPTION_OVERRIDES[key] ?? resource.description;
      const flags = [];
      if (!url) flags.push("no-url");
      else if (!url.startsWith("https://")) flags.push("not-https");

      if (url && seen.has(key)) flags.push("duplicate-url");
      if (url) seen.add(key);

      if (flags.length > 0) {
        report.push({
          sheet,
          name: resource.name,
          url: resource.url,
          flags,
          detail: flags.map((flag) => DETAIL[flag]).join(" "),
        });
      }
      return [{ ...resource, description, flags }];
    });

  const stages = doc.stages.map((stage) => ({
    ...stage,
    groups: stage.groups.map((group) => ({
      ...group,
      resources: annotate(`Stage ${stage.stage}`, group.resources),
    })),
  }));

  const beyond = doc.beyond.map((sheet) => ({
    ...sheet,
    groups: sheet.groups.map((group) => ({
      ...group,
      resources: annotate(sheet.sheet, group.resources),
    })),
  }));

  return { doc: { ...doc, stages, beyond }, report };
}
