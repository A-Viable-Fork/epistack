// Role: the oracle for the origin verification stance (status ledger [3.12], inbound docket IN-040, ruled Q3):
//   the four-stance crossing demo. A mill store grounds a claim to checked under a shared type; four receivers
//   cite it under accept-native, re-verify, discount (a per-level cap table) and reject, each recomputable.
//   Every stance lowers or keeps the carried grade; a policy whose cap table would raise one is refused, and a
//   deliberately broken stance that assigns instead of caps is caught and named.
// Contract: `node build/check-stance.mjs` exits non-zero on any failure. Invented fixtures; imports the kernel.
// Invariant: read-only and deterministic; with no policy the citation, its grade and its hash are what they
//   were before the stance existed (accept-native, the default).
"use strict";
import * as R from "../kernel/schema/records.mjs";
import { makeSourceTable, makeKindTable, makePartyTable } from "../kernel/schema/tables.mjs";
import { POSITIONS, collapsedRank } from "../kernel/schema/confidence.mjs";
import { genesis } from "../kernel/store/state.mjs";
import { apply } from "../kernel/store/apply.mjs";
import { citationRecord } from "../kernel/composition/records.mjs";
import { citeDomainClaim, domainGradeOf, compositeGrade } from "../kernel/composition/transfer.mjs";
import { STANCES, makeStancePolicy, applyStance } from "../kernel/composition/stance.mjs";

let fails = 0;
const ok = (c, m) => { console.log(`${c ? "  ok  " : " FAIL "} ${m}`); if (!c) fails++; };
const throws = (f) => { try { f(); return null; } catch (e) { return e.message; } };
const H = "=".repeat(80);
console.log(H + "\nCHECK-STANCE: what a receiver does with a grade that crosses in, four ways, none raising it\n" + H);

// "never raises": not above on the collapsed line, and not finer on the empirical settled axis.
const raises = (before, after) => collapsedRank(after) > collapsedRank(before) ||
  (collapsedRank(after) === collapsedRank(before) && POSITIONS[after].mode === "empirical" && POSITIONS[before].mode === "empirical" && POSITIONS[after].empiricalRank > POSITIONS[before].empiricalRank);

// ---- the mill: a claim grounded to checked by a checker the mill's own party table calls distinct ----
const SRC = makeSourceTable([{ source_id: "S1", source_class: "dataset", rests_on: [] }]);
const KINDS = makeKindTable([{ kind: "measurement", ceiling: "checked" }]);
const millTables = { sourceTable: SRC, kindTable: KINDS, partyTable: makePartyTable([{ party_id: "mill", authority_root: "root:mill", source_footprint: [] }, { party_id: "mill-checker", authority_root: "root:mill-checker", source_footprint: [] }]) };
const M = R.claimRecord({ kind: "measurement", statement: "an invented measurement from an invented mill", source_id: "S1", contributor_id: "mill", declared_grade: "checked",
  checking_records: [{ checker_id: "mill-checker", method_class: "replication", method: "invented", checked_at_state: "ST0", outcome: "confirms", independence: "distinct-party", cited_artifacts: ["S1"] }] });
const mill = { store_id: "store:mill", state: apply(genesis(), { entries: [M], links: [], applied_contribution_hash: "H-M", receipt_reference: "R-M" }), tables: millTables };
// a receiver whose own party table puts the mill's checker under the mill's root: its recomputation finds no distinct check.
const strictTables = { sourceTable: SRC, kindTable: KINDS, partyTable: makePartyTable([{ party_id: "mill", authority_root: "root:mill", source_footprint: [] }, { party_id: "mill-checker", authority_root: "root:mill", source_footprint: [] }]) };
const ref = { citing_claim: "CC", cited_claim: M.identity, role: "necessary", made_at: "2026-12-12T00:00:00Z" };
const native = domainGradeOf(mill.state, M.identity, mill.tables);

