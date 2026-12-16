// Role: the oracle for build/export-ndjson.mjs: each exported case carries every claim and link of the
//   matching bottom-up federation member exactly once, each claim's earned grade equals the kernel's read
//   over that member, the claim count equals the federation profile's total, and the output is stable.
// Contract: `node build/check-export-ndjson.mjs` exits non-zero on any failure. Builds the cases through
//   their own builds and the federation through build/bottomup-build.mjs; the corpus is not touched.
// Invariant: read-only; it compares the export with the kernel's own answers and computes no grade.
"use strict";
import { buildBottomUp } from "./bottomup-build.mjs";
import { exportCase } from "./export-ndjson.mjs";
import { storeViewOf } from "../kernel/store/decay.mjs";
import { readFederationProfile } from "../api/federation-read.mjs";

let fails = 0;
const ok = (c, m) => { console.log(`${c ? "  ok  " : " FAIL "} ${m}`); if (!c) fails++; };
const H = "=".repeat(80);
console.log(H + "\nCHECK-EXPORT-NDJSON: a case printed as newline-delimited JSON, graded by the kernel\n" + H);

const fed = buildBottomUp();
const profile = Object.fromEntries(readFederationProfile(fed.members).map((p) => [p.store, p]));
const CLAIM_KEYS = "event,id,statement,kind,earned_grade,store", LINK_KEYS = "event,from,to,kind";

for (const name of ["eggs", "covid", "lhc"]) {
  const m = fed.members[name];
  const view = storeViewOf(m.state, m.tables);
  const lines = exportCase(name);
  const claims = lines.filter((l) => l.event === "claim"), links = lines.filter((l) => l.event === "link");
  const ids = new Set(m.state.entries.map((e) => e.identity));
  ok(claims.length === m.state.entries.length && new Set(claims.map((c) => c.id)).size === claims.length && claims.every((c) => ids.has(c.id)),
    `${name}: every claim of the member exported once (${claims.length})`);
  ok(claims.length === profile[name].claims,
    `${name}: claim count equals the federation profile (${profile[name].empirical_floor} + ${profile[name].constitutive_floor} + ${profile[name].forum} = ${profile[name].claims})`);
  ok(claims.every((c) => view.earnedByIdentity.get(c.id).earned === c.earned_grade), `${name}: every earned grade equals the kernel's read over the member`);
  ok(links.length === (m.state.links || []).length, `${name}: every link exported (${links.length})`);
  ok(claims.every((c) => Object.keys(c).join(",") === CLAIM_KEYS) && links.every((l) => Object.keys(l).join(",") === LINK_KEYS), `${name}: every line has the proposed shape`);
  ok(JSON.stringify(exportCase(name)) === JSON.stringify(lines), `${name}: a second export is identical`);
}
let refused = false;
try { exportCase("nonesuch"); } catch { refused = true; }
ok(refused, "an unknown case name is refused");

console.log("\n" + H + "\n" + (fails ? `check-export-ndjson: ${fails} FAILURE(S)` : "check-export-ndjson: OK") + "\n" + H);
process.exit(fails ? 1 : 0);
