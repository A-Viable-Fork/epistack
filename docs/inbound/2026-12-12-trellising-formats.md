---
Type: record
Purpose: "Proposes, from the Trellising build thread, a document record type and four paper-level formats for epistack to rule on at intake."
Depends on: []
Depended on by: []
---

# Inbound, 2026-12-12: Trellising formats

A proposal from the Trellising build (the writing desk: a Knowledge-Game surface for writing papers against claim graphs). Everything here is generation for the operator to rule on, except the lines marked as rulings. Nothing in `kernel/`, `api/` or `periphery/` changes with this note; it lands as text for the intake docket.

Read at epistack `b3742e8`, The_Race `c1555b1` and branch `claude/part-1-call-to-pause` at `2662ecb`, A_Thermodynamic_Trap `35caa89`, Knowledge-Game `a40b03e` and branch `claude/atlas-p8-design-contract` at `bab7025`.

Where this note lands. epistack had no `docs/inbound/` at `b3742e8`, although the shared convention names it. This note creates the folder with its corpus-index line; creating it is itself an intake item for the operator to keep or move.

## Summary

| Id | Asks for | Kind | Touches at b3742e8 | Depends on |
|---|---|---|---|---|
| TF-1 | A document record type: document, parts, units, summaries, order; glyph derived, never stored | rightness (the shape), utility (the derivation) | `kernel/schema/records.mjs`; [3.9]; Knowledge-Game SK-31 | none |
| TF-2 | A kernel pack format that takes any kernel shape, joined by federation by default | rightness | [3.3] federation; [3.9] compose, project | none |
| TF-3 | A paper bank format: a paper's pack, its selected claims and fixed statements, and its document | rightness | none yet; instance of TF-1 | TF-1, TF-2 |
| TF-4 | A permission table format: function by actor class, per paper, journaled | rightness | none yet | TF-3 |
| TF-5 | A link ledger format: prose span to claim, with the hashes that make staleness visible | rightness, utility | `kernel/schema/canonical.mjs` (claim identity) | TF-2, TF-3 |
| TF-6 | Two gaps the formats meet: no record type for paper-level objects; peer merge unbuilt | truth (read) | [3.9] merge | none |

## TF-1. The document record type

**Ruling it carries.** Knowledge-Game SK-31: the document structure (document, parts, units, summaries, order) goes to epistack as a proposed record type, and `glyph` is computed from the gate's result and the claim's `mark`, never stored [ruling: operator, 2026-12-11]. Read in Knowledge-Game `trellis/sorry-ledger.md` at `a40b03e`, row SK-31.

**What the shape is drawn from (read).** The_Race `research/part-1/kernel.json` at `2662ecb` holds `document {id, title, thesis, source}`, six `parts`, each `{id, title, summary {text, compresses}, units [{claim}]}`, 231 `claims {id, text, kind, mark, glyph, receipt, consists_of}`, 138 `edges {from, to, rel}` and a `closing {id, title, questions [{id, text, fed_by_count}]}`. Its claims carry `mark` in {read 166, inferred 65} and `glyph` in {read 166, secondary 55, conjecture 10}; edge `rel` is `becomes` (87) or `rests-on` (51), neither an epistack link kind.

**Proposed record (generation).**

```
document_record:
  identity      hash of the canonical form below, as claimRecord computes its own
  document_id   stable local id, e.g. "the-race-part-1"
  title         string
  thesis        optional claim reference (below), not free text: the thesis is a claim
  parts         ordered list; the order of the list is the reading order
    part_id     stable local id
    title       string
    summary     optional {text, compresses: [claim reference]}; text is an expression,
                compresses names what it compresses and moves no grade
    units       ordered list of unit
      claim     claim reference
      role      optional, open vocabulary (premise, objection, answer, question, example)
  closing       optional ordered list of questions, each a claim of kind question
  source        {repo, path} only; a file cannot name the commit that holds it
```

A claim reference is `{kernel, local_id}` resolved through the pack (TF-2) to a claim identity (`computeClaimIdentity(kind, statement)`), so a document points at claims and never copies them. A document record is a view over the graph: it adds order and grouping and no standing.

**The glyph rule (generation, to verify).** The glyph is a function of the gate's recomputed grade and the claim's `mark`, evaluated at read time, never written:

1. killed, if the claim is withdrawn or ruled dead in the gate's result;
2. conjecture, if the gate places the claim at the conjecture register or below the grounded floor;
3. otherwise `read` when `mark` is read, and `secondary` when `mark` is secondary or inferred.

