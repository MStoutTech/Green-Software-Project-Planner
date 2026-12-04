import { readdirSync, readFileSync } from "node:fs";
import { basename, extname, join } from "node:path";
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
  console.error(`Cannot read dist/: ${error.message}`);
  process.exit(1);
}

const sizes = { js: 0, css: 0, html: 0, other: 0 };
for (const file of files) {
  const extension = extname(file).slice(1).toLowerCase();
  const category = ["js", "mjs", "cjs"].includes(extension)
    ? "js"
    : Object.hasOwn(sizes, extension) ? extension : "other";
  sizes[category] += gzipSync(readFileSync(file)).length;
}

const limits = { js: 64 * 1024, css: 8 * 1024, html: 6 * 1024, total: 84 * 1024, requests: 5 };
const total = Object.values(sizes).reduce((sum, size) => sum + size, 0);
const requestCount = files.filter((file) => basename(file) !== ".nojekyll").length;
const rows = [
  ["JavaScript", sizes.js, limits.js],
  ["CSS", sizes.css, limits.css],
  ["HTML", sizes.html, limits.html],
  ["Other", sizes.other, null],
  ["Total transfer", total, limits.total],
];

console.log("Asset\tGzipped\tLimit");
for (const [asset, size, limit] of rows) {
  console.log(`${asset}\t${(size / 1024).toFixed(2)} KB\t${limit === null ? "—" : `${limit / 1024} KB`}`);
}
console.log(`Request count\t${requestCount}\t${limits.requests}`);

if (sizes.js > limits.js || sizes.css > limits.css || sizes.html > limits.html || total > limits.total || requestCount > limits.requests) {
  console.error("budget exceeded");
  process.exitCode = 1;
} else {
  console.log("budget OK");
}
