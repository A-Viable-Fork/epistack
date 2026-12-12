---
Type: record
Purpose: "States where notes from other repositories and sessions land in EpiStack, that each is a proposal, and how each is answered."
Depends on: []
Depended on by: []
---

# Inbound notes

A note another repository or session sends toward EpiStack lands here, dated in its name (`YYYY-MM-DD-topic.md`), as the shared conventions say. A note is a proposal and a research report inside one is a lead: nothing lands on either until it is verified against its source.

Each item a note carries is answered in one of four ways, and the answer names the commit and the status ledger line it moved:

- **folded in**: built as proposed;
- **folded in modified**: built, with the change and its reason;
- **deferred**: a ledger line, or a sorry-ledger entry, records it with what would bring it back;
- **declined**: an exclusion reservoir row records it with its reason and its reactivation condition.

Items are aggregated into a dated docket in `docs/`, the first of them `docs/inbound-docket-2026-12-12.md`, before they are ruled. The operator rules; a session proposes, records and recommends, and never closes a rightness item.

A source in a private repository is named in this public repository only by an opaque identifier and the hash of the line it rests on; the map from identifiers to sources is held by the operator outside the tree `[ruling: operator, 2026-12-12, Q1]`.

`outbound-drafts/` holds replies drafted here for the operator to carry to another repository's `docs/inbound/`. A draft is text: nothing in it is sent from this repository.