Step 3 reproduces kernel.json exactly for the 166 read claims. For the 65 inferred claims, kernel.json shows 55 as secondary and 10 as conjecture; whether the gate's result separates those 10 as step 2 expects is unchecked (unknown) and is the first test an oracle for this rule should run. The mapping of `inferred` to the secondary shape is a choice (rightness), since the design contract has no inferred shape: Knowledge-Game `design/contract.json` at `bab7025` has five states, read, secondary, conjecture, killed and question.

**Operator questions.** Q1-1: is `role` an open vocabulary or a closed list? Q1-2: does `inferred` draw as secondary, or does the contract gain a sixth shape? Q1-3: does `becomes` (a source quote becoming a paraphrased claim) map to `restatement`, or is it a new link kind?

## TF-2. The kernel pack

**What it is (generation).** A named, reusable list of kernels at pins that a paper draws its claims from. A pack slot takes a kernel of any shape, because the algebra is closed: every operation returns a kernel (`docs/composition-spec.md`, "The kernel algebra", read).

```
kernel_pack:
  pack_id       e.g. "race-trap-2026-12"
  members       list of
    name        short namespace, e.g. "race"; claim references read race:QN6
    repo        e.g. "A-Viable-Fork/The_Race"
    pin         full commit
    entry       path to the kernel's claims, e.g. "claims/claims.yaml"
    shape       single | bottom-up | top-down
  join          federation (default) | compose {host: name} | composite {schema: ref}
  filter        optional project() predicate over intrinsic fields (kind, part, register)
```

**How each join maps to the algebra (read, with consequence inferred).**

- `federation`, the default. The [3.3] bottom-up meta kernel: members stay standalone, each keeps its own kinds and standing, and a cross-member link is a crossing that arrives untyped until an owned fork types it. This is the only join that keeps every member's standing as its home kernel computes it, which is why it is the default.
- `compose {host}`. The built `compose(A, B)`: the host keeps its native set and every other member floors to ungraded. Offered for a paper that argues from one kernel and only cites the rest.
- `composite {schema}`. A top-down meta kernel whose members are regions of one schema; the internal crossing is the identity. Offered only when the members already share a schema hash.

A single kernel is a pack of one member with no join. A member may itself be a federation or a composite; the pack does not flatten it.

**Lens.** A lens over a pack is `project(K, predicate)`: grades recompute over the restriction and can only fall (read, [3.9]). A grade-band lens does not distribute over compose (read, "The two structural laws"); under the federation default that boundary does not arise, since no member is floored.

**Operator questions.** Q2-1: is federation the default join (the Trellising plan says yes)? Q2-2: should the pack name members by a short namespace, or by store id only?

## TF-3. The paper bank

**What it is (generation).** One file per paper, `paper.yaml` in the paper's own repository, holding what the paper uses and in what order. The claim text stays in the kernels; the bank holds references, order and roles.

```
paper:
  id, title
  packs         [pack reference] and/or inline members (TF-2 shape)
  document      a TF-1 document_record: the paper's sections are its parts, its units its claims
  fixed         [{ref: "trap:PB-001", claim refs}]: phrasing-bank entries reused verbatim
  excluded      [{claim ref, reason, reactivation}]: claims considered and left out
  permissions   the TF-4 table
  ledger        path to the TF-5 link ledger
```

**What the two live kernels hold (read).** Both claim graphs share one core shape, so one reader serves both. The_Race `claims/claims.yaml` (128 claims) and A_Thermodynamic_Trap `claims/claims.yaml` (138) both carry `id, part, claim, kind, axis, register, rests_on, links, terminals`; The_Race adds `trellis`, the Trap adds `math` and `outline`. Ids are unprefixed and short (QN6, D6), so the pack namespace is needed. Both `standing.yaml` files are generated by `scripts/views.py` with `standing, limited_by, frames_out, best_case, register`; The_Race's standing values are {ruled, owed}, the Trap's {ruled, owed, abstract, cited}. Both phrasing banks (`phrasing/bank.yaml`: 36 entries in The_Race, 10 in the Trap) share `id, text, source, origin, added, claims, figure, fit, fit_note, carries, breaks, use, used_in`; The_Race adds `parts`, a phrase-to-claims split.

So the stage 1 stop condition (two kernels whose schemas differ enough that a common reader costs more than an adapter each) does not fire for these two: verdict confirmed for claims and banks. kernel.json is a third shape (its own claim set with receipts) and gets its own reader; TF-1 is what lets it converge.

