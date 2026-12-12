---
Type: record
Purpose: "Records every item other repositories and sessions have sent toward EpiStack as of 2026-12-12, each with its receipt, a graded verdict and a recommended disposition, for the operator to rule on before anything is built."
Depends on: []
Depended on by: []
---

# Inbound docket, 2026-12-12

Built from a read of EpiStack `main` at `b3742e8` and of every sibling repository this session could reach, each at the commit named in its receipt. This is a proposal: every verdict below is the session's, every disposition is a recommendation, and no rightness item is closed here. The operator rules. Nothing in this docket has been built, and nothing has been sent to another repository.

The documents read first, at `b3742e8`: `CLAUDE.md`, `.infra/CONVENTIONS.md`, `docs/design-axioms.md`, `docs/status-ledger.md`, `docs/sorry-ledger.md`, `docs/schema-revisions.md`, `docs/exclusion-reservoir.md`, `docs/parameters-register.md`, `docs/composition-spec.md` (the kernel algebra and the crossing), and the kernel modules each ruling cites.

## How to read a receipt

EpiStack is a public repository and most of its siblings are private. A receipt from a public source (EpiStack, Knowledge-Game, EpiTrellis, Math_Map, Formalization) quotes or names the line. A private source is named by an opaque identifier, P-01 to P-27, and each receipt in it by a location identifier (`P-07:L03`) beside the first 16 hex digits of the sha256 of that line's bytes; the ask is paraphrased, never quoted. The map from identifiers to repositories, commits, paths and lines is held by the operator outside this repository, so anyone the operator shows it to can confirm each line by its hash and nobody else reads it here `[ruling: operator, 2026-12-12, Q1]`. This version replaced the first draft's repository names, commits and paths before anything was pushed. One source, P-06's outbound note, is staged by its author and not yet released; its items are entered and ruled on as pending its release, and its paper content is left out. Whether this policy is right is operator question Q1.

## In one read

44 items from 15 sources. Nine are adopt as recommended, needing only the go-ahead; nine are adopt or adopt modified once the operator rules a named question (one of them, IN-042, only if W-1 is approved); 12 are deferred to an existing or a new ledger line; three are declined or recommended for decline; seven need no change in EpiStack beyond a reply or an operator action; and four are the writing desk's pending formats. The questions that block the most are Q1 (receipts in a public repository), Q2 (an `attribution` kind), Q3 (the origin stance, built with P-03's grade maps as its second consumer) and Q4 (whether EpiStack owns paper-level records).

The strongest convergence found: four repositories built attribution claims ("source S states P under conditions C") by hand, and three asked, in different words, that a model family count as one party. The largest single finding about EpiStack's own code: an ungrouped support is its own alternative group, so a consumer that omits `support_group` gets strongest-of where it meant weakest-of; three repositories met this independently.

## Reach

Reached: EpiStack `b3742e8` and its three non-main branches; Knowledge-Game `7820a4e` and its ten other branches by `git ls-remote`, with `frontier-graph-api` at `6b48c66` read; EpiTrellis `39b6ea0`; Math_Map `8d8522f`; Formalization `5fbd701`; and sixteen private repositories, P-01 to P-16, each at the commit its receipts name, with their branches where a branch was ahead of the default with relevant files. The commits and branches of the private sources are in the identifier map the operator holds.

Not reached, or reached in part:

