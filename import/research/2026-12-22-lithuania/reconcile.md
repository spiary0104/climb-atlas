# Regional research: Lithuania: coverage check (2026-12-22-lithuania)

Scope: LT (whole country)
Index: 3644 gyms, sha256 70d04dc6ff0f… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-22-argentina, 2026-12-22-bulgaria, 2026-12-22-chile, 2026-12-22-colombia, 2026-12-22-denmark, 2026-12-22-estonia, 2026-12-22-finland, 2026-12-22-hungary, 2026-12-22-latvia, 2026-12-22-mexico, 2026-12-22-norway, 2026-12-22-philippines, 2026-12-22-romania, 2026-12-22-south-africa, 2026-12-22-taiwan, 2026-12-22-vietnam | other sections compared: none
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
1 candidate(s): ready 0 | review 1 | blocked 0 | already in Bouldeer 0 | invalid 0

## Needs review (accept needs a reason and reviewed_against covering every listed id) (1)
- lt-bonobo "BONOBO Climbing" [g-a769dd79da] reviewed_against must include: seed-1664, seed-1665
  - importer-probable-duplicate: seed-1664 same-name-but-pin-differs 4331 m
  - name-match: seed-1664 "BONOBO Climbing": same-name-but-pin-differs ("BONOBO Climbing" / "BONOBO Climbing", 4331 m)
  - nearby-gym: seed-1665 "Montis Magia - LOFTAS": 135 m apart

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-22-lithuania`.
Nothing here touches production.
