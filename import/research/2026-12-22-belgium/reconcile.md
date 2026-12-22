# Regional research: Belgium: coverage gap (2026-12-22-belgium)

Scope: BE (whole country)
Index: 3644 gyms, sha256 70d04dc6ff0f… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-22-argentina, 2026-12-22-bulgaria, 2026-12-22-chile, 2026-12-22-colombia, 2026-12-22-denmark, 2026-12-22-estonia, 2026-12-22-finland, 2026-12-22-hungary, 2026-12-22-iceland, 2026-12-22-latvia, 2026-12-22-mexico, 2026-12-22-norway, 2026-12-22-philippines, 2026-12-22-poland, 2026-12-22-romania, 2026-12-22-south-africa, 2026-12-22-taiwan, 2026-12-22-vietnam | other sections compared: 2026-10-06-belgium
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
9 candidate(s): ready 7 | review 1 | blocked 1 | already in Bouldeer 0 | invalid 0

## Needs review (accept needs a reason and reviewed_against covering every listed id) (1)
- be-camp-de-base "Le Camp de Base" [g-e9fed8c947] reviewed_against must include: 2026-10-06-belgium#be-028
  - other-section: 2026-10-06-belgium#be-028 "Le Camp de Base Ixelles": name-match renamed-or-related-name-nearby ("Le Camp de Base" / "Le Camp de Base Ixelles", 0 m)

## Blocked: cannot be accepted (1)
- be-roc-evasion "Roc Evasion": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer

## Ready (no flags; still needs an explicit accept) (7)
- be-alpamayo "Klimzaal Alpamayo" [g-4047da0b94]
- be-camp-approche "Le Camp d'Approche" [g-b24a46d7fe]
- be-isatis "Isatis" [g-a184b7a536]
- be-level-up "Level Up Bouldering" [g-75ba03f985]
- be-maniak-charleroi "Maniak Charleroi" [g-c2a1267b69]
- be-maniak-nivelles "Maniak Nivelles" [g-7d0ddd3318]
- be-maniak-padoue "Maniak Padoue" [g-c55e4068db]

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-22-belgium`.
Nothing here touches production.
