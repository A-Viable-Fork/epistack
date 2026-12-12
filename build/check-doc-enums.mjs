// Role: the oracle that holds documents to the kernel's own enumerations (inbound docket IN-003): a list of
//   source classes in a document names exactly the classes `makeSourceTable` accepts, and a kind's ceiling named
//   in prose ("a kind at X", "ceilinged at X") is a position of the grade lattice or a named floor of it.
// Contract: `node build/check-doc-enums.mjs` exits non-zero naming each document, line and drifted name. It
//   also runs two invented passages, one drifted and one current, so the check is seen to fail and to pass.
// Invariant: reads only. Text inside a dated correction note (a line opening `*Correction, YYYY-MM-DD.*`, or a
//   quoted `>` line) is the kept earlier wording (T0-7) and is skipped; docket records under docs/ that quote
//   drift as evidence are skipped by name.
"use strict";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { makeSourceTable } from "../kernel/schema/tables.mjs";
import { POSITIONS } from "../kernel/schema/confidence.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CLASSES = makeSourceTable([]).classes;
const FLOORS = new Set(["empirical", "constitutive", "settled"]); // named floors of the settled tier, each followed by "floor"
const SKIP = /^docs\/inbound-docket-\d{4}-\d{2}-\d{2}\.md$|^docs\/inbound\//; // records that quote drift as evidence
let fails = 0;
const ok = (c, m) => { console.log(`${c ? "  ok  " : " FAIL "} ${m}`); if (!c) fails++; };

export function drift(text) {
  const out = [];
  text.split("\n").forEach((line, i) => {
    if (/^\s*>/.test(line)) return;
    const live = line.split(/\*Correction, \d{4}-\d{2}-\d{2}\.\*/)[0];
    for (const m of live.matchAll(/\(([^()]*)\)/g)) {
      const items = m[1].split(/,\s*|\s+and\s+/).map((s) => s.trim().replace(/^and\s+/, "")).filter(Boolean);
      if (items.filter((s) => CLASSES.includes(s)).length < 3) continue;
      const extra = items.filter((s) => !CLASSES.includes(s));
      const missing = CLASSES.filter((c) => !items.includes(c));
      if (extra.length || missing.length) out.push(`line ${i + 1}: source classes${missing.length ? " missing " + missing.join(", ") : ""}${extra.length ? " unknown " + extra.join(", ") : ""}`);
    }
    for (const m of live.matchAll(/\b(?:ceiling(?:ed)?|kind) at (?:the )?([a-z-]+)( floor)?/g)) {
      const [, x, floor] = m;
      const good = x === "ceiling" || (floor ? FLOORS.has(x) : x in POSITIONS || FLOORS.has(x));
      if (!good) out.push(`line ${i + 1}: "${m[0]}" names ${x}, which is no lattice position or named floor`);
    }
  });
  return out;
}

const H = "=".repeat(80);
console.log(H + "\nCHECK-DOC-ENUMS: documents enumerate what the kernel enumerates\n" + H);
ok(drift("classes (primary-measurement, peer-reviewed, preprint, dataset, institutional-report, testimony).\na provable kind at proof.").length === 2, "an invented drifted passage fails on both rules");
ok(drift(`classes (${CLASSES.join(", ")}).\na kind at the constitutive floor, a kind at checked.\n*Correction, 2026-12-12.* It read: a kind at proof.`).length === 0, "an invented current passage, with a correction note, passes");
const docs = execFileSync("git", ["ls-files", "*.md"], { cwd: ROOT, encoding: "utf8" }).split("\n").filter((d) => d && !d.startsWith(".infra/") && !SKIP.test(d));
let n = 0;
for (const d of docs) for (const f of drift(readFileSync(join(ROOT, d), "utf8"))) { n++; ok(false, `${d} ${f}`); }
ok(n === 0 || fails > 0, `${docs.length} documents read against ${CLASSES.length} source classes and ${Object.keys(POSITIONS).length} positions`);
console.log("\n" + H + "\n" + (fails ? `check-doc-enums: ${fails} FAILURE(S)` : "check-doc-enums: OK") + "\n" + H);
process.exit(fails ? 1 : 0);
