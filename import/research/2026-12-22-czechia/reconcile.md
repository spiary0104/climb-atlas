# Regional research: Czechia: coverage gap (2026-12-22-czechia)

Scope: CZ (whole country)
Index: 3644 gyms, sha256 70d04dc6ff0f… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-22-argentina, 2026-12-22-belgium, 2026-12-22-bulgaria, 2026-12-22-chile, 2026-12-22-colombia, 2026-12-22-denmark, 2026-12-22-estonia, 2026-12-22-finland, 2026-12-22-hungary, 2026-12-22-iceland, 2026-12-22-latvia, 2026-12-22-mexico, 2026-12-22-norway, 2026-12-22-philippines, 2026-12-22-poland, 2026-12-22-romania, 2026-12-22-south-africa, 2026-12-22-taiwan, 2026-12-22-vietnam | other sections compared: 2026-10-01-czechia, 2026-10-03-czechia-pins, 2026-10-06-czechia-gap
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
10 candidate(s): ready 4 | review 3 | blocked 3 | already in Bouldeer 0 | invalid 0

## Needs review (accept needs a reason and reviewed_against covering every listed id) (3)
- cz-hudy-liberec "HUDY Boulder Liberec" [g-d64054f3dc] reviewed_against must include: 2026-10-06-czechia-gap#cz-sutr-liberec
  - other-section: 2026-10-06-czechia-gap#cz-sutr-liberec "Šutr": name-match co-located ("HUDY Boulder Liberec" / "Šutr", 11 m)
- cz-jungle-holesovice "Jungle Holešovice" [g-34f8e48560] reviewed_against must include: 2026-10-06-czechia-gap#cz-jungle-holesovice, seed-1451
  - importer-probable-duplicate: seed-1451 co-located 6 m
  - name-match: seed-1451 "Boulder Bar": co-located ("Jungle Holešovice" / "Boulder Bar", 6 m)
  - other-section: 2026-10-06-czechia-gap#cz-jungle-holesovice "Jungle Holešovice": name-match same-name ("Jungle Holešovice" / "Jungle Holešovice", 0 m)
- cz-ruzyne "Lezecká stěna Praha Ruzyně" [g-53bb4509d9] reviewed_against must include: 2026-10-01-czechia#cz-008, 2026-10-06-czechia-gap#cz-stena-ruzyne
  - other-section: 2026-10-01-czechia#cz-008 "Lezecké centrum Ruzyně": alias-match same-name ("Lezecká stěna Praha Ruzyně" / "Lezecká stěna Praha Ruzyně", 96 m)
  - other-section: 2026-10-06-czechia-gap#cz-stena-ruzyne "Lezecká stěna Praha Ruzyně": name-match same-name ("Lezecká stěna Praha Ruzyně" / "Lezecká stěna Praha Ruzyně", 6 m)

## Blocked: cannot be accepted (3)
- cz-hlubina "Tendon Hlubina": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- cz-jungle-vystaviste "Jungle Výstaviště": temporary (status_claim is temporary); insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: reject temporary
- cz-klajda "Klajda": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer

## Ready (no flags; still needs an explicit accept) (4)
- cz-boulder-point "Boulder Point" [g-2ff08493e4]
- cz-kladno "Lezecká stěna Kladno" [g-5203c248c3]
- cz-sokolovna "Sokolovna Pardubice" [g-ff8a2aa0e1]
- cz-vertikon "Vertikon" [g-94d17b9bcc]

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-22-czechia`.
Nothing here touches production.