**Operator questions.** Q3-1: does the bank live in the paper's repository (ruled in the Trellising plan: papers in their own repositories from Paper-kit) with epistack holding only its schema?

## TF-4. The permission table

**What it is (generation).** Per paper, one row per function and one column per actor class; each cell is `allow`, `allow-with-reason` or `deny`.

```
permissions:
  actors        [author, collaborator, model]   (classes; individual ids live in the log)
  cells         {function: {actor: allow | allow-with-reason | deny}}
  journal       path to the signed change journal; every change is itself a function the table governs
```

Functions are the command set's names: `paper.init`, `paper.check`, `kernel.add`, `kernel.remove`, `kernel.swap`, `kernel.pin`, `pack.make`, `pack.use`, `pack.pin`, `claim.select`, `claim.order`, `claim.role`, `section.add`, `section.move`, `link.add`, `link.remove`, `link.confirm`, `link.audit`, `flag.list`, `flag.clear`, `view.set`, `lens.set`, `prose.write`, `prose.classify`, `compile`, `disclose`, `permissions.set`.

**Rulings it carries.** A paper starts with an empty table and no default preset; the person makes and saves presets, or imports one from a venue's or organization's rules [ruling: operator, 2026-12-11]. Every function, prose included, can be allowed or barred per actor, and a human alone must be able to do everything [ruling: operator, 2026-12-11].

**Q4-1, ruled 2026-12-12.** What an empty cell means. Two readings meet both rulings: (a) an empty cell is `deny` for collaborator and model, and `allow` for the author, so a human alone can do everything and agents do nothing until a cell opens; (b) every empty cell is `deny`, the author included, except `permissions.set` for the author. Recommendation: (a), because (b) makes a fresh paper unusable until the author fills a row per function, which is a preset in disguise. Ruled (a) [ruling: operator, 2026-12-12], on the Trellising side; Knowledge-Game `trellising/lib/permissions.mjs` follows it.

## TF-5. The link ledger

**What it is (generation).** Append-only, one JSON object per line, `links.ndjson` in the paper's repository.

```
{ "at": ISO time, "actor": {"class": "author|collaborator|model", "id": string},
  "op": "add|confirm|remove|move",
  "span": {"file": path, "occurrence": n-th token of this claim in the file, "paragraph": n,
           "hash": sha256 of the paragraph's prose (scaffold tokens stripped) at this moment},
  "claim": {"ref": "race:QN6", "identity": claim identity, "version": sha256 of statement plus standing at the pin},
  "table": sha256 of the permission table in force }
```

A link is the n-th token of its claim in one section file; `move` renumbers it when a token is inserted or removed ahead of it. Knowledge-Game branch `claude/trellising-cli` builds this shape. A link is stale when the paragraph's current hash differs from `span.hash` (passage edited), or the claim's version at the current pin differs from `claim.version` (claim changed upstream). Because claim identity is kind plus statement and a restatement joins identities (read, `kernel/schema/canonical.mjs` and the restatement link kind), the ledger keys on the kernel's local id and follows restatement closure, so an upstream rewording keeps its links and raises a flag. Propagation follows link kinds: `supports` is the only kind in the grade fold and `depends-on` feeds the currency check (read, `kernel/schema/records.mjs` header and LINK_KINDS); the rest log and do not flag.

**Operator question Q5-1.** Is the paragraph the right unit for the span hash? Trellising stage 2 measures it (it stops if clearing flags costs more than about a minute per writing hour).

## TF-6. Two gaps

1. **No record type for paper-level objects (read).** `kernel/schema/records.mjs` at `b3742e8` exports claim, link, checking, closing, contradiction, withdrawn, supersession and finding records; none holds order, a pack, a permission table or a ledger. TF-1 closes the first; TF-3 to TF-5 could stay paper-repository formats with schemas published here, which keeps the kernel unchanged (recommendation, rightness).
2. **Peer merge is specified, not built (read, [3.9]).** Under federation two members never merge, so the pack works today. It matters only when a paper wants a same-hash claim native from both members at once; until merge is drawn, such a claim stays native to one member and the other cites it across the crossing.

## What the Trellising build does meanwhile

Knowledge-Game drafts `paper.yaml` against these shapes on its own branch, with a JSON-emitting CLI (`paper init`, `kernel add`, `pack make`) gated by the permission table. It vendors nothing new until this intake rules; where epistack later changes a shape, the paper schema follows in its own commit.
