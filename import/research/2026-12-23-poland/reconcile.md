# Regional research: Poland: map sweep (2026-12-23-poland)

Scope: PL (whole country)
Index: 3840 gyms, sha256 9e9defd0484f… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-23-austria, 2026-12-23-italy | other sections compared: 2026-10-06-poland, 2026-12-22-poland
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
6 candidate(s): ready 2 | review 1 | blocked 3 | already in Bouldeer 0 | invalid 0

## Needs review (accept needs a reason and reviewed_against covering every listed id) (1)
- pl-rezon-centrum-wspinaczkowe "REZON Centrum Wspinaczkowe" [g-06b59d4877] reviewed_against must include: seed-1329
  - related-name-nearby: seed-1329 "Karma Centrum Wspinaczkowe": related names "REZON Centrum Wspinaczkowe" / "Karma Centrum Wspinaczkowe" 6559 m apart

## Blocked: cannot be accepted (3)
- pl-lonza "Lonża": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- pl-redpoint-walbrzych "Redpoint Wałbrzych": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- pl-skarpa-bytom "Skarpa Bytom": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer

## Ready (no flags; still needs an explicit accept) (2)
- pl-chwyciarnia "Chwyciarnia" [g-ee6682470f]
- pl-primaroca "Primaroca" [g-e34e8d9263]

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-23-poland`.
Nothing here touches production.
