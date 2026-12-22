# Regional research: Poland: coverage gap (2026-12-22-poland)

Scope: PL (whole country)
Index: 3644 gyms, sha256 70d04dc6ff0f… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-22-argentina, 2026-12-22-bulgaria, 2026-12-22-chile, 2026-12-22-colombia, 2026-12-22-denmark, 2026-12-22-estonia, 2026-12-22-finland, 2026-12-22-hungary, 2026-12-22-latvia, 2026-12-22-mexico, 2026-12-22-norway, 2026-12-22-philippines, 2026-12-22-romania, 2026-12-22-south-africa, 2026-12-22-taiwan, 2026-12-22-vietnam | other sections compared: 2026-10-06-poland
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
15 candidate(s): ready 10 | review 2 | blocked 3 | already in Bouldeer 0 | invalid 0

## Needs review (accept needs a reason and reviewed_against covering every listed id) (2)
- pl-elewator "Elewator" [g-a4e6c08609] reviewed_against must include: 2026-10-06-poland#pl-014
  - other-section: 2026-10-06-poland#pl-014 "Ściana Wspinaczkowa Elewator": name-match renamed-or-related-name-nearby ("Elewator" / "Ściana Wspinaczkowa Elewator", 0 m)
- pl-flow-robotnicza "Flow Climbing Space - Robotnicza" [g-927910b84d] reviewed_against must include: seed-1315
  - related-name-nearby: seed-1315 "Flow Climbing Space": related names "Flow Climbing Space - Robotnicza" / "Flow Climbing Space" 5172 m apart

## Blocked: cannot be accepted (3)
- pl-arete "Arête Bouldering": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- pl-kotlownia "Kotłownia": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- pl-mono "MONO": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer

## Ready (no flags; still needs an explicit accept) (10)
- pl-big-wall "Big Wall" [g-3c3e31119b]
- pl-bronx "Bronx" [g-426e1d5be0]
- pl-fabryka "Fabryka Wspinania" [g-81c89c676f]
- pl-flywall "FlyWall" [g-a2a820e7a9]
- pl-forteca-ludowa "Forteca - Ludowa" [g-91f393240f]
- pl-forteca-rydlowka "Forteca - Rydlówka" [g-3c117c99f2]
- pl-karma-grunwald "Karma Grunwald" [g-62f233ae2a]
- pl-peron-baltoro "Peron Baltoro" [g-39159a2cf9]
- pl-triblok "Triblok" [g-ea87cfbc19]
- pl-volt-torun "VOLT Boulderownia Toruń" [g-2526261d6e]

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-22-poland`.
Nothing here touches production.
