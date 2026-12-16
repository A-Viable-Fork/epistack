// Role: prints one worked case (eggs, covid or lhc) as newline-delimited JSON, one line per claim and
//   one per link, so a host outside this repository (the Firefox epistemic layer) can preload a case.
// Contract: `node build/export-ndjson.mjs <eggs|covid|lhc>` writes to stdout
//   {"event":"claim","id","statement","kind","earned_grade","store"} for every claim in store order, then
//   {"event":"link","from","to","kind"} for every link; exportCase(name) -> [line object] for callers.
//   The line shape is a proposal for the owner, not a ruled format.
// Invariant: every earned grade is the one the case's own build computed with the kernel's read
//   (storeViewOf in kernel/store/decay.mjs, the same read the local provider serves); nothing here
//   derives, adjusts or recomputes a grade, it only copies the view's answer onto the line.
"use strict";
import { fileURLToPath } from "node:url";
import { buildEggs } from "./eggs-build.mjs";
import { buildCovid } from "./covid-build.mjs";
import { buildLhc } from "./lhc-build.mjs";

// a store as built: its id, its state, and the view the build computed over that state.
function storesOf(name) {
  if (name === "covid") { const b = buildCovid(); return [{ store_id: b.store_id, state: b.state, view: b.view }]; }
  if (name === "lhc") { const b = buildLhc(); return [{ store_id: b.store_id || "lhc", state: b.state, view: b.view }]; }
  if (name === "eggs") {
    // eggs is a composite of domain stores sharing one schema; each domain is graded within its own store,
    // exactly as eggs-build grades it, and the line names that domain as the claim's store.
    const b = buildEggs();
    return Object.values(b.domains).map((d) => ({ store_id: d.store_id, state: d.state, view: d.view }));
  }
  throw new Error(`export-ndjson: unknown case "${name}" (expected eggs, covid or lhc)`);
}

export function exportCase(name) {
  const stores = storesOf(name);
  const claims = [], links = [];
  for (const s of stores) {
    for (const e of s.state.entries || []) {
      const g = s.view.earnedByIdentity.get(e.identity);
      if (!g) throw new Error(`export-ndjson: ${e.identity} has no grade in its store's view`);
      claims.push({ event: "claim", id: e.identity, statement: e.statement, kind: e.kind, earned_grade: g.earned, store: s.store_id });
    }
    for (const l of s.state.links || []) {
      links.push({ event: "link", from: l.from_identity, to: l.to_identity, kind: l.link_kind });
    }
  }
  return claims.concat(links);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const name = process.argv[2];
  if (!name) { console.error("usage: node build/export-ndjson.mjs <eggs|covid|lhc>"); process.exit(2); }
  for (const line of exportCase(name)) process.stdout.write(JSON.stringify(line) + "\n");
}
