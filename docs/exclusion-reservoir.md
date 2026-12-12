---
Type: record
Purpose: "Records refuted and excluded claims with the reason each fell, so a killed claim meets its own obituary."
Depends on: [docs/design-axioms.md]
Depended on by: []
---

# Exclusion Reservoir

Patterns rejected, each with the condition that would reactivate it. A kill without its
reactivation condition is a kill you cannot revisit. Seeded from the exclusion reservoir in
`docs/design-axioms.md`; new exclusions are appended here as they are decided.

| pattern | excluded because | reactivate when |
|---|---|---|
| A framework with a dev-server-only mode | breaks standalone-open (T0-6) | the build still emits a single file that opens from `file://` |
| ~~Computed perturbation in v1~~ **DISCHARGED (Prompt 21)** | silent-error risk: a wrong propagation rule misleads silently (T1-3) | ~~authored consequences exist for every case AND a rule audit exists~~ both conditions met: the authored cascade is retained as the verification fixture and the rule audit exists (`build/check-perturb.mjs`) |
| Inheritance hierarchies for node kinds | rigidity; fights T1-4 | never; use a kind tag with composed behavior |
| A global mutable store for graph or UI state | hidden state (T0-3) | never |
| Bundling that minifies or obfuscates the submission source | the source is the forkable artifact and a judge may read it | never for the submission build; a separate minified build is fine if the readable one stays the deliverable |
| Re-deriving a primitive in the engine to avoid a citation | breaks the decomposition floor (T1-2) | never |
| A holder's declared grade below its earned grade capping what it transmits, across a crossing or along a support (IN-032) [ruling: operator, 2026-12-12, Q10] | transmitting what recomputation confirms advertises nothing, so the contamination rule has nothing to forbid; the transfer and the in-store fold already agree on this | a case where a holder's modesty carries information recomputation cannot reach (a reason held outside the graph); until then modesty is shown beside the grade as a reading |

The "Computed perturbation in v1" row is **discharged** (Prompt 21). Both reactivation conditions are
now met. The rule audit exists and is asserted mechanically in `build/check-perturb.mjs`: the
propagation runs along support edges only (inputs, children, produced_by, outputs, tests, the same
inference edges the earned-grade fold reads), and a node collapses only when the flip reaches it
through those edges, so no collapse is asserted that does not follow from a lost support. The authored
consequence cascade the assumptions carry is retained as the verification fixture the computed rule
must reproduce; on every perturbable assumption in the corpus (the LHC danger flip) the computed
cascade reproduces the authored one exactly, states, trail topology, and consequence prose. The
silent-error risk the hold guarded against is answered not by trusting the rule but by pinning it to
the authored ground truth: a mismatch stops and reports, so a wrong rule cannot mislead silently.
`kernel/motions/perturb.js` now COMPUTES the cascade from the support graph (the same
removal-and-recompute the robustness analysis runs for the worst single removal, aimed at a chosen
flip); the overlay stays non-destructive.

## Appended during setup

| pattern | excluded because | reactivate when |
|---|---|---|
| Fixing the `TRACK_LABELS` bug during the Phase 2 migration | the migration is behavior-preserving; a fix is a behavior change and would hide what the original did (see sorry-ledger G-A) | the schema-migration phase, as a deliberate, separately-reviewed change |
| ~~Authoring LHC Branches 1 and 3 from the cascade sketch~~ **DISCHARGED (Prompt 28)** | the task floor was Branch 2 only; the others were stubbed so their absence was honest, not invented (the `lhc.branch1#sorry` and `lhc.branch3#sorry` markers are now retired and exist nowhere in the corpus) | ~~the branches authored to the floor with cited primitive leaves, Branch 3 after its accretion regime is verified against the source~~ condition met (see the note below) |

The "Authoring LHC Branches 1 and 3 from the cascade sketch" row is **discharged** (Prompt 28). The
reactivation condition is met, verified against the case rather than asserted. Branch 1 is authored to
the floor: `lhc.N1.1` (Mandelstam center-of-mass energy) closes on `prim.mandelstam-s`, `lhc.N1.2`
(collision count above threshold) on `prim.cosmic-ray-flux` and `prim.interaction-rate` plus the dense
bodies' radius and age measurements, and `lhc.N1.3` (cross-section cancellation) on
`prim.production-rate`. Branch 3 is authored to the floor from Giddings-Mangano (arXiv:0806.3381), not
reconstructed from a generic Bondi form: `lhc.N3.1` is the regime-dependent accretion rate over its
five G-M primitive leaves (`prim.gm-master-rate`, `prim.gm-em-capture`, `prim.gm-crossover-mass`,
`prim.gm-bondi-ddim`, `prim.gm-geometric-rate`) with the dense bodies' densities and radii, and
`lhc.N3.2` integrates it to the destroy-time exclusion over `prim.gm-destroy-integral`,
`prim.gm-wd-destroytime`, `prim.gm-ns-destroytime`, and `prim.gm-exclusion`. No branch-1 or branch-3
node carries a live `sorry` or `TODO_verify` marker, the two named references exist nowhere in the
corpus, and the sorry-ledger's machine-checked table is empty (`build/check-gaps.mjs` reproduces it and
finds no live marker). It was a real hold on a real stub, discharged because the stub is now
floor-authored, not deleted.
