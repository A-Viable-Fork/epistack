// Role: the oracle for the "alternatives assumed" reading (inbound docket IN-030). Ungrouped supports are
//   alternatives by the pinned rule (thm.ungrouped-singleton); the reading reports a claim that declares more
//   than asserted on two or more of them, and moves no grade.
// Contract: `node build/check-alternatives.mjs` exits non-zero on any failure. Invented fixtures, then the
//   committed snapshot through the local provider, whose count is printed as a finding.
// Invariant: read-only; the earned grades before and after the reading are byte-identical.
"use strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import * as R from "../kernel/schema/records.mjs";
import { makeSourceTable, makeKindTable } from "../kernel/schema/tables.mjs";
import { earnedGrade } from "../kernel/grounding/earned-grade.mjs";
import { alternativesAssumed } from "../kernel/analysis/alternatives.mjs";
import { createClientApi } from "../api/client-api.mjs";
import { createLocalProvider } from "../api/providers/local-provider.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
let fails = 0;
const ok = (c, m) => { console.log(`${c ? "  ok  " : " FAIL "} ${m}`); if (!c) fails++; };
const H = "=".repeat(80);
console.log(H + "\nCHECK-ALTERNATIVES: ungrouped supports read as alternatives, reported, no grade moved\n" + H);

const claim = (statement, declared_grade) => R.claimRecord({ kind: "measurement", statement, source_id: "S1", contributor_id: "P1", declared_grade });
const sup = (from, to, support_group) => R.linkRecord({ link_kind: "supports", from_identity: from.identity, to_identity: to.identity, ...(support_group ? { support_group } : {}), source_id: "S1", contributor_id: "P1", declared_grade: "corroborated" });
const A = claim("premise A", "corroborated"), B = claim("premise B", "asserted");
const C1 = claim("conclusion, two ungrouped supports, declared supported", "supported");
const C2 = claim("conclusion, two supports in one group, declared supported", "supported");
const C3 = claim("conclusion, two ungrouped supports, declared asserted", "asserted");
const C4 = claim("conclusion, one ungrouped support, declared supported", "supported");
const links = [sup(A, C1), sup(B, C1), sup(A, C2, "g"), sup(B, C2, "g"), sup(A, C3), sup(B, C3), sup(A, C4)];
const graph = { entries: [A, B, C1, C2, C3, C4], links };
const before = JSON.stringify(graph);
const flagged = alternativesAssumed(graph).map((x) => x.identity);
ok(flagged.length === 1 && flagged[0] === C1.identity, "only the claim with two ungrouped supports declared above asserted is reported");
ok(alternativesAssumed(graph)[0].ungrouped.length === 2, "the report names both ungrouped supports links");
ok(JSON.stringify(graph) === before, "the reading mutates nothing");
ok(JSON.stringify(alternativesAssumed(graph)) === JSON.stringify(alternativesAssumed({ entries: graph.entries.slice().reverse(), links: links.slice().reverse() })), "the reading is deterministic under input order");

// the consequence the reading warns of, on the pinned rule: alternatives deliver strongest-of, one group weakest-of.
const S = (g) => ({ supportEarned: g, linkGrade: "corroborated", footprint: [] });
const alt = earnedGrade({ kind: "measurement", ceiling: "checked", constitutive: false, checkingRecords: [], supports: [{ ...S("corroborated"), linkIdentity: "l1" }, { ...S("asserted"), linkIdentity: "l2" }] });
const grp = earnedGrade({ kind: "measurement", ceiling: "checked", constitutive: false, checkingRecords: [], supports: [{ ...S("corroborated"), group: "g" }, { ...S("asserted"), group: "g" }] });
ok(alt.S === "corroborated" && grp.S === "asserted", `ungrouped delivers strongest-of (${alt.S}), one group weakest-of (${grp.S}): the semantics stays as pinned`);
const drop = earnedGrade({ kind: "measurement", ceiling: "checked", constitutive: false, checkingRecords: [], supports: [{ ...S("corroborated"), group: "g" }] });
ok(drop.S === "corroborated", "removing the weak member of a group raises delivery: a subtraction recomputes, never assumes a fall");

// the api exposes it over the committed snapshot; the count is a finding, not a failure.
const snapshot = JSON.parse(readFileSync(join(ROOT, "vendor/gate/snapshot.json"), "utf8"));
const api = createClientApi(createLocalProvider(snapshot));
const readBefore = JSON.stringify(api.read({}));
const found = api.alternativesAssumed({});
ok(Array.isArray(found), `the api reads it over the committed snapshot: ${found.length} claim(s) with alternatives assumed`);
ok(JSON.stringify(api.read({})) === readBefore, "every earned grade in the snapshot is byte-identical after the reading");
console.log("\n" + H + "\n" + (fails ? `check-alternatives: ${fails} FAILURE(S)` : "check-alternatives: OK") + "\n" + H);
process.exit(fails ? 1 : 0);
