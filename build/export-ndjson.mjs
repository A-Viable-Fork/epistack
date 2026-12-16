// Role: prints one worked case (eggs, covid or lhc) as newline-delimited JSON, a header line, then one
//   line per claim and one per link, so a host outside this repository (the Firefox epistemic layer) can
//   preload a case.
// Contract: `node build/export-ndjson.mjs <eggs|covid|lhc>` writes to stdout, in this order,
//   {"event":"export_header","format":"epistack-case-ndjson/1","case","stores":[{"store","state_hash"}]},
//   {"event":"claim","identity","statement","kind","earned_grade","store"} for every claim in store order,
//   {"event":"link","from_identity","to_identity","link_kind","support_group"} for every link (support_group
//   is null where the link record has none: only supports links carry one); exportCase(name) -> [line object].
//   The shape is the owner's ruling of 2026-12-16: keys named after epistack's record fields
//   (kernel/schema/records.mjs), support_group kept on links, and a header with a format version and each
//   store's state_hash, so a reader can tell which format and which store states it holds.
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

export const FORMAT = "epistack-case-ndjson/1";

export function exportCase(name) {
  const stores = storesOf(name);
  const header = { event: "export_header", format: FORMAT, case: name, stores: stores.map((s) => ({ store: s.store_id, state_hash: s.state.state_hash })) };
  const claims = [], links = [];
  for (const s of stores) {
    for (const e of s.state.entries || []) {
      const g = s.view.earnedByIdentity.get(e.identity);
      if (!g) throw new Error(`export-ndjson: ${e.identity} has no grade in its store's view`);
      claims.push({ event: "claim", identity: e.identity, statement: e.statement, kind: e.kind, earned_grade: g.earned, store: s.store_id });
    }
    for (const l of s.state.links || []) {
      links.push({ event: "link", from_identity: l.from_identity, to_identity: l.to_identity, link_kind: l.link_kind, support_group: l.support_group ?? null });
    }
  }
  return [header, ...claims, ...links];
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const name = process.argv[2];
  if (!name) { console.error("usage: node build/export-ndjson.mjs <eggs|covid|lhc>"); process.exit(2); }
  for (const line of exportCase(name)) process.stdout.write(JSON.stringify(line) + "\n");
}
