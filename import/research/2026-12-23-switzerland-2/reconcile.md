# Regional research: Switzerland: map sweep, second round (2026-12-23-switzerland-2)

Scope: CH (whole country)
Index: 4004 gyms, sha256 2c84a0728244… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-23-austria-2, 2026-12-23-canada-2, 2026-12-23-czechia-2, 2026-12-23-finland-2, 2026-12-23-france-2, 2026-12-23-germany-2, 2026-12-23-india-2, 2026-12-23-italy-2, 2026-12-23-japan-2, 2026-12-23-norway-2, 2026-12-23-united-kingdom-2, 2026-12-23-united-states-2 | other sections compared: 2026-10-01-switzerland, 2026-12-23-switzerland
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
5 candidate(s): ready 4 | review 1 | blocked 0 | already in Bouldeer 0 | invalid 0

## Needs review (accept needs a reason and reviewed_against covering every listed id) (1)
- ch-mito-bouldering-zurich "Mitō Bouldering Zürich" [g-f945e55c39] reviewed_against must include: 2026-10-01-switzerland#ch-003, 2026-12-23-switzerland#ch-mito-bouldering
  - other-section: 2026-10-01-switzerland#ch-003 "Mitō Bouldering Zürich": name-match same-name ("Mitō Bouldering Zürich" / "Mitō Bouldering Zürich", 0 m)
  - other-section: 2026-12-23-switzerland#ch-mito-bouldering "Mito Bouldering": name-match same-address-related-name ("Mitō Bouldering Zürich" / "Mito Bouldering", 0 m)
  - single-source: all evidence comes from one source

## Ready (no flags; still needs an explicit accept) (4)
- ch-arena-adelboden "Arena Adelboden" [g-97bf5ad62d]
- ch-centro-poli "Centro POLI" [g-240ba18768]
- ch-evolution-center "Evolution Center" [g-045d430a73]
- ch-serlas-parc "Serlas Parc" [g-c8ebabe461]

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-23-switzerland-2`.
Nothing here touches production.
