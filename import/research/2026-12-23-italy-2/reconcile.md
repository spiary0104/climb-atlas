# Regional research: Italy: map sweep, second round (2026-12-23-italy-2)

Scope: IT (whole country)
Index: 4004 gyms, sha256 2c84a0728244… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-23-austria-2, 2026-12-23-czechia-2, 2026-12-23-finland-2, 2026-12-23-france-2, 2026-12-23-germany-2, 2026-12-23-india-2, 2026-12-23-japan-2, 2026-12-23-norway-2, 2026-12-23-switzerland-2, 2026-12-23-united-kingdom-2, 2026-12-23-united-states-2 | other sections compared: 2026-10-05-italy-city-gaps, 2026-10-05-italy-owner-checks, 2026-10-06-italy-holds-napoli, 2026-10-13-italy-cities, 2026-12-23-italy
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
4 candidate(s): ready 2 | review 1 | blocked 1 | already in Bouldeer 0 | invalid 0

## Needs review (accept needs a reason and reviewed_against covering every listed id) (1)
- it-vertical-park "Vertical Park" [g-7a563ca7bf] reviewed_against must include: seed-1133, seed-1136
  - related-name-nearby: seed-1133 "ASD Rambla Vertical": related names "Vertical Park" / "ASD Rambla Vertical" 10281 m apart
  - related-name-nearby: seed-1136 "Movimento Verticale Roma": related names "Vertical Park" / "Movimento Verticale Roma" 9938 m apart

## Blocked: cannot be accepted (1)
- it-teste-di-pietra "Teste di Pietra": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer

## Ready (no flags; still needs an explicit accept) (2)
- it-ancona-rock-climb "Ancona Rock Climb" [g-3f3a7933e0]
- it-vertigini-climbing-aprilia "Vertigini Climbing Aprilia" [g-bdd4927606]

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-23-italy-2`.
Nothing here touches production.
