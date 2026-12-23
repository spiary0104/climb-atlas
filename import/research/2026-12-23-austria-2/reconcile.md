# Regional research: Austria: map sweep, second round (2026-12-23-austria-2)

Scope: AT (whole country)
Index: 4004 gyms, sha256 2c84a0728244… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-23-canada-2, 2026-12-23-czechia-2, 2026-12-23-finland-2, 2026-12-23-france-2, 2026-12-23-germany-2, 2026-12-23-india-2, 2026-12-23-italy-2, 2026-12-23-japan-2, 2026-12-23-norway-2, 2026-12-23-switzerland-2, 2026-12-23-united-kingdom-2, 2026-12-23-united-states-2 | other sections compared: 2026-10-06-austria, 2026-12-22-austria, 2026-12-23-austria
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
3 candidate(s): ready 1 | review 2 | blocked 0 | already in Bouldeer 0 | invalid 0

## Needs review (accept needs a reason and reviewed_against covering every listed id) (2)
- at-edelweiss-floridsdorf "Edelweiss Floridsdorf" [g-b811302b5a] reviewed_against must include: 2026-10-06-austria#at-edelweiss-floridsdorf
  - other-section: 2026-10-06-austria#at-edelweiss-floridsdorf "Edelweiss Floridsdorf": name-match same-name ("Edelweiss Floridsdorf" / "Edelweiss Floridsdorf", 202 m)
  - single-source: all evidence comes from one source
- at-sportunion-kletterhalle-graz "Sportunion Kletterhalle Graz" [g-34d719f8a2] reviewed_against must include: seed-1285
  - related-name-nearby: seed-1285 "Kletterhalle Graz": related names "Sportunion Kletterhalle Graz" / "Kletterhalle Graz" 2895 m apart

## Ready (no flags; still needs an explicit accept) (1)
- at-sport-fun-halle-leopoldstadt "Sport-&-Fun-Halle Leopoldstadt" [g-33b68ef4dc]

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-23-austria-2`.
Nothing here touches production.
