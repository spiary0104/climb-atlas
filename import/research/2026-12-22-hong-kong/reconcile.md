# Regional research: Hong Kong: coverage gap (2026-12-22-hong-kong)

Scope: HK (whole country)
Index: 3644 gyms, sha256 70d04dc6ff0f… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-22-argentina, 2026-12-22-austria, 2026-12-22-belgium, 2026-12-22-bulgaria, 2026-12-22-canada, 2026-12-22-chile, 2026-12-22-colombia, 2026-12-22-czechia, 2026-12-22-denmark, 2026-12-22-estonia, 2026-12-22-finland, 2026-12-22-germany, 2026-12-22-hungary, 2026-12-22-iceland, 2026-12-22-japan, 2026-12-22-latvia, 2026-12-22-malaysia, 2026-12-22-mexico, 2026-12-22-netherlands, 2026-12-22-new-zealand, 2026-12-22-norway, 2026-12-22-philippines, 2026-12-22-poland, 2026-12-22-romania, 2026-12-22-south-africa, 2026-12-22-spain, 2026-12-22-sweden, 2026-12-22-taiwan, 2026-12-22-united-kingdom, 2026-12-22-vietnam | other sections compared: none
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
2 candidate(s): ready 0 | review 1 | blocked 1 | already in Bouldeer 0 | invalid 0

## Needs review (accept needs a reason and reviewed_against covering every listed id) (1)
- hk-vita-beta-quarry-bay "Vita Beta Climbing Gym (Quarry Bay)" [g-ba1c168be2] reviewed_against must include: seed-1833, seed-1849
  - importer-probable-duplicate: seed-1833 co-located 1 m; seed-1849 same-name-but-pin-differs 13683 m
  - name-match: seed-1833 "Proxy Climbing": co-located ("Vita Beta Climbing Gym (Quarry Bay)" / "Proxy Climbing", 1 m)
  - name-match: seed-1849 "Vita Beta Climbing Gym (Tsuen Wan)": same-name-but-pin-differs ("Vita Beta Climbing Gym (Quarry Bay)" / "Vita Beta Climbing Gym (Tsuen Wan)", 13683 m)

## Blocked: cannot be accepted (1)
- hk-just-climb-sai-sha "JUST CLIMB Sai Sha": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-22-hong-kong`.
Nothing here touches production.
