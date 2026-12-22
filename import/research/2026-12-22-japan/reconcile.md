# Regional research: Japan: coverage gap (2026-12-22-japan)

Scope: JP (whole country)
Index: 3644 gyms, sha256 70d04dc6ff0f… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-22-argentina, 2026-12-22-austria, 2026-12-22-belgium, 2026-12-22-bulgaria, 2026-12-22-canada, 2026-12-22-chile, 2026-12-22-colombia, 2026-12-22-czechia, 2026-12-22-denmark, 2026-12-22-estonia, 2026-12-22-finland, 2026-12-22-germany, 2026-12-22-hungary, 2026-12-22-iceland, 2026-12-22-latvia, 2026-12-22-malaysia, 2026-12-22-mexico, 2026-12-22-netherlands, 2026-12-22-new-zealand, 2026-12-22-norway, 2026-12-22-philippines, 2026-12-22-poland, 2026-12-22-romania, 2026-12-22-south-africa, 2026-12-22-spain, 2026-12-22-sweden, 2026-12-22-taiwan, 2026-12-22-united-kingdom, 2026-12-22-vietnam | other sections compared: 2026-10-06-jp-chubu, 2026-10-06-jp-kansai, 2026-10-06-jp-kanto, 2026-10-06-jp-kyushu-hokkaido, 2026-10-13-jp-remaining, 2026-11-06-jp-chubu-recheck, 2026-11-06-jp-kansai-recheck, 2026-11-06-jp-kanto-recheck, 2026-11-06-jp-kitakanto-recheck, 2026-11-06-jp-kyushu-recheck
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
3 candidate(s): ready 0 | review 1 | blocked 2 | already in Bouldeer 0 | invalid 0

## Needs review (accept needs a reason and reviewed_against covering every listed id) (1)
- jp-everfree "Everfree Climbing Gym" [g-6a994a5220] reviewed_against must include: g-90fa0f29e1
  - nearby-gym: g-90fa0f29e1 "Ever Free Climbing Gym": 96 m apart
  - single-source: all evidence comes from one source

## Blocked: cannot be accepted (2)
- jp-beta-odawara "BETA Climbing Gym - Odawara": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- jp-monolithe-sakado "Monolithe Bouldering Gym Sakado": status-not-open (status_claim is unknown); insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough) -> suggested: defer

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-22-japan`.
Nothing here touches production.
