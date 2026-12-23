# Regional research: Italy: map sweep (2026-12-23-italy)

Scope: IT (whole country)
Index: 3840 gyms, sha256 9e9defd0484f… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-23-austria | other sections compared: 2026-10-05-italy-city-gaps, 2026-10-05-italy-owner-checks, 2026-10-06-italy-holds-napoli, 2026-10-13-italy-cities
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
9 candidate(s): ready 5 | review 2 | blocked 2 | already in Bouldeer 0 | invalid 0

## Needs review (accept needs a reason and reviewed_against covering every listed id) (2)
- it-kletterhalle-kubus-schluderns "Kletterhalle Kubus Schluderns" [g-dd727e9cda]
  - limited-access: club wall: check it is open to the public
- it-vertigo-climbing-village "Vertigo Climbing Village" [g-62225a775a] reviewed_against must include: 2026-10-13-italy-cities#ic-034
  - other-section: 2026-10-13-italy-cities#ic-034 "Vertigo Climbing Village": name-match same-name ("Vertigo Climbing Village" / "Vertigo Climbing Village", 0 m)

## Blocked: cannot be accepted (2)
- it-ikigai-climbing "Ikigai Climbing": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- it-palestra-di-roccia-sanbapolis "Palestra di roccia Sanbàpolis": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer

## Ready (no flags; still needs an explicit accept) (5)
- it-arco-climbing "Arco Climbing" [g-bf51295f08]
- it-arterisko-climbing-factory "Arterisko Climbing Factory" [g-352041f95f]
- it-blockhaus-climbing "Blockhaus Climbing" [g-28cff97aa8]
- it-palaenrosadira "PalaEnrosadira" [g-17b68fd040]
- it-tacche-svasi "Tacche & Svasi" [g-dda1daef71]

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-23-italy`.
Nothing here touches production.
