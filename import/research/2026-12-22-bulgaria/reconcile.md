# Regional research: Bulgaria: coverage gap (2026-12-22-bulgaria)

Scope: BG (whole country)
Index: 3644 gyms, sha256 70d04dc6ff0f… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-22-argentina, 2026-12-22-chile, 2026-12-22-colombia, 2026-12-22-denmark, 2026-12-22-finland, 2026-12-22-hungary, 2026-12-22-mexico, 2026-12-22-norway, 2026-12-22-philippines, 2026-12-22-taiwan | other sections compared: none
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
5 candidate(s): ready 2 | review 0 | blocked 3 | already in Bouldeer 0 | invalid 0

## Blocked: cannot be accepted (3)
- bg-athletic "Athletic Climbing Fit": bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- bg-europe-lyulin "Climbing Center Europe - Lyulin": bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- bg-stiska "Stiska li ti": bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer

## Ready (no flags; still needs an explicit accept) (2)
- bg-chudnite-skali "Chudnite Skali Climbing Hall" [g-b353d53ee6]
- bg-momentum-plovdiv "Momentum Climbing Plovdiv" [g-2eef5cae00]

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-22-bulgaria`.
Nothing here touches production.
