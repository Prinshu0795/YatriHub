import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
const shell = [
  "/index.html",
  "/mark.svg",
  "/atlas/index.json",
  "/atlas/featured.json",
  ...readdirSync("dist/assets")
    .filter((file) => /\.(js|css|woff2)$/.test(file))
    .map((file) => "/assets/" + file),
];
const source = readFileSync("deploy/worker.js", "utf8");
const hash = createHash("sha256").update(source);
for (const file of shell) hash.update(file).update(readFileSync("dist" + file));
writeFileSync(
  "dist/sw.js",
  "const version='yatri-" +
    hash.digest("hex").slice(0, 16) +
    "';const shell=" +
    JSON.stringify(shell) +
    ";\n" +
    source,
);
