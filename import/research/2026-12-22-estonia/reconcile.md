# Regional research: Estonia: coverage gap (2026-12-22-estonia)

Scope: EE (whole country)
Index: 3644 gyms, sha256 70d04dc6ff0f… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-22-argentina, 2026-12-22-bulgaria, 2026-12-22-chile, 2026-12-22-colombia, 2026-12-22-denmark, 2026-12-22-finland, 2026-12-22-hungary, 2026-12-22-mexico, 2026-12-22-norway, 2026-12-22-philippines, 2026-12-22-taiwan | other sections compared: none
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
5 candidate(s): ready 1 | review 2 | blocked 2 | already in Bouldeer 0 | invalid 0

## Needs review (accept needs a reason and reviewed_against covering every listed id) (2)
- ee-rm-mustika "Ronimisministeerium - Mustika" [g-8252c5c5a9] reviewed_against must include: ee-rm-suur-paala, ee-rm-t1, seed-1685
  - related-name-nearby: seed-1685 "Ronimisministeerium": related names "Ronimisministeerium - Mustika" / "Ronimisministeerium" 2821 m apart
  - same-website: candidate ee-rm-suur-paala has the same website
  - same-website: candidate ee-rm-t1 has the same website
- ee-rm-t1 "Ronimisministeerium - T1" [g-ae4a586e52] reviewed_against must include: ee-rm-mustika, ee-rm-suur-paala, seed-1685
  - related-name-nearby: seed-1685 "Ronimisministeerium": related names "Ronimisministeerium - T1" / "Ronimisministeerium" 4987 m apart
  - same-website: candidate ee-rm-mustika has the same website
  - same-website: candidate ee-rm-suur-paala has the same website

## Blocked: cannot be accepted (2)
- ee-net "NET Spordihall": bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- ee-rm-suur-paala "Ronimisministeerium - Suur-Paala": no-bouldering (confirmed rope-only (new additions need a bouldering offering)) -> suggested: reject no-bouldering

## Ready (no flags; still needs an explicit accept) (1)
- ee-ronimaa "Ronimaa" [g-080a123d4b]

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-22-estonia`.
Nothing here touches production.
