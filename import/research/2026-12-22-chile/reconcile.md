# Regional research: Chile: coverage gap (2026-12-22-chile)

Scope: CL (whole country)
Index: 3644 gyms, sha256 70d04dc6ff0f… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-22-argentina, 2026-12-22-colombia, 2026-12-22-denmark, 2026-12-22-finland, 2026-12-22-hungary, 2026-12-22-mexico, 2026-12-22-norway, 2026-12-22-philippines, 2026-12-22-taiwan | other sections compared: none
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
7 candidate(s): ready 4 | review 1 | blocked 2 | already in Bouldeer 0 | invalid 0

## Needs review (accept needs a reason and reviewed_against covering every listed id) (1)
- cl-treparoca "TrepaRoca" [g-39b6c13b9f]
  - weak-coordinates: coordinates are street-level, not the building

## Blocked: cannot be accepted (2)
- cl-bio-boulder "Bio-Boulder": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- cl-ironwall "Ironwall Climbing Gym": bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer

## Ready (no flags; still needs an explicit accept) (4)
- cl-alma-boulder "Alma Boulder" [g-15f1f314fa]
- cl-boulder-factory "Boulder Factory" [g-4324c3ed1f]
- cl-boulder-plan "Boulder Plan" [g-c986316826]
- cl-climbhouse "Climbhouse" [g-07139a1c6e]

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-22-chile`.
Nothing here touches production.
