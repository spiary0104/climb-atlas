# Regional research: Vietnam: coverage gap (2026-12-22-vietnam)

Scope: VN (whole country)
Index: 3644 gyms, sha256 70d04dc6ff0f… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-22-argentina, 2026-12-22-bulgaria, 2026-12-22-chile, 2026-12-22-colombia, 2026-12-22-denmark, 2026-12-22-estonia, 2026-12-22-finland, 2026-12-22-hungary, 2026-12-22-mexico, 2026-12-22-norway, 2026-12-22-philippines, 2026-12-22-romania, 2026-12-22-south-africa, 2026-12-22-taiwan | other sections compared: none
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
6 candidate(s): ready 2 | review 3 | blocked 1 | already in Bouldeer 0 | invalid 0

## Needs review (accept needs a reason and reviewed_against covering every listed id) (3)
- vn-boulder-box "Boulder Box Saigon" [g-e7dbaa75bb]
  - single-source: all evidence comes from one source
- vn-sclimb-da-nang "SCLIMB - Đà Nẵng" [g-b79ed2eacd] reviewed_against must include: vn-sclimb-song-hanh
  - same-website: candidate vn-sclimb-song-hanh has the same website
- vn-sclimb-song-hanh "SCLIMB - Song Hành" [g-9c15999e32] reviewed_against must include: vn-sclimb-da-nang
  - same-website: candidate vn-sclimb-da-nang has the same website
  - weak-coordinates: coordinates are street-level, not the building

## Blocked: cannot be accepted (1)
- vn-vertical-district "Vertical District": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer

## Ready (no flags; still needs an explicit accept) (2)
- vn-danang-climbing-gym "Danang Climbing Gym" [g-8472fc49eb]
- vn-skywalk "Skywalk Climbing" [g-0a08316a9f]

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-22-vietnam`.
Nothing here touches production.
