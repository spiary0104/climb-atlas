# Regional research: Canada: coverage gap (2026-12-22-canada)

Scope: CA (whole country)
Index: 3644 gyms, sha256 70d04dc6ff0f… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-22-argentina, 2026-12-22-austria, 2026-12-22-belgium, 2026-12-22-bulgaria, 2026-12-22-chile, 2026-12-22-colombia, 2026-12-22-czechia, 2026-12-22-denmark, 2026-12-22-estonia, 2026-12-22-finland, 2026-12-22-hungary, 2026-12-22-iceland, 2026-12-22-latvia, 2026-12-22-malaysia, 2026-12-22-mexico, 2026-12-22-netherlands, 2026-12-22-new-zealand, 2026-12-22-norway, 2026-12-22-philippines, 2026-12-22-poland, 2026-12-22-romania, 2026-12-22-south-africa, 2026-12-22-spain, 2026-12-22-sweden, 2026-12-22-taiwan, 2026-12-22-vietnam | other sections compared: 2026-10-06-canada
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
7 candidate(s): ready 1 | review 3 | blocked 3 | already in Bouldeer 0 | invalid 0

## Needs review (accept needs a reason and reviewed_against covering every listed id) (3)
- ca-board-room "The Board Room by Climber's Rock" [g-ec0d6270b9] reviewed_against must include: 2026-10-06-canada#ca-climbers-rock-burlington, g-bb9468f2fc
  - importer-probable-duplicate: g-bb9468f2fc similar-name-nearby 145 m
  - name-match: g-bb9468f2fc "Climber's Rock": similar-name-nearby ("The Board Room by Climber's Rock" / "Climber's Rock", 145 m)
  - other-section: 2026-10-06-canada#ca-climbers-rock-burlington "Climber's Rock": name-match similar-name-nearby ("The Board Room by Climber's Rock" / "Climber's Rock", 145 m)
- ca-delire-levis "DÉLIRE Escalade Lévis" [g-b5c4460b8e] reviewed_against must include: 2026-10-06-canada#ca-delire-levis
  - other-section: 2026-10-06-canada#ca-delire-levis "DÉLIRE Escalade Lévis": name-match same-name ("DÉLIRE Escalade Lévis" / "DÉLIRE Escalade Lévis", 0 m)
- ca-peps "PEPS - Université Laval" [g-4b3332d8cb]
  - limited-access: university wall: check it is open to the public

## Blocked: cannot be accepted (3)
- ca-gecko "Gecko Bloc": coarse-coordinates (coordinates only locate the area, not the gym) -> suggested: defer
- ca-gravity "Gravity Climbing Gym - Hamilton": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- ca-ovolt "O-Volt Sherbrooke": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer

## Ready (no flags; still needs an explicit accept) (1)
- ca-coyote "Coyote Rock Gym" [g-3fa878c92a]

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-22-canada`.
Nothing here touches production.
