// Role: checks that the kernel paths a browser host would load are portable: the import closure of
//   api/client-api.mjs (the propose/read seam a browser loads), of kernel/gate/gate.mjs and of every
//   kernel/analysis/*.mjs uses no Node-only surface, and the gate gives the same receipt inside a
//   node:worker_threads Worker as on the main thread. It also reports, without failing, each classic
//   script in kernel/analysis/ that carries a CommonJS fallback (today kernel/analysis/gaps.js): such a
//   file runs in a browser only as a <script> tag reading its dependencies as globals, and cannot be
//   imported as an ES module. Changing that file is separate work; this check names it.
// Contract: `node build/check-kernel-portable.mjs`. Exits 0 when the closure is clean and the two runs
//   match byte for byte; exits 1 naming each offending file and line, or the first differing byte.
//   Reported findings print under "FINDING" and never change the exit code.
// Invariant: read-only. A Node Worker still has Node's globals, so the worker run shows the gate runs
//   off the main thread with no shared state; the static scan is what bears on a browser. Neither is a
//   run in a browser.
"use strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { Worker, isMainThread, parentPort } from "node:worker_threads";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

// The fixture: two decisions from build/check-gate.mjs's gate fixtures (its B.2 admit and decline cases).
async function runFixture() {
  const R = await import(pathToFileURL(join(ROOT, "kernel/schema/records.mjs")).href);
  const { makeSourceTable, makeKindTable } = await import(pathToFileURL(join(ROOT, "kernel/schema/tables.mjs")).href);
  const { decide } = await import(pathToFileURL(join(ROOT, "kernel/gate/gate.mjs")).href);
  const KINDS = makeKindTable([
    { kind: "measurement", ceiling: "independently-rechecked", compatibility_rule_id: "CMP-M" },
    { kind: "definition", ceiling: "constitutive", compatibility_rule_id: "CMP-D" },
    { kind: "forecast", ceiling: "corroborated", compatibility_rule_id: "CMP-F" },
  ]);
  const SRC = makeSourceTable([
    { source_id: "S1", source_class: "primary-measurement", rests_on: [] },
    { source_id: "S2", source_class: "peer-reviewed", rests_on: [] },
    { source_id: "S3", source_class: "dataset", rests_on: [] },
  ]);
  const mkStore = () => ({ stateHash: "ST0", earnedByIdentity: new Map(), restatementLinks: [], withdrawnRecords: [], kindOf: new Map(), sourceTable: SRC, kindTable: KINDS });
  const claim = (kind, statement, declared_grade, checking_records) => R.claimRecord({ kind, statement, source_id: "S1", contributor_id: "P1", declared_grade, checking_records });
  const distinctCheck = { checker_id: "C2", method_class: "replication", method: "re-ran", checked_at_state: "ST0", outcome: "confirms", independence: "distinct-party" };
  const out = [
    decide({ hash: "H1", entries: [claim("measurement", "m1", "checked", [distinctCheck])], links: [] }, mkStore()),
    decide({ hash: "H3", entries: [claim("definition", "d1", "checked", [])], links: [] }, mkStore()),
  ];
  // Maps and Sets serialize as sorted entry lists, so the bytes depend on content only.
  return JSON.stringify(out, (k, v) => (v instanceof Map ? { Map: [...v.entries()] } : v instanceof Set ? { Set: [...v] } : v));
}

