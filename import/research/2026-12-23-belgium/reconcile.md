# Regional research: Belgium: map sweep (2026-12-23-belgium)

Scope: BE (whole country)
Index: 3840 gyms, sha256 9e9defd0484f… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-23-austria, 2026-12-23-canada, 2026-12-23-czechia, 2026-12-23-france, 2026-12-23-germany, 2026-12-23-italy, 2026-12-23-netherlands, 2026-12-23-poland, 2026-12-23-spain, 2026-12-23-switzerland, 2026-12-23-united-kingdom, 2026-12-23-united-states | other sections compared: 2026-10-06-belgium, 2026-12-22-belgium
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
11 candidate(s): ready 8 | review 2 | blocked 1 | already in Bouldeer 0 | invalid 0

## Needs review (accept needs a reason and reviewed_against covering every listed id) (2)
- be-entre-ciel-et-terre "Entre Ciel et Terre" [g-8d4bd3e33a]
  - limited-access: club wall: check it is open to the public
- be-klimax-puurs "Klimax Puurs" [g-3b9d951057] reviewed_against must include: 2026-10-06-belgium#be-014
  - limited-access: club wall: check it is open to the public
  - other-section: 2026-10-06-belgium#be-014 "Klimax (BVKB)": name-match renamed-or-related-name-nearby ("Klimax Puurs" / "Klimax (BVKB)", 16 m)

## Blocked: cannot be accepted (1)
- be-de-dam "De Dam": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer

## Ready (no flags; still needs an explicit accept) (8)
- be-boulder-gare-maritime "Boulder Gare Maritime" [g-53c09040b9]
- be-boulderzaal-topo "Boulderzaal Topo" [g-cddf62cbd9]
- be-klimkaffee-oudenburg "KlimKaffee Oudenburg" [g-202cd3aac5]
- be-klimzaal-arsenaal "Klimzaal Arsenaal" [g-81f594e10b]
- be-maniak-braine "Maniak Braine" [g-6a42076044]
- be-onyx-boulder "Onyx Boulder" [g-b009f5b591]
- be-spring-duffel "Spring Duffel" [g-dc4b7c6379]
- be-transfo-climbing "Transfo Climbing" [g-a9fcf2a4b2]

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-23-belgium`.
Nothing here touches production.