- Open pull requests and issues of Knowledge-Game and EpiTrellis: the GitHub API refuses this session for both (they are readable by git only). Their branches were listed and the relevant ones read.
- Eleven further repositories in the organization list, P-17 to P-27, and any others there: not attached. Code search over the organization indexes EpiStack alone, so whether they name EpiStack is unknown.
- Sources with nothing for EpiStack: P-13 (borrows T0-2 and the untyped type, asks nothing), P-14, Formalization and P-15 (the kit's checks only), P-16 (no mention), EpiTrellis (its last commit, `39b6ea0`, precedes the intake of PR #158; its two items not taken are already recorded in status ledger [5.9]).
- The writing desk's note has not landed anywhere this session could read. Its four formats are entered from the prompt's description (W items).

## Inventory

Type key: K new kernel; R record or format proposal; T take-back of downstream code; B bug or drift; F finding that bears on the schema; Q request for a built-but-missing function; P process.

| id | source | receipt | ask | type |
|---|---|---|---|---|
| IN-001 | EpiStack | `.infra/CONVENTIONS.md:9` ("Notes from other repositories or sessions arrive dated in `docs/inbound/`"); the directory is absent at `b3742e8` | create `docs/inbound/` so notes have their landing place | P |
| IN-002 | EpiStack | branches `claude/decomposition-drift` (`8beba00`), `claude/readme-timeless` (`428d904`), `ccr-e0ba506d-4pnkp0` (`23e4a8d`) | retire branches the squash merges superseded | P |
| IN-003 | P-01 | `P-01:L01` sha256:d2485db1ee986219 | correct `docs/extending-the-kernel.md`, which names a proof floor the lattice lacks | B |
| IN-004 | P-02 | `P-02:L01` sha256:7c8290a45c2564ff; `P-02:L03` sha256:b17434aeac4ba619 | re-vendor the kit from 0.7.2; the `imports` check generalizes part of `check-map` | P |
| IN-005 | P-03; P-02 | `P-03:L01` sha256:07a1df2e870bbba6; `P-02:L02` sha256:14943fb4ff1c39de | one compost entry format in the kit (P-03) against leave local (P-02) | R, conflict |
| IN-010 | P-04; P-05; P-06 (pending release); P-07 | `P-04:L01` sha256:4529568291808151 (one of 170 such files); `P-05:L01` sha256:ff71ca5c286a36a1 (166 attribution claims in its kernel file); `P-06:L01` sha256:f7ee3968e915dda5; `P-07:L01` sha256:1428c76895119e89 | an attribution claim, "source S states P under conditions C", distinct from P, with a locator and receipts | R |
| IN-011 | P-05; P-09 | `P-05:L02` sha256:5139a3596c32fd6c; `P-09:L01` sha256:f0e16b88300767c1 | a record for an open question, and an edge by which a claim becomes, or partly becomes, a question | R |
| IN-012 | P-06 (pending release); P-09; P-01 | `P-06:L02` sha256:e568a9df8dd34a16; `P-09:L01` sha256:f0e16b88300767c1; `P-01:L02` sha256:b20ee7ff8dbe5fc3 and `P-01:L11` sha256:0bc9213476bd01e1 | citation roles (precedent, illustration, foil, falsifier, critique) and an `implements` link kind for code bound to a rule | R |
| IN-013 | P-06 (pending release); P-07 | `P-06:L03` sha256:6e0142fa1f0a252c; `P-07:L02` sha256:f4c93e51685eef3b and `P-07:L07` sha256:eee39098953e301d | typed departures and conflict resolutions, and hypotheses carried on imported results | R |
| IN-014 | P-06 (pending release); P-09 | `P-06:L04` sha256:6a834b80f2615367; `P-09:L02` sha256:e9987a9089f2d36b | a mark on a characterized gap for whether it blocks release, and a closing kind a person's decision discharges | R |
| IN-015 | P-09 | `P-09:L01` sha256:f0e16b88300767c1 | a read depth for the shared conventions' `secondary` mark | F |
| IN-016 | P-09; P-05 | `P-09:L01` sha256:f0e16b88300767c1; `P-05:L03` sha256:5d81c5a1e2d22ae3 | a home for the design register (evidence, design, conjecture) | F |
| IN-017 | P-11 | `P-11:L01` sha256:06adb9e01aca9319 | a source class for books; P-11 files press books as peer-reviewed meanwhile | R |
| IN-018 | P-12; P-11 | `P-12:L01` sha256:85d1c6fab4434672; `P-11:L02` sha256:2955b8aadec3d4f0 | source rows carry `derivation` (primary, derivative) and `works` beside the EpiStack fields | R |
| IN-019 | P-05 | `P-05:L01` sha256:ff71ca5c286a36a1 | a receipt whose file lives in another repository, at a commit | R |
| IN-020 | P-08 (a claim-writing report, on a branch) | `P-08:L01` sha256:ef8899d67a8d3119 | an export schema: status scale with kills visible, wording origin, a fixed flag, a role table apart from claim identity, PROV-O terms | R |
| IN-021 | P-07 | `P-07:L03` sha256:1c0a2316d66ec6d8 | the identity-collision hazard on supersession | B |
| IN-030 | P-01; P-09; P-07 | `P-01:L03` sha256:bd35750c503324f3; `P-09:L03` sha256:5c6607687d20c4df; `P-07:L04` sha256:6bf63467ff4c5318 | ungrouped supports combine strongest-of; removing a group member can raise a grade | F |
| IN-031 | P-07 | `P-07:L05` sha256:ec07e62bd765bb4c | leaf monotonicity of the earned grade under fixed structure, searched over 432 scenarios with no violation | F |
| IN-032 | P-01 | `P-01:L04` sha256:ffcfdc0e8767f80e | a cited claim's lower declared grade does not cap the grade the transfer copies | B (claimed) |
| IN-033 | P-01 | `P-01:L05` sha256:6d94e413d599dac8 | a bare constitutive kind grounds itself; it needs an admission check | F |
| IN-034 | P-08; P-06 (pending release); P-01 | `P-08:L02` sha256:eaa93e8e4285be30; `P-06:L05` sha256:bc475d41fe6f3495; `P-01:L01` sha256:d2485db1ee986219 | a model counted as one source; whether two model readers are disjoint; a checker-identity convention | F |
| IN-035 | P-08 | `P-08:L02` sha256:eaa93e8e4285be30 | a default for unruled foreign kinds: model-proposed kind rulings accepted in bulk by the person | Q |
| IN-040 | P-01; P-03; P-08; EpiStack | `P-01:L06` sha256:7bf89ffb91453a04; `P-03:L02` sha256:326b417577a5dc92; `P-08:L03` sha256:3eff828c7020fcf1; EpiStack status ledger [3.12] and `docs/parameters-register.md:24` (`PR-origin-stance`) | the origin verification stance, built, with a ruled per-level cap as its shape | Q |
| IN-041 | writing desk (pending); P-01 | prompt; `P-01:L07` sha256:ddb8febca2a3b854; EpiStack status ledger [3.9] | peer `merge`, specified and unbuilt | Q |
| IN-042 | EpiStack ledger; writing desk (pending) | status ledger [3.3] ("The remaining specified piece is the per-kernel grounding-profile read") | the per-member grounding profile across a running federation | Q |
| IN-043 | P-01; P-03 | `P-01:L08` sha256:0a12ffc3df0bba7a against `P-01:L09` sha256:c4333ff28856c8a7 and `P-03:L03` sha256:ccc62267678081e4 | contradicted as a lattice position below the bottom, or as an annotation beside the join | F, conflict |
| IN-044 | P-07; P-12; P-11; P-03 | `P-07:L06` sha256:9c0ef9616a0f7a94; `P-12:L02` and `P-11:L03`, both sha256:27bc1180e9d102e5; `P-03:L04` sha256:aac34f7f9a030e52 | new domain kernels seated on the substrate at `b3742e8`, and Math_Map's generated projection (specified) | K |
| IN-045 | P-01 | `P-01:L07` sha256:ddb8febca2a3b854 | nesting a meta kernel inside a meta kernel | F |
| IN-046 | P-08 | `P-08:L04` sha256:5bb7f594b20878fb | unify the record with the P-08 journal | R |
| IN-047 | P-01; P-12 | `P-01:L10` sha256:5a6e2329eb8c71a8 | a cross-repository reverse index, with `notify` extended to joins, bindings and runs | Q |
| IN-050 | Knowledge-Game; P-07 | KG `7820a4e kernel/governance/corpora/tables.js:5` ("DEPARTURE (the entrance listing): the \"identity\" kind ... was added by hand rather than by re-running the scaffolder"), `communities/epistack-competition/corpus/tables.js:5`; `P-07:L02` sha256:f4c93e51685eef3b | regenerate a kernel's tables without the scaffolder overwriting its claims file | T |
| IN-051 | Knowledge-Game (branch `frontier-graph-api`) | `6b48c66 api/frontier.js:17` (`export function frontierGaps`) | a frontier read: open gaps with no other open gap in their support cone | T |
| IN-052 | Knowledge-Game | `7820a4e upstream/lock.json:8` (`"commit_hash": "b778f35..."`) | Knowledge-Game still pins the freeze; the departures PR #157 took back stay in it until it re-pins | P |
| IN-053 | Knowledge-Game | `7820a4e docs/status-report.md:56` (SK-20), `:80` (SK-24), `:163` (the patch-history seam) | recency needs a timestamp or a ledger position; drafts need a typed attribution target; seams wait on [4.2], [4.5] and the remote provider | Q |
| IN-054 | P-06 (pending release); EpiStack | `P-06:L06` sha256:e392b188fb4befea; EpiStack `docs/ingestion-connector-findings.md:64` ("Wiring an authored claim's source_id straight to an ingested source_id is a small propose extension, specified and not built here.") | bind an authored claim's `source_id` to the ingested row | Q |
| IN-055 | P-06 (pending release); P-08 | `P-06:L01` sha256:f7ee3968e915dda5; `P-08:L05` sha256:28b7ec952e1aa21d | a paper as a fourth producer workflow; a translator from documents to claims | Q |
| IN-056 | EpiStack ledger | status ledger [4.7] | a contribution-shaped submission path with auto-merge on a green receipt | Q |
| IN-057 | EpiStack ledger | status ledger [4.11] | the queued decomposition passes and the Knowledge-Game app-side claims | Q |
| IN-058 | P-08 | `P-08:L06` sha256:fbf17aece8d04f30 | Formalization into EpiStack types with no residual but meaning: 62% of theorems lack an informal statement | F |
| W-1 | writing desk (pending) | the prompt's description | kernel pack: the kernels a paper draws on, any shape | R |
| W-2 | writing desk (pending); P-10; P-08 (its claim-writing report) | `P-10:L01` sha256:2e2ad7cc6c3e8e99 | paper bank: the claims and fixed phrasings a paper uses | R |
| W-3 | writing desk (pending) | the prompt's description; EpiStack `docs/parameters-register.md:26` (`PR-agent-policy`) | permission table: function by actor class, allow, allow with reason, or deny | R |
| W-4 | writing desk (pending); P-10; P-08 (its claim-writing report) | `P-10:L02` sha256:9e14407aaef42a81; `P-08:L07` sha256:f49ea5a3b4eeeb5d and `P-08:L08` sha256:567cd27f3dce8434 | link ledger: links from prose spans to claim records, with staleness | R |

Duplicates merged: citation roles arrive from P-06 and P-09 (IN-012); the question record from P-05 and P-09 (IN-011); attribution claims from four repositories (IN-010); one party per model from three (IN-034); the writing desk's two gaps are IN-041 (merge) and W-2 (a record type for paper-level objects). P-07's computation bindings and P-01's binding claim are one item (IN-012, `implements`).

## Clusters and dependency order

| cluster | items |
|---|---|
| docs and process | IN-001, IN-002, IN-003, IN-004, IN-005 |
| schema and records | IN-010, IN-011, IN-012, IN-013, IN-014, IN-015, IN-016, IN-017, IN-018, IN-019, IN-020, IN-021 |
| gate and grade | IN-030, IN-031, IN-032, IN-033, IN-034, IN-035 |
| federation and crossing | IN-040, IN-041, IN-042, IN-043, IN-044, IN-045, IN-046, IN-047 |
| periphery, producers and take-backs | IN-050, IN-051, IN-052, IN-053, IN-054, IN-055, IN-056, IN-057, IN-058 |
| writing desk | W-1, W-2, W-3, W-4 |

Order, where one item rests on another:

1. IN-001 first: every reply this docket drafts lands in some repository's `docs/inbound/`, and EpiStack's own needs to exist for the replies to point back.
2. IN-004 next, alone: re-vendoring changes the gate every later commit runs under.
3. IN-003, IN-030 (its documentation half), IN-031, IN-050: independent of each other and of every ruling.
4. IN-019 before IN-010: an attribution claim's receipts sit in another repository more often than not.
5. IN-010 before IN-055 and W-2: the paper producer and the paper bank both land attribution claims.
6. IN-034 before IN-035: a bulk kind ruling by a model needs the model to be one party first.
7. IN-040 before IN-042 and W-1: a pack crosses kernels, and each crossing reads the receiver's stance.
8. IN-041 only after W-1's note lands, or after a consumer names a case compose and federation cannot carry.
9. IN-011 and IN-012 before W-4: the link ledger types links by kind.
10. IN-014 before W-2: a paper's release reads which gaps block it.

## Rulings

Each item: the claim kind and evidence mark; the verdict; the Tier 0 check (trust boundary, hidden state, standalone open, grade above recomputation); the recommended disposition; the cost (files, the oracle that would prove it, the ledger line it would move).

### Docs and process

**IN-001. `docs/inbound/` is absent.** Truth, read: the convention names the directory and `b3742e8` has none. Confirmed. Tier 0: none touched. Adopt: create `docs/inbound/README.md` stating that a note is a proposal and how it is answered (folded in, modified, deferred, declined, with the commit and ledger line), with its row in `docs/corpus-index.md`. Cost: two files; `check-docs` and linter rule 9 already cover a new document; no ledger line moves.

**IN-002. Three stale branches.** Truth, read: `claude/decomposition-drift`'s tree equals `main`'s, `claude/readme-timeless`'s tree equals `ffa5d13` (the squash of #160), and `ccr-e0ba506d-4pnkp0` is an ancestor of `main`. Confirmed superseded. Tier 0: none. Recommend the operator delete the three remote branches; this session deletes nothing remote. Cost: none here.

**IN-003. `docs/extending-the-kernel.md` drifts from the kernel.** Truth, read: line 70 names "a provable kind at proof" and a floor "proof", while `kernel/schema/confidence.mjs:17` holds no proof position (the settled tier is checked, independently-rechecked, constitutive); line 72 lists six source classes where `kernel/schema/tables.mjs:19` holds eight (`ai-audit` and `formal-artifact` were added in [5.7]). Confirmed, both. Tier 0: none. Adopt: correct both passages with a dated correction note in the document (the earlier text stays, T0-7), and add a small oracle that fails when a document enumerates the source classes or the settled positions differently from the kernel's own lists. Cost: the document and `build/check-doc-enums.mjs`; no ledger line moves (a correction note under [3.11] or [5.9], operator's choice).

