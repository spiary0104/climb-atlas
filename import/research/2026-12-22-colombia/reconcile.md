# Regional research: Colombia: coverage gap (2026-12-22-colombia)

Scope: CO (whole country)
Index: 3644 gyms, sha256 70d04dc6ff0f… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-22-argentina, 2026-12-22-chile, 2026-12-22-denmark, 2026-12-22-finland, 2026-12-22-hungary, 2026-12-22-mexico, 2026-12-22-norway, 2026-12-22-philippines, 2026-12-22-taiwan | other sections compared: none
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
8 candidate(s): ready 1 | review 4 | blocked 3 | already in Bouldeer 0 | invalid 0

## Needs review (accept needs a reason and reviewed_against covering every listed id) (4)
- co-beta-19 "Betaclimb 19" [g-e2df02c264] reviewed_against must include: co-beta-72
  - same-website: candidate co-beta-72 has the same website
  - single-source: all evidence comes from one source
- co-beta-72 "Betaclimb 72" [g-0b1d6e0c90] reviewed_against must include: co-beta-19
  - same-website: candidate co-beta-19 has the same website
  - single-source: all evidence comes from one source
- co-desnivel "Desnivel Centro de Entrenamiento" [g-7783e6222f]
  - weak-coordinates: coordinates are street-level, not the building
- co-trepa "Trepa - La Casa de la Escalada" [g-7ecd5e41de]
  - single-source: all evidence comes from one source

## Blocked: cannot be accepted (3)
- co-cueva-lola "La Cueva de Lola": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)); coarse-coordinates (coordinates only locate the area, not the gym) -> suggested: defer
- co-el-muro "El Muro Escalada Deportiva": bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- co-weya "Weya Escuela y Centro de Escalada": bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer

## Ready (no flags; still needs an explicit accept) (1)
- co-altitud "Altitud Escuela de Escalada" [g-9e94896eb5]

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-22-colombia`.
Nothing here touches production.
