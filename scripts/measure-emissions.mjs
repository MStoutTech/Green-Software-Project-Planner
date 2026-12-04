import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));

function listFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return listFiles(path);
    return entry.isFile() ? [path] : [];
  });
}

let files;
try {
  files = listFiles(dist);
} catch (error) {
  console.error(`Cannot read dist/: ${error.message}. Run a build first.`);
  process.exit(1);
}

const assets = files
  .filter((file) => [".js", ".mjs", ".css", ".html", ".svg", ".png", ".webp"].includes(extname(file).toLowerCase()))
  .map((file) => ({
    path: relative(dist, file).replace(/\\/g, "/"),
    gzippedBytes: gzipSync(readFileSync(file)).length,
  }))
  .sort((a, b) => b.gzippedBytes - a.gzippedBytes);

const totalGzippedBytes = assets.reduce((sum, asset) => sum + asset.gzippedBytes, 0);

writeFileSync(
  "src/data/emissions-measured.json",
  JSON.stringify({
    measuredAt: new Date().toISOString(),
    assets,
    totalGzippedBytes,
    requestCount: assets.length,
  }, null, 2) + "\n",
);

console.log(`measured ${assets.length} assets, ${(totalGzippedBytes / 1024).toFixed(2)} KB gzipped, ${assets.length} requests`);