**IN-004. Re-vendor the kit from 0.7.2.** Rightness for the operator; utility for the checks. Truth, read: `infra.lock.json` holds 0.7.2; P-02 is at 0.13.0, and its report ran the 0.10.0 gate over EpiStack's tree with a pass. The 0.12.0 `imports` check reproduces P-03's, P-07's and the region kernels' zone checks; the report keeps EpiStack's runtime-flow and coverage parts of `check-map` local. Verdict: plausible, since 0.11.0 to 0.13.0 have not been run against this tree. Tier 0: the kit runs at build time only, so the bundle and the standalone open are untouched. Adopt modified: re-vendor to 0.13.0 in its own commit, keep `check-map` whole, leave `imports` off until a second pass shows it agrees with `check-map` on this tree, and draft the matching `consumers/epistack.json` change as a note for P-02. Cost: `.infra/`, `infra.lock.json`, `infra.json`; the gate's own run is the oracle; moves [5.10].

**IN-005. One compost format, or local formats.** Rightness, held in P-02. Truth: P-03 proposes one entry format in the kit and says the shapes were never compared; P-02's report recommends leaving compost local (read, both). The crux is whether EpiStack's `compost-ledger.md` rows, P-07's compost and P-13's reservoir rows already agree on four fields (what died, why, its receipt, what would revive it); nobody has compared them. Verdict: needs refinement. Tier 0: a kit format would be documents only. Defer: EpiStack keeps its compost ledger and exclusion store; offer the comparison as a note to P-02. Cost: none here.