console.log("\n[1] accept-native stays the default, and moves no hash");
ok(native === "checked", `the mill grounds its claim to ${native}`);
const plain = citeDomainClaim(mill, ref);
const before = citationRecord({ ...ref, source_store: mill.store_id, cited_state: mill.state.state_hash, carried_grade: native });
ok(plain.carried_grade === native && plain.hash === before.hash, "with no policy the citation is the one built before the stance existed, byte for byte");
const dflt = makeStancePolicy({});
ok(dflt.default === "accept-native" && citeDomainClaim(mill, ref, { policy: dflt }).carried_grade === native, "a policy that names nothing accepts native");

console.log("\n[2] the four stances, keyed on the source store");
const pol = (stance, extra) => makeStancePolicy({ by_origin: { "store:mill": { stance, ...(extra || {}) } } });
const acc = citeDomainClaim(mill, ref, { policy: pol("accept-native") });
const rev = citeDomainClaim(mill, ref, { policy: pol("re-verify"), receiverTables: strictTables });
const dis = citeDomainClaim(mill, ref, { policy: pol("discount", { caps: { checked: "supported", "independently-rechecked": "corroborated" } }) });
const rej = citeDomainClaim(mill, ref, { policy: pol("reject") });
ok(acc.carried_grade === "checked", "accept-native admits the carried grade as-is");
ok(rev.carried_grade !== "checked" && !raises(native, rev.carried_grade), `re-verify recomputes under the receiver's own tables: ${rev.carried_grade}, its checker not distinct there`);
ok(dis.carried_grade === "supported", "discount applies the per-level cap table: checked admitted as supported");
ok(rej.carried_grade === "ungraded" && compositeGrade({ ceiling: "settled", citations: [rej] }) === "ungraded", "reject: the claim arrives untyped and the composite resting on it grounds nothing");
ok([acc, rev, dis, rej].every((c) => c.canonical.extensions && c.canonical.extensions.native_carried_grade === native), "each stanced citation keeps the native grade beside the admitted one, hashed");
ok(citeDomainClaim({ ...mill, store_id: "store:other" }, ref, { policy: pol("reject") }).carried_grade === "checked", "a stance applies to its own origin only; another store falls to the default");
ok(JSON.stringify(citeDomainClaim(mill, ref, { policy: pol("re-verify"), receiverTables: strictTables })) === JSON.stringify(rev), "each stance is recomputable: a re-run is byte-identical");
ok(!!throws(() => citeDomainClaim(mill, ref, { policy: pol("re-verify") })), "re-verify without the receiver's own tables is refused, never guessed");

console.log("\n[3] no stance raises a grade, over every level");
const caps = { "independently-rechecked": "checked", checked: "corroborated", corroborated: "supported", supported: "asserted" };
let bad = null;
for (const g of Object.keys(POSITIONS)) for (const s of STANCES) for (const local of Object.keys(POSITIONS)) {
  const out = applyStance(g, { stance: s, caps }, { localGrade: local });
  if (raises(g, out)) bad = { g, s, local, out };
}
ok(!bad, bad ? `a stance raised a grade: ${JSON.stringify(bad)}` : `${STANCES.length} stances over ${Object.keys(POSITIONS).length} levels and every local recomputation: none raises`);
ok(applyStance("supported", { stance: "re-verify" }, { localGrade: "checked" }) === "supported", "re-verify uses the recomputation, capped at the carried grade: a receiver wanting more grounds its own claim");

console.log("\n[4] the deliberate breaks");
const refused = throws(() => makeStancePolicy({ by_origin: { "store:mill": { stance: "discount", caps: { supported: "checked" } } } }));
ok(!!refused && refused.includes("supported"), `a cap table that would raise a level is refused, naming the level (${refused})`);
ok(!!throws(() => makeStancePolicy({ default: "trust-everything" })), "an unknown stance is refused");
const brokenDiscount = (g, caps) => caps[g] || g; // assigns the table's value instead of capping by it
const brokenOut = brokenDiscount("supported", { supported: "checked" });
ok(raises("supported", brokenOut), `a stance that assigns instead of caps is caught by the oracle's own predicate: supported became ${brokenOut}`);

console.log("\n" + H + "\n" + (fails ? `check-stance: ${fails} FAILURE(S)` : "check-stance: OK") + "\n" + H);
process.exit(fails ? 1 : 0);
