# Regional research: Ireland: coverage check (2026-12-22-ireland)

Scope: IE (whole country)
Index: 3644 gyms, sha256 70d04dc6ff0f… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-22-argentina, 2026-12-22-bulgaria, 2026-12-22-chile, 2026-12-22-colombia, 2026-12-22-denmark, 2026-12-22-estonia, 2026-12-22-finland, 2026-12-22-hungary, 2026-12-22-mexico, 2026-12-22-norway, 2026-12-22-philippines, 2026-12-22-romania, 2026-12-22-south-africa, 2026-12-22-taiwan | other sections compared: none
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
3 candidate(s): ready 0 | review 0 | blocked 3 | already in Bouldeer 0 | invalid 0

## Blocked: cannot be accepted (3)
- ie-galway-coop "Galway Climbing Co-Op": not-public (members-only venue: not open to the general public, never listed) -> suggested: defer
- ie-mardyke "Mardyke Arena Climbing Wall": bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- ie-the-wall "The Wall Climbing Gym": closed (status_claim is closed); insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: reject closed

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-22-ireland`.
Nothing here touches production.
