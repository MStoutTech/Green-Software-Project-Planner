import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

test("the build measurement includes the page's SVG asset", () => {
  const root = mkdtempSync(join(tmpdir(), "planner-emissions-"));
  try {
    mkdirSync(join(root, "scripts"));
    mkdirSync(join(root, "src", "data"), { recursive: true });
    mkdirSync(join(root, "dist"));
    copyFileSync("scripts/measure-emissions.mjs", join(root, "scripts", "measure-emissions.mjs"));
    writeFileSync(join(root, "dist", "index.html"), "<html></html>");
    writeFileSync(join(root, "dist", "stripes.svg"), "<svg></svg>");
    writeFileSync(join(root, "dist", ".nojekyll"), "");

    execFileSync(process.execPath, [join(root, "scripts", "measure-emissions.mjs")], { cwd: root });
    const result = JSON.parse(readFileSync(join(root, "src", "data", "emissions-measured.json"), "utf8"));
    assert.deepEqual(result.assets.map((asset) => asset.path).sort(), ["index.html", "stripes.svg"]);
    assert.equal(result.requestCount, 2);
    assert.equal(result.totalGzippedBytes, gzipSync("<html></html>").length + gzipSync("<svg></svg>").length);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
