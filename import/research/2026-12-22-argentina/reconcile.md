# Regional research: Argentina: coverage gap (2026-12-22-argentina)

Scope: AR (whole country)
Index: 3644 gyms, sha256 70d04dc6ff0f… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-22-chile, 2026-12-22-colombia, 2026-12-22-denmark, 2026-12-22-finland, 2026-12-22-hungary, 2026-12-22-mexico, 2026-12-22-norway, 2026-12-22-philippines, 2026-12-22-taiwan | other sections compared: none
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
15 candidate(s): ready 3 | review 3 | blocked 9 | already in Bouldeer 0 | invalid 0

## Needs review (accept needs a reason and reviewed_against covering every listed id) (3)
- ar-caba-centro "Boulder CABA - Centro" [g-d690f9266d]
  - weak-coordinates: coordinates are street-level, not the building
- ar-nahuel "Muro del Nahuel" [g-1740a9507b]
  - limited-access: club wall: check it is open to the public
- ar-roca-norte "Roca Norte" [g-a61b3dbd40]
  - weak-coordinates: coordinates are street-level, not the building

## Blocked: cannot be accepted (9)
- ar-atope "A Tope": bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- ar-avista "Avista Muro de Escalada": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- ar-avista-cerro "Avista Cerro": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- ar-estacion-vertical "Estación Vertical": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- ar-golem "Golem Escalada": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- ar-la-luna "La Luna Muro": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- ar-realization "Realization Escalada": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- ar-rustik "Escalada Rustik": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- ar-siurana "Siurana Escalada Córdoba": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer

## Ready (no flags; still needs an explicit accept) (3)
- ar-caba-bucarelli "Boulder CABA - Parque Chas" [g-30d574c048]
- ar-campus "Campus Tierra de Escalada" [g-2214e451f5]
- ar-pachamama "Pachamama Escalada" [g-c8f73bbead]

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-22-argentina`.
Nothing here touches production.