### Schema and records

**IN-010. An `attribution` kind.** Truth, read: P-04 holds 170 `claims.yaml` files of `kind: attribution` written "epistack-shaped"; P-05's Part I kernel holds 166 attribution claims with receipts into P-04; P-07's import discipline cites "an imported claim" with a locator; P-06's note asks for the same family of claims. Four repositories converged on one shape (inferred: each wrote it independently, P-04 and P-05 by one session's pass). EpiStack has no such kind: `corpora/_shared/common-types.js` holds measurement, forum, declaration and comment. Verdict: plausible. The design question is rightness: the kind's ceiling, and what an entry must carry. Recommendation: a shared common kind `attribution`, ceiling `checked` (a claim about a text, settled by reading it against a receipt; two distinct-party readers with disjoint footprints reach independently-rechecked through the existing lift) *Correction, 2026-12-12.* That parenthesis is wrong: a ceiling of checked caps independently-rechecked to checked on the empirical axis (`capByCeiling`), so two readers raise confidence in an attribution without raising its grade above checked. Found while building the oracle (`check-attribution` [3])., with `admission_requirements: ["locator", "receipts"]` read by the built `WF-ADMISSION` ([5.5]), and the attributed proposition P kept as a separate claim, linked by nothing that carries grade: an attribution supports P only through a link a holder chooses to write. Tier 0: a new entry in the shared type subtree is data; its hash is new and no existing hash moves, since the bundles are per kind; adding a kind never edits a case. No grade rises: the kind's ceiling caps it, and the attribution grounds nothing about P by itself. Operator ruling needed (Q2). Cost: `corpora/_shared/common-types.js` (bundle and literal hash), `build/check-attribution.mjs` (fails today on the missing kind; passes when the kind exists, the gate declines an attribution without a locator or receipts, and an attribution's grade never reaches the proposition it attributes), a new ledger line [5.11].

**IN-011. A question record, and `becomes`.** Truth, read: P-05's kernel has ten questions as nodes and 87 `becomes` edges, and asks for a graded or partial `becomes`; P-09 carries eight `open:` terminals whose policy is that the argument stands under each answer. EpiStack has no question record and no such link (`kernel/schema/records.mjs:26`). Verdict: needs refinement. The crux: a question is either a claim of a kind whose ceiling is the floor (as `comment` is, `ungraded`), joined by a link kind that carries no support role, or a record outside the claim schema. The first reuses everything built (identity, gate, standing) and keeps questions out of every grade by construction. Tier 0: adding a link kind changes the one schema definition (T0-1 allows this); the guard is that the new kind enters no grade fold, checked the way `comment` is. Operator ruling needed (Q6). Cost: a common kind `question` at ceiling `ungraded`, a link kind `becomes` with an optional `part` statement for the partial case, and an oracle modelled on `check-comment`; a new ledger line.

**IN-012. Citation roles, and `implements`.** Truth, read: the requested roles split as P-06's note already maps them: evidence is `supports`; framework and anchor are `depends-on`; precedent, illustration, foil, falsifier, novelty threat and critique have no link kind. P-01's game-rules returns put the grade of a code binding on a separate fidelity claim ("this executable implements the rule"), with `implements` proposed as a link. Verdict: needs refinement. Recommendation: roles that carry no grade go on the link as a hashed extension, `role`, which no grade fold reads; this keeps the link-kind set small and the roles a community's free vocabulary. `implements` is better a claim than a link: a binding claim of its own kind, supported by tests, a differential second implementation or a Lean statement, as the returns describe, so its grade is earned and shown. Tier 0: an extension read by no fold moves no grade. Operator ruling needed (Q6). Cost: a documented `role` extension and an oracle that a role changes no grade; the binding kind as a second, later item.

**IN-013. Departures, resolutions and hypotheses on imports.** Truth, read: P-07 has a `departure` kind with six departure types and hypotheses on imports, each classified as met, departed or unassessed; Math_Map has hypothesis rows over a predicate vocabulary; P-06 asks for resolution types on a conflict. The shapes differ (extensions in P-07, a predicate vocabulary in Math_Map). Verdict: needs refinement. Tier 0: none yet. Defer to a new ledger line under [1.6], the reconciliation register, with the closing condition: a comparison of the two built shapes and one worked case each. Cost: none now.

**IN-014. Gap typing.** Truth, read: `kernel/schema/records.mjs:32` holds three closing kinds, `measurement-on-the-system`, `proof`, `direct-study`; nothing a person's decision discharges, and no mark for whether a gap blocks release. Verdict: plausible. Recommendation: a fourth closing kind, `ruling`, discharged when a ruling record ([5.4]) by the named party exists, and an optional `blocks_release` on the closing condition, kept only when present so no existing hash moves. Tier 0: no grade changes; a ruling that discharges a gap raises nothing by itself, since the claim's grade is still recomputed from its supports. Operator ruling needed (Q7) on both names. Cost: `records.mjs`, `characterized-gaps.mjs`, an oracle extension of `check-standing`; a new ledger line.

**IN-015. A read depth for `secondary`.** Truth, read: the conventions' evidence marks (read, secondary, inferred, recalled, unknown) grade a claim's basis; `READ_DEPTHS` grade how deeply a source was read. They answer different questions. Verdict: the ask is plausible as a crosswalk and dead as a schema change. Adopt modified: a documented crosswalk (recalled to `memory: true`; secondary to a source row whose depth is below `receipted`; read to `receipted`), no new field. Cost: one section in `docs/extending-the-kernel.md`.

**IN-016. The design register.** Rightness, read: the register (evidence, design, conjecture) is P-09's and P-05's own policy, ruled there; P-09's mapping already expresses evidence and conjecture as a cap on declared grade (its W2). Verdict for an EpiStack change: dead as stated, since a register is a community's free parameter and a consumer can cap it in its own kind table. Decline to the exclusion reservoir: "a register field in the shared schema", excluded because it is a consumer policy expressible as a declared-grade cap; reactivate when a second community needs the same three registers with the same caps.

**IN-017. A book class.** Truth, read: P-11 files press books as `peer-reviewed` because no class fits. That filing has a consequence its note does not name: a `peer-reviewed` source whose whole ancestry is `peer-reviewed` is a canonical root ([5.1]), dropped from footprints, so books filed this way stop counting against independence. Verdict: plausible, and the side effect makes it more than cosmetic. Recommendation: a `book` source class, outside the canonical-root rule unless the operator rules otherwise. Tier 0: a new class changes `SOURCE_CLASSES` (the one definition); no existing row changes. Operator ruling needed (Q8). Cost: `kernel/schema/tables.mjs`, the canonical-root test in `kernel/grounding/checks.mjs`, an oracle case in `check-independence`; [5.1] moves.

**IN-018. `derivation` and `works` on source rows.** Truth, read: P-12 and P-11 both carry them; P-11's comment says its rows are "shaped as P-12's", so this is one design used twice. `derivation` (primary, derivative) overlaps `rests_on`, which already lets the footprint see shared data. Verdict: marginal for the shared schema. Defer: the rows stay valid today because `makeSourceTable` drops unknown fields; record a ledger line to revisit when a third region needs it or when `derivation` is shown to carry what `rests_on` cannot.

**IN-019. A receipt into another repository.** Truth, read: P-05's receipts quote files in P-04 at a commit; EpiStack's source row keeps `files` as `{ path, sha256, method }` only (`kernel/schema/tables.mjs:30`), so a repository and commit given today are dropped. Verdict: plausible. Adopt modified: optional `repository` and `commit` on each `files` entry, kept only when given, so no existing hash moves; the receipt itself is unchanged, since the kernel never reads a file and the sha256 already pins the bytes. Tier 0: none; the kernel still hashes what it is handed. Cost: `tables.mjs`, an oracle case in `check-standing`; [5.2] moves.

**IN-020. The export schema of P-08's claim-writing report.** Truth, read and checked against `b3742e8`: most of it is built. Status with kills visible is `claim_standing.status` and kill records under T0-7; provenance is the source table, receipts and supersession; identity apart from role holds already, since identity is kind plus statement and roles live on links. New are `wording_origin` and the `fixed` flag, which are a paper bank's fields (W-2), and a JSON-LD or PROV-O export, which is a view. Verdict: confirmed as mostly built. Defer the export view to a periphery client; fold `wording_origin` and `fixed` into W-2. The report is model output and a lead: its prior-art findings were not verified here.

**IN-021. The identity-collision hazard.** Truth, read: P-07 records it as live; EpiStack closed it in [5.6] (a supersession whose successor has the superseded identity is refused), and P-07 re-pinned to `b3742e8` with no divergence. Confirmed closed. Reply only: P-07's record of the hazard can point at [5.6].

### Gate and grade

**IN-030. Ungrouped supports are alternatives.** Truth, read: `kernel/grounding/earned-grade.mjs:30` makes a support with no `support_group` its own singleton group, so ungrouped supports combine strongest-of; this is pinned as `thm.ungrouped-singleton`. Three repositories met the consequence: P-01's two runners found that a run's conclusion must put every necessary rule in one group; P-09's mapping had to rule all parents into one co-necessary group (W3) because 32 claims lack the field; P-07 found that removing a group member can raise a grade, and classified it as by design. Confirmed by design. Recommendation: keep the semantics, since flipping the default would move pinned grades and the math kernel's theorem; adopt a warning reading (a claim with two or more ungrouped supports and a declared grade above asserted is reported as "alternatives assumed") and a paragraph in `docs/extending-the-kernel.md`. Tier 0: a reading computes no grade. Cost: `kernel/analysis/` reading, `api` exposure, an oracle; [2.2] moves. P-07's structure-sense finding also answers part of [3.9]'s open question on `subtract`: removing partial support can raise a grade, so `subtract` must recompute, never assume a fall.

**IN-031. Leaf monotonicity.** Truth: P-07 searched 432 fixed-structure scenarios with zero violations and grounds the result in the lattice laws (secondary here: the search was not rerun). Verdict: plausible as a property of the code. Adopt: add `thm.leaf-monotone` to the math kernel at checked, by a differential check in `check-math-differential.mjs` over generated structures, three or more groups included, which P-07's search left out. Cost: the math corpus, the check; [3.6] moves.

**IN-032. Transfer ignores a lower declared grade.** Truth, read: `transfer.mjs:30` copies `derivedGrade`, and `kernel/store/decay.mjs:38` transmits a support's earned grade inside a store too; a declared grade below earned caps neither. So the transfer is consistent with the store, and the finding is about the rule, not a defect in the transfer. Rightness: should a holder's declared grade below its earned grade cap what it transmits? Verdict: needs refinement as a bug report; as a proposal, the session recommends decline: the contamination rule forbids advertising more than supports provide, and transmitting what recomputation confirms advertises nothing; a holder's modesty can be shown beside the grade as a reading. Operator ruling needed (Q10). Cost of decline: a reservoir row and a sentence in `docs/composition-spec.md`.

**IN-033. Constitutive self-grounding.** Truth, read: a declaration kind reaches the constitutive floor by kind alone; the mechanism a community uses to demand more is built, `admission_requirements` read by `WF-ADMISSION` ([5.5]). Confirmed that no new mechanism is needed. Adopt: document the pattern (a constitutive kind that requires, say, a fidelity reference), with one example in `docs/extending-the-kernel.md`; P-01's kind rule R6 is P-03's to adopt in its own grade maps.

**IN-034. A model family as one party.** Truth: P-08 proposes counting a model as one source; P-06 asks whether two model readers are disjoint; P-01 proposes that each external system is its own checker and a blind reader of the grader's model family counts as self (read, all three). The party table ([5.1]) already carries `authority_root` and `source_footprint`, so the convention can be stated as data: every instance of one model family shares one authority root. Verdict: plausible; the training-corpus overlap between families stays open. Tier 0: none; independence can only fall. Operator ruling needed (Q5). Cost: a party-table convention in `docs/extending-the-kernel.md`, an oracle case in `check-independence` (two readers of one family read as one party); [5.1] moves.

**IN-035. Bulk kind rulings proposed by a model.** Rightness: whether a person may accept a model's proposed kind rulings in bulk. Truth, read: the rulings mechanism records who ruled ([5.4]); a model's proposal would be a contribution, and the person's acceptance a ruling. Verdict: plausible once IN-034 lands. Defer: a periphery producer, recorded as a ledger line under [4.7]; nothing in the kernel changes.

### Federation and crossing

**IN-040. The origin stance, built.** Truth, read: [3.12] specifies a per-origin transform of `carried_grade` at `citeDomainClaim`, keyed on `source_store`, with four values; P-03 has built ruled grade maps whose rows it treats as caps met against recomputation, never assignments; P-01's returns read a grade map as exactly an origin stance per native level plus fit caps; P-08's blueprint routes standing across repositories through the untyped type with wholesale per-category crossings. Three sources converge on one mechanism. Verdict: plausible, with a second consumer ready. Recommendation: build the stance at the crossing as specified, its `discount` value taking a ruled per-level cap table in P-03's shape. Tier 0: every stance lowers or keeps the carried grade; none raises it, and `compositeGrade`'s min and ceiling stay untouched. Whether `accept-native` stays the default is the open question [3.12] names. Operator ruling needed (Q3). Cost: `kernel/composition/transfer.mjs` or a sibling module, `build/check-stance.mjs` (the four-stance crossing demo, and a deliberate break where a stance raises a grade and the oracle names it); [3.12] moves from specified to built.

**IN-041. Peer merge.** Truth, read: [3.9] specifies merge as flooring incoming permissive claims as compose does, with its distinctness from compose an open pass. P-01's returns note that inner standing reaches an outer kernel only through a fork, a same-hash crossing or merge. No source names a case that compose plus forks cannot carry. Verdict: needs refinement. Defer until W-1's note lands or a consumer names such a case; the oracle is the one [3.9] already plans (closure, the governing law, and a deliberate break).

**IN-042. Grounding profile per member.** Truth, read: `kernel/composition/profiles.mjs` exists; the per-member read over a running federation is the remaining piece of [3.3]. Verdict: plausible and small. Adopt if W-1 is approved (a pack would show it). Cost: an api read, an oracle over `corpora/federation/`; [3.3] moves.

**IN-043. Contradicted.** Truth, read: P-01's grade-maps contract carries the 2026-12-08 ruling that the lattice is extended at the bottom with contradicted; its returns of the same day and P-03's corpora note record contradicted as an annotation beside the join, under a later ruling (2026-12-09). The crux: a position below the bottom would rise when compose floors it to ungraded. EpiStack needs nothing either way: `contradicts` routes to the reconciliation register and a flag withholds from support. Confirmed no change here. Reply: name the two P-01 passages so the earlier one is annotated there.

**IN-044. New domain kernels.** Truth, read: P-12 and P-11 are seated by rung 4 at `b3742e8` with empty divergences; P-07 re-pinned to `b3742e8` with none; Math_Map's generated projection is specified and has no commit. Each entered as a federation member or a vendored seat, and none needed a kernel edit, which is T0-4 holding on three new cases. Confirmed. No EpiStack change; record them in [3.3] as external members if the operator wants the ledger to count them. Cost: a ledger sentence.

**IN-045. Nesting meta kernels.** Truth, read: compose keeps the host's native set, so a bracket carries no standing; nesting is expressible with built compose, and inner standing crosses only by fork, same hash or merge. Confirmed. No change; a paragraph in `docs/kernel-taxonomy.md` if the operator wants it stated.

**IN-046. Journal unification.** Rightness, held in P-08 (its own ruling). Truth, read: its blueprint lists unification with the journal as what EpiStack's record lacks for that use. No concrete schema ask has been sent. Verdict: needs refinement. Defer until P-08 sends a field-level proposal.

**IN-047. A cross-repository reverse index.** Truth, read: P-12 vendors `notify.mjs` unwired and names P-03's proposed reverse index; P-01's history returns ask for notify extended to joins, bindings and runs. The index spans repositories, which is P-03's place under its own ruling. Verdict: plausible, elsewhere. Decline for EpiStack with the reason: the reverse index is P-03's part; EpiStack's `notify` stays the per-boundary primitive it reuses.

### Periphery, producers and take-backs

**IN-050. Regenerate tables without losing claims.** Truth, read: `scaffolder/new-kernel.mjs:85` always writes a fresh `<id>-data.js`, so Knowledge-Game hand-added kinds three times and P-07 hand-mirrors its `departure` kind, each recording a departure. Two repositories need the same fix, which meets the shared-mechanism rule. Confirmed. Adopt: a `--tables-only` option that rewrites `tables.js` from the config and leaves the claims file and build scripts alone. Tier 0: build tooling only. Cost: `scaffolder/new-kernel.mjs`; extend `check-upstreamed` (fails today: running with `--tables-only` rewrites the data file; passes when the data file is byte-identical and the new kind appears); [5.7] moves.

**IN-051. The frontier read.** Truth, read: `api/frontier.js` on Knowledge-Game's unmerged branch computes open gaps with no other open gap in their support cone, over the vendored `supportCone`. One consumer, and an unmerged branch. Verdict: plausible. Defer until it merges and a second client (W-1's desk is a candidate) needs it; then it belongs in `api/` beside `gaps`.

