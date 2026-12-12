// Role: the oracle for the shared `attribution` kind (inbound docket IN-010, ruled Q2): a claim that a source
//   states a proposition under conditions, kept apart from the proposition. It holds the kind to its ruling:
//   in the shared subtree at ceiling checked with its hash verified, admitted only with a locator and
//   receipts, capped at checked however it is checked, and grounding nothing about the proposition it
//   attributes unless a holder writes a supports link.
// Contract: `node build/check-attribution.mjs` exits non-zero on any failure. Invented fixtures; imports the
//   kernel and the shared subtree.
// Invariant: read-only; every fixture is invented here.
"use strict";
import { createRequire } from "node:module";
import * as R from "../kernel/schema/records.mjs";
import { makeSourceTable, makeKindTable } from "../kernel/schema/tables.mjs";
import { hashTypeBundle } from "../kernel/schema/type-hash.mjs";
import { decide } from "../kernel/gate/gate.mjs";
import { genesis } from "../kernel/store/state.mjs";
import { apply } from "../kernel/store/apply.mjs";
import { derivedGrade, storeViewOf } from "../kernel/store/decay.mjs";
import { hashOf } from "../kernel/schema/canonical.mjs";

const require = createRequire(import.meta.url);
const { COMMON_BUNDLES, COMMON_TYPE_HASHES, COMMON_ADMISSION } = require("../corpora/_shared/common-types.js");
let fails = 0;
const ok = (c, m) => { console.log(`${c ? "  ok  " : " FAIL "} ${m}`); if (!c) fails++; };
const H = "=".repeat(80);
console.log(H + "\nCHECK-ATTRIBUTION: source S states P under C, kept apart from P\n" + H);

console.log("\n[1] the kind is in the shared subtree as ruled");
const bundle = COMMON_BUNDLES && COMMON_BUNDLES.attribution;
ok(!!bundle, "the shared subtree holds an attribution bundle");
if (!bundle) { console.log("\n" + H + `\ncheck-attribution: ${fails} FAILURE(S)\n` + H); process.exit(1); }
ok(bundle.ceiling === "checked", "its ceiling is checked: a claim about a text, settled by reading it against a receipt");
ok(COMMON_TYPE_HASHES.attribution === hashTypeBundle(bundle), "its authored hash is the hash of its bundle");
ok(JSON.stringify(COMMON_ADMISSION.attribution) === JSON.stringify(["locator", "receipts"]), "its admission requirements are a locator and receipts");
for (const k of ["measurement", "forum", "declaration", "comment"])
  ok(COMMON_TYPE_HASHES[k] === hashTypeBundle(COMMON_BUNDLES[k]) && !(k in COMMON_ADMISSION), `the ${k} bundle and hash are unmoved and carry no admission requirement`);

const KINDS = makeKindTable([
  { kind: "measurement", ceiling: "checked" },
  { kind: "attribution", ceiling: bundle.ceiling, admission_requirements: COMMON_ADMISSION.attribution },
]);
const TABLES = { sourceTable: makeSourceTable([{ source_id: "S1", source_class: "peer-reviewed", rests_on: [] }, { source_id: "S2", source_class: "dataset", rests_on: [] }]), kindTable: KINDS };
const check = (who, foot) => ({ checker_id: who, method_class: "replication", method: "read the quote against the landed text", checked_at_state: "ST0", outcome: "confirms", independence: "distinct-party", footprint: foot });
const P = R.claimRecord({ kind: "measurement", statement: "an invented proposition P", source_id: "S2", contributor_id: "lab", declared_grade: "asserted" });
const att = (extra, checks, declared) => R.claimRecord({ kind: "attribution", statement: "invented source S1 states P under invented conditions C", source_id: "S1", contributor_id: "reader", declared_grade: declared || "checked", checking_records: checks, ...extra });
const FULL = { locator: "an invented section 2, paragraph 3", receipts: ["R-invented-1"] };

console.log("\n[2] the gate admits an attribution only with a locator and receipts");
const st0 = genesis();
const tryAdmit = (e, h) => decide({ hash: h, entries: [e], links: [] }, storeViewOf(st0, TABLES));
const rNone = tryAdmit(att({}, [check("C1", ["s1"])]), "H-none");
ok(rNone.decision !== "accepted" && JSON.stringify(rNone).includes("WF-ADMISSION"), "without a locator or receipts it is declined, naming WF-ADMISSION");
ok(tryAdmit(att({ locator: FULL.locator }, [check("C1", ["s1"])]), "H-loc").decision !== "accepted", "with a locator and no receipts it is declined");
ok(tryAdmit(att({ receipts: FULL.receipts }, [check("C1", ["s1"])]), "H-rc").decision !== "accepted", "with receipts and no locator it is declined");
const A = att(FULL, [check("C1", ["s1"])]);
const rA = tryAdmit(A, "H-A");
ok(rA.decision === "accepted", "with both, checked by a distinct party, it is admitted at checked");

console.log("\n[3] its ceiling caps it, and it grounds nothing about P by itself");
const A2 = att({ ...FULL, locator: "an invented section 4" }, [check("C1", ["s1"]), check("C2", ["s2"])], "independently-rechecked");
ok(tryAdmit(A2, "H-A2").decision !== "accepted", "two disjoint distinct-party readers do not lift it above checked: declared independently-rechecked is declined");
let st = apply(st0, { entries: [P], links: [], applied_contribution_hash: "H-P", receipt_reference: "R-P" });
const pBefore = derivedGrade(st, P.identity, TABLES);
st = apply(st, { entries: [A], links: [], applied_contribution_hash: "H-A", receipt_reference: hashOf(rA) });
ok(derivedGrade(st, A.identity, TABLES) === "checked", "the admitted attribution earns checked");
ok(derivedGrade(st, P.identity, TABLES) === pBefore, `P's grade is unmoved by the attribution beside it (${pBefore})`);
ok(A.identity !== P.identity, "the attribution and P are distinct claims: their identities differ");
const link = R.linkRecord({ link_kind: "supports", from_identity: A.identity, to_identity: P.identity, source_id: "S1", contributor_id: "holder", declared_grade: "supported" });
const st2 = apply(st, { entries: [], links: [link], applied_contribution_hash: "H-L", receipt_reference: "R-L" });
ok(derivedGrade(st2, P.identity, TABLES) !== pBefore, `only a supports link a holder writes carries it to P (${pBefore} to ${derivedGrade(st2, P.identity, TABLES)})`);

console.log("\n" + H + "\n" + (fails ? `check-attribution: ${fails} FAILURE(S)` : "check-attribution: OK") + "\n" + H);
process.exit(fails ? 1 : 0);
