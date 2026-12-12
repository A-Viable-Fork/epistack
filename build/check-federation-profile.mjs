// Role: the oracle for the per-member grounding profile across a running federation (status ledger [3.3],
//   inbound docket IN-042): over the bottom-up federation's four members (corpora/federation/), the read
//   through the api counts each member's claims by where they stand, agrees with each member's own domain
//   profile, moves no state, and reads in a fixed order.
// Contract: `node build/check-federation-profile.mjs` exits non-zero on any failure. Builds the federation
//   through build/bottomup-build.mjs; the corpus is not touched.
// Invariant: read-only and deterministic; the profile is counts, never a ranking.
"use strict";
import { buildBottomUp } from "./bottomup-build.mjs";
import { readFederationProfile } from "../api/federation-read.mjs";
import { domainProfile } from "../kernel/composition/profiles.mjs";

let fails = 0;
const ok = (c, m) => { console.log(`${c ? "  ok  " : " FAIL "} ${m}`); if (!c) fails++; };
const H = "=".repeat(80);
console.log(H + "\nCHECK-FEDERATION-PROFILE: where each member of a running federation stands\n" + H);

const fed = buildBottomUp();
const hashes = Object.fromEntries(Object.entries(fed.members).map(([k, m]) => [k, m.state.state_hash]));
const prof = readFederationProfile(fed.members);
ok(prof.length === 4 && prof.map((p) => p.store).join(",") === "covid,eggs,lhc,lineage", `one profile per member, in store-id order (${prof.map((p) => p.store).join(", ")})`);
for (const p of prof) {
  const m = fed.members[p.store];
  const own = domainProfile(m);
  ok(JSON.stringify(own.floor_distribution) === JSON.stringify(p.floor_distribution) && JSON.stringify(own.forum_distribution) === JSON.stringify(p.forum_distribution), `${p.store}: agrees with its own domain profile under its own tables`);
  ok(p.claims === m.state.entries.length, `${p.store}: every claim counted once (${p.empirical_floor} empirical floor, ${p.constitutive_floor} constitutive floor, ${p.forum} forum, of ${p.claims})`);
}
ok(Object.entries(fed.members).every(([k, m]) => m.state.state_hash === hashes[k]), "no member's state moved");
ok(JSON.stringify(readFederationProfile(Object.values(fed.members).reverse())) === JSON.stringify(prof), "the read is deterministic under member order");
ok(prof.some((p) => p.forum > 0) && prof.some((p) => p.empirical_floor + p.constitutive_floor > 0), "the profiles tell floor-heavy and forum-heavy members apart");
console.log("\n" + H + "\n" + (fails ? `check-federation-profile: ${fails} FAILURE(S)` : "check-federation-profile: OK") + "\n" + H);
process.exit(fails ? 1 : 0);