**IN-052. Knowledge-Game's pin.** Truth, read: Knowledge-Game pins `b778f35`, the freeze, so the governance-hash and ladder departures [5.7] took back remain in its tree. Confirmed. Knowledge-Game's action; reply note only.

**IN-053. Knowledge-Game's seams.** Truth, read: SK-20 needs a ledger position or a timestamp for recency; the credential, patch-history, remote-provider and standing-economy seams wait on [4.2], [4.5] and [4.4]; SK-24 asks for a typed attribution target on drafts. All map onto existing specified lines. Defer to those lines; SK-24 is served by IN-010 once an attribution kind exists, as a target the draft can name.

**IN-054. Source binding.** Truth, read: specified, small, unbuilt (`docs/ingestion-connector-findings.md:64`). Confirmed. Adopt: the propose extension that sets an authored claim's `source_id` to the ingested row. Cost: `api/` propose path, an oracle extension of `check-produce`; the ingestion line moves.

**IN-055. A paper as a producer.** Truth, read: [4.11] decomposes EpiStack's own documents by span; P-08 found that a document-to-claims translator is where grounding stalls in federation; P-06's note proposes the paper as a fourth producer workflow beside video, web and data. Verdict: plausible. Defer to a new periphery ledger line, after IN-010; its first instance is the operator's choice (the note proposes a public paper; pending its release).

