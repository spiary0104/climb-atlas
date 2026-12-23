# Regional research: United Kingdom: map sweep (2026-12-23-united-kingdom)

Scope: GB (whole country)
Index: 3840 gyms, sha256 9e9defd0484f… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-23-austria, 2026-12-23-canada, 2026-12-23-czechia, 2026-12-23-france, 2026-12-23-germany, 2026-12-23-italy, 2026-12-23-poland, 2026-12-23-spain, 2026-12-23-switzerland, 2026-12-23-united-states | other sections compared: 2026-10-05-uk-holds-gaps, 2026-10-05-uk-owner-checks, 2026-10-05-uk-single-gym-towns, 2026-10-06-london, 2026-10-13-uk-cities, 2026-12-22-united-kingdom
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
8 candidate(s): ready 4 | review 3 | blocked 1 | already in Bouldeer 0 | invalid 0

## Needs review (accept needs a reason and reviewed_against covering every listed id) (3)
- gb-last-sun-dance "Last Sun Dance" [g-06a93f3fac] reviewed_against must include: 2026-10-13-uk-cities#last-sun-dance-leeds
  - other-section: 2026-10-13-uk-cities#last-sun-dance-leeds "Last Sun Dance": name-match same-name ("Last Sun Dance" / "Last Sun Dance", 0 m)
- gb-rgu-sport-climbing-wall "RGU SPORT Climbing Wall" [g-496f0504a5]
  - limited-access: university wall: check it is open to the public
- gb-the-barn-climbing-wall "The Barn Climbing Wall" [g-3e3d1cbdd0] reviewed_against must include: 2026-10-13-uk-cities#barn-climbing-wall-tavistock
  - other-section: 2026-10-13-uk-cities#barn-climbing-wall-tavistock "The Barn Climbing Wall": name-match same-name ("The Barn Climbing Wall" / "The Barn Climbing Wall", 0 m)

## Blocked: cannot be accepted (1)
- gb-hang-on "Hang On": closed (status_claim is closed); insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: reject closed

## Ready (no flags; still needs an explicit accept) (4)
- gb-blackpool-sports-centre-climbing-wall "Blackpool Sports Centre Climbing Wall" [g-fe65f4a4c0]
- gb-gantry-climbing "Gantry Climbing" [g-765e136ae3]
- gb-llangorse-multi-activity-centre "Llangorse Multi Activity Centre" [g-79f8e23c0e]
- gb-the-lock-climbing-wall "The Lock Climbing Wall" [g-86d24b05c6]

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-23-united-kingdom`.
Nothing here touches production.
