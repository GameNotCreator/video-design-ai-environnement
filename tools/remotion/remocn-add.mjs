#!/usr/bin/env node
// Install remocn components without the shadcn CLI.
//   node remocn-add.mjs cooling-type [other-name ...]
// `npx shadcn@latest add @remocn/<name>` is the official way (remocn-add skill), but it also fetches
// ui.shadcn.com, which this studio's network does not allow. This script does the same job from
// https://remocn.dev/r/<name>.json only: it follows registryDependencies, writes each file to its
// target under src/ (the "@/" alias), and prints the npm packages still missing.
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";

const here = dirname(new URL(import.meta.url).pathname);
const names = process.argv.slice(2).map((n) => n.replace(/^@remocn\//, ""));
if (!names.length) {
  console.error("usage: node remocn-add.mjs <component> [...]");
  process.exit(2);
}

const seen = new Set();
const npmDeps = new Set();
const written = [];

function fetchItem(name) {
  const url = `https://remocn.dev/r/${name}.json`;
  const body = execFileSync("curl", ["-sfL", "--max-time", "60", url], { encoding: "utf8" });
  return JSON.parse(body);
}

function install(name) {
  if (seen.has(name)) return;
  seen.add(name);
  const item = fetchItem(name);
  for (const dep of item.registryDependencies ?? []) {
    if (!dep.startsWith("@remocn/")) throw new Error(`${name}: dependency outside remocn: ${dep}`);
    install(dep.slice("@remocn/".length));
  }
  for (const dep of item.dependencies ?? []) npmDeps.add(dep);
  for (const f of item.files ?? []) {
    const target = f.target || f.path.replace(/^registry\/remocn\//, "components/remocn/");
    if (target.includes("..")) throw new Error(`${name}: unsafe target ${target}`);
    const out = join(here, "src", target);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, f.content);
    written.push(`src/${target}`);
  }
}

for (const n of names) install(n);
console.log(`remocn: ${[...seen].join(", ")}`);
for (const w of written) console.log(`  wrote ${w}`);

const pkg = JSON.parse(readFileSync(join(here, "package.json"), "utf8"));
const have = { ...pkg.dependencies, ...pkg.devDependencies };
const missing = [...npmDeps].map((d) => d.replace(/@[^@/]+$/, "")).filter((d) => !have[d] && !existsSync(join(here, "node_modules", d)));
if (missing.length) console.log(`npm packages to add: npm install ${missing.join(" ")}`);
else console.log("npm packages: all present");