**IN-056, IN-057.** No inbound item asks for these now. They stay as ledgered ([4.7], [4.11]).

**IN-058. The meaning residual.** Truth, read: Formalization types with zero residual in kinds, links and grades; the residual is informal statements. A finding for Formalization and Math_Map; for EpiStack it confirms the crossing machinery on a checker-backed corpus. No change.

### The writing desk (pending its note)

Ruled from the prompt's description alone, and to be ruled again when the note lands. The four readings it reports were checked at `b3742e8` and hold: only `supports` enters the grade fold (`kernel/store/decay.mjs:35`); `depends-on` feeds the currency check (`kernel/store/currency.mjs:18`); claim identity is kind plus statement (`records.mjs:102`); a restatement joins identities in the gate's closure (`gate.mjs:20`). Its reading that a pack is a federation, never `compose`, holds: compose floors every claim it crosses from B ([3.9]).

**W-1. Kernel pack.** What can be ruled now: a pack over any kernel shape is a federation manifest in the [3.3] sense, and a lens over it is `project()` (built). A pack is data, so it belongs in `corpora/` or the consumer's store, and it needs the stance (IN-040) and the profile read (IN-042). What waits for the note: its fields and its identity.

**W-2. Paper bank.** What can be ruled now: P-10's phrasing bank already holds fixed phrasings as expressions with `source` (author, model, external, generation) and graded fit, which P-08's claim-writing report's `wording_origin` restates; the claims half is a set of claim identities. The gap the desk names, no record type for paper-level objects, is real at `b3742e8`. The crux is ownership: EpiStack holds claim records, P-10 holds the expression store and its checks. Operator ruling needed (Q4).

