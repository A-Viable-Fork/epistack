---
Type: record
Purpose: "Drafts, for the operator to carry, the kit vendor record P-02 keeps for EpiStack after the re-vendor to 0.13.0."
Depends on: []
Depended on by: []
---

# To P-02: the consumer record for EpiStack, kit 0.13.0

A draft, sent nowhere. P-02 is the kit's repository, named by its identifier under the docket's Q1 ruling; the operator holds the map.

EpiStack re-vendored the kit from 0.7.2 to 0.13.0 on 2026-12-12 under the operator's ruling on Q9 (docket item IN-004). The vendor tool was run with its record written outside both trees, so P-02's `consumers/epistack.json` still names 0.7.2. Its replacement, as the tool wrote it, is:

```json
{
  "repository": "epistack",
  "version": "0.13.0",
  "commit_hash": "f856fcc4b07789d1af01041cc0a598ee7f93584f",
  "vendored": "2026-12-12",
  "into_branch": "claude/cool-ptolemy-y3ryt0",
  "into_commit": "a2100da"
}
```

`into_commit` is EpiStack's commit at the moment of vendoring, as the tool defines it; the vendor commit is its child on the same branch. If the branch is merged with a squash, the operator may prefer to record the merge commit on `main` instead.

Settings EpiStack chose, for the catalogue: `imports` and `pins` stay off; `check-map` stays whole until a second pass shows `imports` agrees with it on this tree; `instructions-budget` runs at its default and passes.
