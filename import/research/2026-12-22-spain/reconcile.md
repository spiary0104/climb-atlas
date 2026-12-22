# Regional research: Spain: coverage gap (2026-12-22-spain)

Scope: ES (whole country)
Index: 3644 gyms, sha256 70d04dc6ff0f… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-22-argentina, 2026-12-22-austria, 2026-12-22-belgium, 2026-12-22-bulgaria, 2026-12-22-chile, 2026-12-22-colombia, 2026-12-22-czechia, 2026-12-22-denmark, 2026-12-22-estonia, 2026-12-22-finland, 2026-12-22-hungary, 2026-12-22-iceland, 2026-12-22-latvia, 2026-12-22-mexico, 2026-12-22-new-zealand, 2026-12-22-norway, 2026-12-22-philippines, 2026-12-22-poland, 2026-12-22-romania, 2026-12-22-south-africa, 2026-12-22-sweden, 2026-12-22-taiwan, 2026-12-22-vietnam | other sections compared: 2026-10-05-spain-asturias, 2026-10-05-spain-owner-checks, 2026-10-06-spain-cities, 2026-10-06-spain-holds
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
7 candidate(s): ready 3 | review 1 | blocked 3 | already in Bouldeer 0 | invalid 0

## Needs review (accept needs a reason and reviewed_against covering every listed id) (1)
- es-la-gatera "La Gatera Rocódromo" [g-17c43c4f73]
  - single-source: all evidence comes from one source

## Blocked: cannot be accepted (3)
- es-balaitus "Rocódromo Balaitus": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- es-la-ola "La Ola Centro de Escalada": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- es-moma "MoMa Climbing": coarse-coordinates (coordinates only locate the area, not the gym) -> suggested: defer

## Ready (no flags; still needs an explicit accept) (3)
- es-climbing-world "Climbing World Gran Canaria" [g-c4c57356a1]
- es-es-cau "Rocòdrom Es Cau" [g-fa1b865145]
- es-hang-on "Hang On Lanzarote" [g-195a145b4e]

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-22-spain`.
Nothing here touches production.