**W-3. Permission table.** What can be ruled now: it is `PR-agent-policy` (`docs/parameters-register.md:26`) made concrete per paper, a free parameter; it must never enter a grade, and it governs who may act, so it sits in the periphery or the community's configuration. What waits: whether EpiStack's parameters register should name a format.

**W-4. Link ledger.** What can be ruled now: the anchor map [4.11] builds already binds spans to claims at a document hash; currency over `depends-on` is built; P-10's `used_in` match strings and P-08's claim-writing report's recommendation (a stable id plus a flag when a linked passage's hash changes) agree on staleness by hash. P-08's claim-writing report's receiving note leaves open which link kinds carry a flag and how flags rank; that is the design question to put to the desk.

## Operator questions, in order of what they block

1. **Q1. Receipts in a public repository.** This docket quotes public sources and gives private ones by path, commit, line and hash. Keep that policy (recommended), move the docket to a private repository with a pointer here, or quote verbatim? Blocks committing and pushing this file, and every reply note.
2. **Q2. An `attribution` kind** (IN-010): adopt as a shared common kind, ceiling `checked`, requiring a locator and receipts? Blocks IN-055, W-2, and SK-24's target.
3. **Q3. The origin stance** (IN-040): build it now with P-03's per-level caps as the `discount` shape, and does `accept-native` stay the default? Blocks IN-042 and W-1.
4. **Q4. Paper-level records** (W-2): does EpiStack own a paper record (the bank's claim set, the pack), or do those live in Knowledge-Game and P-10 with EpiStack providing reads? Blocks W-1 to W-4.
5. **Q5. One party per model family** (IN-034). Blocks IN-035.
6. **Q6. New vocabulary** (IN-011, IN-012): a `question` kind with a `becomes` link; citation roles as a link extension; `implements` as a binding claim. Blocks W-4.
7. **Q7. Gap typing** (IN-014): a `ruling` closing kind and `blocks_release`.
8. **Q8. A `book` source class** (IN-017), outside the canonical-root rule.
9. **Q9. Kit re-vendor** (IN-004) to 0.13.0, `imports` off at first.
10. **Q10. Declared grade as a cap** (IN-032): the session recommends decline.
11. **Q11. Branch deletion** (IN-002): the operator's action.

## Recommended now, with no ruling beyond the go-ahead

IN-001, IN-003, IN-015 (the crosswalk), IN-019, IN-030 (the reading and the paragraph), IN-031, IN-033 (the paragraph), IN-050, IN-054, and the reply notes for IN-021, IN-043 and IN-052.

## Rulings received, 2026-12-12

The operator ruled every question on 2026-12-12. Each line is the operator's; how each item was then built, deferred or blocked is recorded in the status ledger at the line the item names, and in the commit that built it.

| question | ruling |
|---|---|
| Q1 | Redact: private repositories, commits, paths and lines become opaque identifiers, the hashes stay, and the map is held outside this repository; public sources stay as written. `[ruling: operator, 2026-12-12]` |
| Q2 | Adopt `attribution`: a shared common kind, ceiling `checked`, `admission_requirements` locator and receipts; P stays a separate claim. `[ruling: operator, 2026-12-12]` |
| Q3 | Build the origin stance at the crossing; `discount` takes a per-level cap table; `accept-native` stays the default. `[ruling: operator, 2026-12-12]` |
| Q4 | EpiStack does not own paper records: P-10 and Knowledge-Game own them, and EpiStack provides reads. W-1 to W-4 are ruled accordingly. `[ruling: operator, 2026-12-12]` |
| Q5 | One `authority_root` per model family. `[ruling: operator, 2026-12-12]` |
| Q6 | A `question` kind at ceiling `ungraded` with a `becomes` link carrying an optional `part`; `role` as a hashed link extension read by no fold; `implements` as a binding claim kind, which may land after the other two. `[ruling: operator, 2026-12-12]` |
| Q7 | A `ruling` closing kind, and an optional `blocks_release` kept only when present. `[ruling: operator, 2026-12-12]` |
| Q8 | A `book` source class, outside the canonical-root rule. `[ruling: operator, 2026-12-12]` |
| Q9 | Re-vendor the kit to 0.13.0 in its own commit, `check-map` kept whole, `imports` off. `[ruling: operator, 2026-12-12]` |
| Q10 | Decline the declared-grade cap. `[ruling: operator, 2026-12-12]` |
| Q11 | The operator deletes the three branches. `[ruling: operator, 2026-12-12]` |

Approved as recommended: IN-001, IN-003, IN-015, IN-019, IN-030, IN-031, IN-033, IN-050, IN-054, and reply drafts for IN-021, IN-043 and IN-052, kept in `docs/inbound/outbound-drafts/` and sent nowhere. Unblocked as follow-ons: IN-042, with W-1 ruled under Q4, and IN-035 as a ledger line. Every item marked defer stays deferred. `[ruling: operator, 2026-12-12]`


## Disposition, 2026-12-12

How Phase 5 carried out the rulings. Each built item was gated before its commit; each new oracle was shown to fail first, on the unchanged code or on a mutant, and no existing corpus hash moved. Items not listed here keep the disposition the docket gives them.

| item | disposition | commit | ledger line |
|---|---|---|---|
| Q1 | built: this docket redacted, the map held outside the repository | 1059dd1 | none |
| IN-001 | built: `docs/inbound/` | a2100da | none (as the docket says) |
| IN-004, Q9 | built: kit 0.13.0; the consumer record drafted for P-02 | 6707289, a2100da | [5.10] |
| IN-003 | built: the guide corrected, `build/check-doc-enums.mjs` | 7e4a769 | none (as the docket says) |
| IN-030 | built: `alternativesAssumed` and the paragraph | 147dc48 | [2.2] |
| IN-031 | built: leaf monotonicity grounded at checked | 8f45dd1 | [3.6] |
| IN-050 | built: `--tables-only` in the scaffolder | 109cb5d | [5.7] |
| IN-019 | built: a files entry names its repository and commit | ecf0340 | [5.2] |
| IN-010, Q2 | built: `attribution`, ceiling checked, `check-attribution` | d99bfcc | [5.11] |
| IN-034, Q5 | built: one authority root per model family, `check-independence` [4b] | 1f1f564 | [5.1] |
| IN-035 | recorded as a deferred line | b224c64 | [4.7] |
| IN-040, Q3 | built: the origin stance, `check-stance` | ba17ff2 | [3.12] |
| IN-042 | built: the federation grounding profile, `check-federation-profile` | 276fb5b | [3.3] |
| W-1 to W-4, Q4 | ruled: paper records live in P-10 and Knowledge-Game, EpiStack provides reads | ac175be | [5.12] |
| IN-011, IN-012, Q6 | built: `question`, `becomes` with `part`, `role`; `implements` deferred, its ceiling unruled | 4a6b4a4 | [5.13] |
| IN-014, Q7 | built: the `ruling` closing kind and `blocks_release` | b20ff0b | [5.14] |
| IN-017, Q8 | built: the `book` source class, `check-independence` [4c] | 9953ac5 | [5.1] |
| IN-015 | built: the evidence-mark crosswalk | a1c2338 | none (a section in the guide) |
| IN-033 | built: the constitutive-kind paragraph | ba38bf4 | none (a section in the guide) |
| IN-054 | built: the source binding, `check-ingest` [6] | cc4b558 | the periphery-workflows paragraph |
| IN-032, Q10 | declined: a reservoir row and a sentence in `docs/composition-spec.md` | 715c2dc | none |
| IN-021, IN-043, IN-052 | reply drafts in `docs/inbound/outbound-drafts/`, sent nowhere | 2f2532f | none |
| IN-002, Q11 | the operator's action; the commands are in the session report | none | none |
