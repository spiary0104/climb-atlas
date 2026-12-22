# Regional research: Romania: coverage gap (2026-12-22-romania)

Scope: RO (whole country)
Index: 3644 gyms, sha256 70d04dc6ff0f… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-22-argentina, 2026-12-22-bulgaria, 2026-12-22-chile, 2026-12-22-colombia, 2026-12-22-denmark, 2026-12-22-estonia, 2026-12-22-finland, 2026-12-22-hungary, 2026-12-22-mexico, 2026-12-22-norway, 2026-12-22-philippines, 2026-12-22-taiwan | other sections compared: none
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
6 candidate(s): ready 0 | review 4 | blocked 1 | already in Bouldeer 1 | invalid 0

## Already in Bouldeer (suggested: same-as; never inserted) (1)
- ro-hangout "HangOut Climbing Gym" -> seed-1471 "HangOut Climbing Gym" (same-name, 197 m) | also: bouldering-unknown

## Needs review (accept needs a reason and reviewed_against covering every listed id) (4)
- ro-blokx-baneasa "Blokx Băneasa" [g-299aa2d60e] reviewed_against must include: seed-1461
  - related-name-nearby: seed-1461 "BLOKX Climbing Gym": related names "Blokx Băneasa" / "BLOKX Climbing Gym" 2402 m apart
- ro-climb-again-arad "Climb Again Arad" [g-153a8b5dcd]
  - single-source: all evidence comes from one source
- ro-climb-again-iasi "Climb Again Iași - Chișinăului" [g-4674316e82]
  - single-source: all evidence comes from one source
- ro-one-move-nord "One Move Nord" [g-e1108aefd8] reviewed_against must include: seed-1472
  - related-name-nearby: seed-1472 "One Move climbing Gym": related names "One Move Nord" / "One Move climbing Gym" 5412 m apart
  - single-source: all evidence comes from one source

## Blocked: cannot be accepted (1)
- ro-arka "Arka Park Indoor Climbing": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-22-romania`.
Nothing here touches production.
