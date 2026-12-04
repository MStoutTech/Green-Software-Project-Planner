import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

test("the build measurement includes the page's SVG, PNG and WebP assets", () => {
  const root = mkdtempSync(join(tmpdir(), "planner-emissions-"));
  try {
    mkdirSync(join(root, "scripts"));
    mkdirSync(join(root, "src", "data"), { recursive: true });
    mkdirSync(join(root, "dist"));
    copyFileSync("scripts/measure-emissions.mjs", join(root, "scripts", "measure-emissions.mjs"));
    writeFileSync(join(root, "dist", "index.html"), "<html></html>");
    writeFileSync(join(root, "dist", "stripes.svg"), "<svg></svg>");
    writeFileSync(join(root, "dist", "badge.png"), Buffer.from([137, 80, 78, 71, 0, 1, 2]));
    writeFileSync(join(root, "dist", "badge.webp"), Buffer.from([82, 73, 70, 70, 0, 1, 2]));
    writeFileSync(join(root, "dist", ".nojekyll"), "");

    execFileSync(process.execPath, [join(root, "scripts", "measure-emissions.mjs")], { cwd: root });
    const result = JSON.parse(readFileSync(join(root, "src", "data", "emissions-measured.json"), "utf8"));
    assert.deepEqual(result.assets.map((asset) => asset.path).sort(), ["badge.png", "badge.webp", "index.html", "stripes.svg"]);
    assert.equal(result.requestCount, 4);
    assert.equal(result.totalGzippedBytes, gzipSync("<html></html>").length + gzipSync("<svg></svg>").length + gzipSync(Buffer.from([137, 80, 78, 71, 0, 1, 2])).length + gzipSync(Buffer.from([82, 73, 70, 70, 0, 1, 2])).length);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("the budget excludes .nojekyll from requests but counts the page's image", () => {
  const root = mkdtempSync(join(tmpdir(), "planner-budget-"));
  try {
    mkdirSync(join(root, "scripts"));
    mkdirSync(join(root, "dist"));
    copyFileSync("scripts/check-budget.mjs", join(root, "scripts", "check-budget.mjs"));
    for (const file of ["index.html", "app.js", "app.css", "stripes.svg", "badge.png", ".nojekyll"]) {
      writeFileSync(join(root, "dist", file), file);
    }
    const output = execFileSync(process.execPath, [join(root, "scripts", "check-budget.mjs")], { cwd: root, encoding: "utf8" });
    assert.match(output, /Request count\s+5\s+5/);
    assert.match(output, /budget OK/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
