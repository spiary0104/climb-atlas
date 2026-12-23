# Regional research: Italy: map sweep (2026-12-23-italy)

Scope: IT (whole country)
Index: 3840 gyms, sha256 9e9defd0484f… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-23-austria, 2026-12-23-belgium, 2026-12-23-canada, 2026-12-23-czechia, 2026-12-23-france, 2026-12-23-germany, 2026-12-23-netherlands, 2026-12-23-poland, 2026-12-23-romania, 2026-12-23-switzerland, 2026-12-23-united-states | other sections compared: 2026-10-05-italy-city-gaps, 2026-10-05-italy-owner-checks, 2026-10-06-italy-holds-napoli, 2026-10-13-italy-cities
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
14 candidate(s): ready 7 | review 3 | blocked 4 | already in Bouldeer 0 | invalid 0

## Needs review (accept needs a reason and reviewed_against covering every listed id) (3)
- it-blockbusters "BlockBusters" [g-c75770acd5] reviewed_against must include: 2026-10-13-italy-cities#ic-033
  - other-section: 2026-10-13-italy-cities#ic-033 "BlockBusters Mondovì": name-match renamed-or-related-name-nearby ("BlockBusters" / "BlockBusters Mondovì", 0 m)
- it-kletterhalle-kubus-schluderns "Kletterhalle Kubus Schluderns" [g-dd727e9cda]
  - limited-access: club wall: check it is open to the public
- it-vertigo-climbing-village "Vertigo Climbing Village" [g-62225a775a] reviewed_against must include: 2026-10-13-italy-cities#ic-034
  - other-section: 2026-10-13-italy-cities#ic-034 "Vertigo Climbing Village": name-match same-name ("Vertigo Climbing Village" / "Vertigo Climbing Village", 0 m)

## Blocked: cannot be accepted (4)
- it-ikigai-climbing "Ikigai Climbing": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- it-inout-climbing-le-vele "InOut Climbing Le Vele": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- it-palestra-di-roccia-sanbapolis "Palestra di roccia Sanbàpolis": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- it-vertical-climbing-center "Vertical Climbing Center": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer

## Ready (no flags; still needs an explicit accept) (7)
- it-arco-climbing "Arco Climbing" [g-bf51295f08]
- it-arterisko-climbing-factory "Arterisko Climbing Factory" [g-352041f95f]
- it-blockhaus-climbing "Blockhaus Climbing" [g-28cff97aa8]
- it-palaenrosadira "PalaEnrosadira" [g-17b68fd040]
- it-palestra-di-arrampicata-cai-san-vito-al-taglia "Palestra di arrampicata CAI San Vito al Tagliamento" [g-224ad5d5a7]
- it-tacche-svasi "Tacche & Svasi" [g-dda1daef71]
- it-urban-climb-savona "Urban Climb Savona" [g-4a282d6e45]

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-23-italy`.
Nothing here touches production.
