// Role: the oracle for the question vocabulary and citation roles (inbound docket IN-011 and IN-012, ruled Q6):
//   a shared `question` kind at ceiling ungraded; a `becomes` link by which a claim becomes, or partly becomes,
//   a question, carrying an optional `part`; and `role` on any link as a hashed extension no grade fold reads.
//   Modelled on build/check-comment.mjs: none of the three moves a grade.
// Contract: `node build/check-question.mjs` exits non-zero on any failure. Invented fixtures; imports the
//   kernel, the glossary and the shared subtree.
// Invariant: read-only; every fixture is invented here.
"use strict";
import { createRequire } from "node:module";
import * as R from "../kernel/schema/records.mjs";
import { makeSourceTable, makeKindTable } from "../kernel/schema/tables.mjs";
import { hashTypeBundle } from "../kernel/schema/type-hash.mjs";
import { genesis } from "../kernel/store/state.mjs";
import { apply } from "../kernel/store/apply.mjs";
import { derivedGrade, storeViewOf } from "../kernel/store/decay.mjs";
import { decide } from "../kernel/gate/gate.mjs";
import { KINDS as GLOSSARY_KINDS, LINKS as GLOSSARY_LINKS } from "../kernel/schema/glossary.mjs";

const require = createRequire(import.meta.url);
const { COMMON_BUNDLES, COMMON_TYPE_HASHES } = require("../corpora/_shared/common-types.js");
let fails = 0;
const ok = (c, m) => { console.log(`${c ? "  ok  " : " FAIL "} ${m}`); if (!c) fails++; };
const throws = (f) => { try { f(); return false; } catch { return true; } };
const H = "=".repeat(80);
console.log(H + "\nCHECK-QUESTION: open questions, the becomes link and citation roles, none moving a grade\n" + H);

console.log("\n[1] the vocabulary is in the schema");
const qb = COMMON_BUNDLES.question;
ok(!!qb && qb.ceiling === "ungraded" && COMMON_TYPE_HASHES.question === hashTypeBundle(qb), "the shared subtree holds question at ceiling ungraded, its hash verified");
for (const k of ["measurement", "forum", "declaration", "comment", "attribution"]) ok(COMMON_TYPE_HASHES[k] === hashTypeBundle(COMMON_BUNDLES[k]), `the ${k} hash is unmoved`);
ok(!!GLOSSARY_KINDS.question && !!GLOSSARY_LINKS.becomes, "the glossary describes the question kind and the becomes link");
const L = (raw) => R.linkRecord({ source_id: "S1", contributor_id: "P1", declared_grade: "ungraded", ...raw });
ok(!throws(() => L({ link_kind: "becomes", from_identity: "c", to_identity: "q" })), "a becomes link is a link kind the schema accepts");
const partial = L({ link_kind: "becomes", from_identity: "c", to_identity: "q", part: "whether the invented effect holds below an invented threshold" });
ok(partial.part === "whether the invented effect holds below an invented threshold" && partial.canonical.part !== undefined, "a partial becomes carries its part, declared and hashed");
ok(throws(() => L({ link_kind: "supports", from_identity: "c", to_identity: "q", part: "x" })), "part is refused on any link but becomes");
ok(throws(() => L({ link_kind: "becomes", from_identity: "c", to_identity: "q", part: "" })), "an empty part is refused");
const sup = L({ link_kind: "supports", from_identity: "a", to_identity: "b", declared_grade: "supported" });
ok(sup.canonical.part === undefined && sup.part === undefined, "a link with no part keeps its old canonical shape");

console.log("\n[2] a question and its becomes links move no grade");
const KINDS = makeKindTable([{ kind: "measurement", ceiling: "checked" }, { kind: "question", ceiling: qb ? qb.ceiling : "ungraded" }]);
const TABLES = { sourceTable: makeSourceTable([{ source_id: "S1", source_class: "dataset", rests_on: [] }]), kindTable: KINDS };
const claim = (kind, statement, declared_grade, checks) => R.claimRecord({ kind, statement, source_id: "S1", contributor_id: "P1", declared_grade, checking_records: checks });
const P = claim("measurement", "an invented premise", "checked", [{ checker_id: "C2", method_class: "replication", method: "re-ran", checked_at_state: "ST0", outcome: "confirms", independence: "distinct-party" }]);
const C = claim("measurement", "an invented conclusion", "supported", []);
const pc = L({ link_kind: "supports", from_identity: P.identity, to_identity: C.identity, support_group: "g", declared_grade: "checked" });
let st = apply(genesis(), { entries: [P, C], links: [pc], applied_contribution_hash: "H1", receipt_reference: "R1" });
const before = { P: derivedGrade(st, P.identity, TABLES), C: derivedGrade(st, C.identity, TABLES) };
const Q = claim("question", "does the invented conclusion hold below the invented threshold?", "ungraded");
const becomes = L({ link_kind: "becomes", from_identity: C.identity, to_identity: Q.identity, part: "below the invented threshold" });
const r = decide({ hash: "H2", entries: [Q], links: [becomes] }, storeViewOf(st, TABLES));
ok(r.decision === "accepted", "a question and a claim's becomes link into it are admitted");
st = apply(st, { entries: [Q], links: [becomes], applied_contribution_hash: "H2", receipt_reference: "R2" });
ok(derivedGrade(st, P.identity, TABLES) === before.P && derivedGrade(st, C.identity, TABLES) === before.C, `the claims' grades are unmoved (${before.P}, ${before.C})`);
const qs = L({ link_kind: "supports", from_identity: P.identity, to_identity: Q.identity, support_group: "g", declared_grade: "checked" });
const st2 = apply(st, { entries: [], links: [qs], applied_contribution_hash: "H3", receipt_reference: "R3" });
ok(derivedGrade(st2, Q.identity, TABLES) === "ungraded", "a question earns ungraded whatever supports it: its ceiling is the floor");

console.log("\n[3] a citation role is a hashed extension no fold reads");
const withRole = (role) => L({ link_kind: "supports", from_identity: P.identity, to_identity: C.identity, support_group: "g", declared_grade: "checked", ...(role ? { role } : {}) });
const roles = [undefined, "precedent", "illustration", "foil", "falsifier", "critique"];
const grades = roles.map((role) => derivedGrade(apply(genesis(), { entries: [P, C], links: [withRole(role)], applied_contribution_hash: "H", receipt_reference: "R" }), C.identity, TABLES));
ok(grades.every((g) => g === grades[0]), `the supported claim's grade is ${grades[0]} under every role and none`);
ok(roles.every((role) => withRole(role).identity === withRole(undefined).identity), "a role leaves the link's identity unchanged");
ok(withRole("foil").hash !== withRole("precedent").hash && withRole("foil").canonical.extensions.role === "foil", "a role is hashed with the link, under its extensions");

console.log("\n" + H + "\n" + (fails ? `check-question: ${fails} FAILURE(S)` : "check-question: OK") + "\n" + H);
process.exit(fails ? 1 : 0);
