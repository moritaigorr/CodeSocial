import { readdir, readFile } from "node:fs/promises";
import { extname, join } from "node:path";

const maxLines = 100;
const extensions = new Set([
  ".cjs",
  ".css",
  ".html",
  ".js",
  ".jsx",
  ".mjs",
  ".svg",
  ".ts",
  ".tsx",
]);
const roots = ["src", "public", "scripts", "tests"];
const rootFiles = [
  "index.html",
  "package.json",
  "tsconfig.json",
  "tsconfig.app.json",
  "playwright.config.ts",
];
const files = [...rootFiles];

async function collectFiles(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await collectFiles(path);
    else if (extensions.has(extname(entry.name))) files.push(path);
  }
}

for (const root of roots) await collectFiles(root);

const violations = [];
for (const file of files) {
  const source = await readFile(file, "utf8");
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  if (lines.at(-1) === "") lines.pop();
  if (lines.length > maxLines)
    violations.push(`${file}: ${lines.length} lines`);
}

if (violations.length) {
  console.error(`Code files must contain at most ${maxLines} lines:\n`);
  console.error(violations.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`All ${files.length} code files are within ${maxLines} lines.`);
}
