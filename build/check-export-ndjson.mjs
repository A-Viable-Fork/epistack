// Role: the oracle for build/export-ndjson.mjs: each exported case carries every claim and link of the
//   matching bottom-up federation member exactly once, each claim's earned grade equals the kernel's read
//   over that member, the claim count equals the federation profile's total, the first line is a header
//   naming the format and each store's state_hash, every line has the ruled keys, and the output is stable.
// Contract: `node build/check-export-ndjson.mjs` exits non-zero on any failure. Builds the cases through
//   their own builds and the federation through build/bottomup-build.mjs; the corpus is not touched.
// Invariant: read-only; it compares the export with the kernel's own answers and computes no grade.
"use strict";
import { buildBottomUp } from "./bottomup-build.mjs";
import { exportCase, FORMAT } from "./export-ndjson.mjs";
import { storeViewOf } from "../kernel/store/decay.mjs";
import { readFederationProfile } from "../api/federation-read.mjs";

let fails = 0;
const ok = (c, m) => { console.log(`${c ? "  ok  " : " FAIL "} ${m}`); if (!c) fails++; };
const H = "=".repeat(80);
console.log(H + "\nCHECK-EXPORT-NDJSON: a case printed as newline-delimited JSON, graded by the kernel\n" + H);

const fed = buildBottomUp();
const profile = Object.fromEntries(readFederationProfile(fed.members).map((p) => [p.store, p]));
// the ruled line shape (the owner, 2026-12-16): epistack's record field names, support_group kept on links.
const HEADER_KEYS = "event,format,case,stores", CLAIM_KEYS = "event,identity,statement,kind,earned_grade,store",
  LINK_KEYS = "event,from_identity,to_identity,link_kind,support_group";

for (const name of ["eggs", "covid", "lhc"]) {
  const m = fed.members[name];
  const view = storeViewOf(m.state, m.tables);
  const lines = exportCase(name);
  const claims = lines.filter((l) => l.event === "claim"), links = lines.filter((l) => l.event === "link");
  const head = lines[0], built = exportCase(name).slice(1);
  ok(head.event === "export_header" && Object.keys(head).join(",") === HEADER_KEYS && head.format === FORMAT && head.case === name
    && lines.filter((l) => l.event === "export_header").length === 1, `${name}: the first line, and only it, is the header (${FORMAT})`);
  ok(head.stores.length > 0 && head.stores.every((s) => Object.keys(s).join(",") === "store,state_hash" && /^[0-9a-f]{64}$/.test(s.state_hash))
    && new Set(head.stores.map((s) => s.store)).size === head.stores.length
    && claims.every((c) => head.stores.some((s) => s.store === c.store)), `${name}: the header names every store once with its state_hash (${head.stores.length})`);
  if (head.stores.length === 1) ok(head.stores[0].state_hash === m.state.state_hash, `${name}: the header's state_hash is the member's own`);
  const ids = new Set(m.state.entries.map((e) => e.identity));
  ok(built.length === claims.length + links.length, `${name}: every line after the header is a claim or a link`);
  ok(claims.length === m.state.entries.length && new Set(claims.map((c) => c.identity)).size === claims.length && claims.every((c) => ids.has(c.identity)),
    `${name}: every claim of the member exported once (${claims.length})`);
  ok(claims.length === profile[name].claims,
    `${name}: claim count equals the federation profile (${profile[name].empirical_floor} + ${profile[name].constitutive_floor} + ${profile[name].forum} = ${profile[name].claims})`);
  ok(claims.every((c) => view.earnedByIdentity.get(c.identity).earned === c.earned_grade), `${name}: every earned grade equals the kernel's read over the member`);
  ok(links.length === (m.state.links || []).length, `${name}: every link exported (${links.length})`);
  const recs = new Map((m.state.links || []).map((l) => [`${l.link_kind} ${l.from_identity} ${l.to_identity}`, l]));
  ok(links.every((l) => { const r = recs.get(`${l.link_kind} ${l.from_identity} ${l.to_identity}`); return r && (r.support_group ?? null) === l.support_group; })
    && links.every((l) => l.support_group === null || l.link_kind === "supports"), `${name}: every link's support_group is its record's (null where it has none)`);
  ok(claims.every((c) => Object.keys(c).join(",") === CLAIM_KEYS) && links.every((l) => Object.keys(l).join(",") === LINK_KEYS), `${name}: every claim and link line has the ruled keys`);
  ok(JSON.stringify(exportCase(name)) === JSON.stringify(lines), `${name}: a second export is identical`);
}
let refused = false;
try { exportCase("nonesuch"); } catch { refused = true; }
ok(refused, "an unknown case name is refused");

console.log("\n" + H + "\n" + (fails ? `check-export-ndjson: ${fails} FAILURE(S)` : "check-export-ndjson: OK") + "\n" + H);
process.exit(fails ? 1 : 0);