if (!isMainThread) {
  parentPort.postMessage(await runFixture());
} else {
  const fails = [];
  // --- static: the import closure and its Node-only surface ---
  const roots = ["api/client-api.mjs", "kernel/gate/gate.mjs", ...readdirSync(join(ROOT, "kernel/analysis")).filter((f) => f.endsWith(".mjs")).sort().map((f) => `kernel/analysis/${f}`)];
  const strip = (src) => src.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " ")).replace(/(^|[^:"'`\\])\/\/.*$/gm, "$1");
  const IMPORT = /(?:^|[;\s])(?:import|export)\s[^;'"`]*?\bfrom\s*["']([^"']+)["']|(?:^|[;\s])import\s*["']([^"']+)["']/gm;
  const RULES = [
    [/\brequire\s*\(/, "require()"],
    [/\bimport\s*\(/, "dynamic import()"],
    [/\bprocess\s*[.[]/, "process"],
    [/\bBuffer\s*[.([]/, "Buffer"],
  ];
  const seen = new Set();
  const queue = [...roots];
  while (queue.length) {
    const rel = queue.shift();
    if (seen.has(rel)) continue;
    seen.add(rel);
    const abs = join(ROOT, rel);
    if (!existsSync(abs)) { fails.push(`${rel}: imported but missing`); continue; }
    const code = strip(readFileSync(abs, "utf8"));
    const lines = code.split("\n");
    lines.forEach((line, i) => { for (const [re, what] of RULES) if (re.test(line)) fails.push(`${rel}:${i + 1}: ${what}`); });
    for (const m of code.matchAll(IMPORT)) {
      const spec = m[1] || m[2];
      const line = code.slice(0, m.index).split("\n").length + (code[m.index] === "\n" ? 1 : 0);
      if (spec.startsWith("node:") || spec === "fs" || spec === "path" || spec === "url" || spec === "crypto" || spec === "os" || spec === "child_process") {
        fails.push(`${rel}:${line}: node import "${spec}"`);
      } else if (spec.startsWith(".")) {
        queue.push(relative(ROOT, resolve(dirname(abs), spec)).split("\\").join("/"));
      } else {
        fails.push(`${rel}:${line}: bare import "${spec}" (a package, unavailable in a browser without a bundler)`);
      }
    }
  }
  console.log(`closure: ${seen.size} files from ${roots.length} roots`);
  if (process.argv.includes("--list")) for (const f of [...seen].sort()) console.log("  " + f);
  // --- reported, not failing: classic scripts in kernel/analysis/ with a CommonJS fallback ---
  // Such a file picks require()/module.exports under Node and globals in a browser, so a browser host
  // can load it only as a <script> tag that reads its dependencies off the global object, and an ES
  // module (or a module Worker) importing it gets no exports. Recorded here so it stays visible until
  // the file is changed in its own PR.
  const findings = [];
  for (const f of readdirSync(join(ROOT, "kernel/analysis")).filter((n) => n.endsWith(".js")).sort()) {
    const rel = `kernel/analysis/${f}`;
    strip(readFileSync(join(ROOT, rel), "utf8")).split("\n").forEach((line, i) => {
      if (/\btypeof\s+module\b|\bmodule\.exports\b|\brequire\s*\(/.test(line)) findings.push(`${rel}:${i + 1}: CommonJS fallback (classic script; not importable as an ES module)`);
    });
  }
  if (findings.length) { console.log(`FINDING (reported, not failing) ${findings.length}`); for (const f of findings) console.log("  " + f); }
  // --- dynamic: the same fixture on the main thread and in a Worker ---
  try {
    const main = await runFixture();
    const inWorker = await new Promise((ok, no) => {
      const w = new Worker(new URL(import.meta.url));
      w.once("message", ok); w.once("error", no); w.once("exit", (c) => c && no(new Error(`worker exited ${c}`)));
    });
    if (main !== inWorker) {
      let i = 0; while (i < main.length && main[i] === inWorker[i]) i++;
      fails.push(`worker receipt differs from main-thread receipt at byte ${i}`);
    } else console.log(`worker and main thread: ${main.length} characters, identical`);
  } catch (e) {
    fails.push(`gate fixture did not run: ${String(e && e.message || e).split("\n")[0]}`);
  }
  if (fails.length) { console.log(`KERNEL PORTABILITY FAILED (${fails.length})`); for (const f of fails) console.log("  " + f); process.exit(1); }
  console.log("PASS check-kernel-portable");
}
