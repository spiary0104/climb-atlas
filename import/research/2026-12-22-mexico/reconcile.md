# Regional research: Mexico: coverage gap (2026-12-22-mexico)

Scope: MX (whole country)
Index: 3644 gyms, sha256 70d04dc6ff0f… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-22-argentina, 2026-12-22-chile, 2026-12-22-colombia, 2026-12-22-denmark, 2026-12-22-finland, 2026-12-22-hungary, 2026-12-22-norway, 2026-12-22-philippines, 2026-12-22-taiwan | other sections compared: none
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
25 candidate(s): ready 7 | review 11 | blocked 7 | already in Bouldeer 0 | invalid 0

## Needs review (accept needs a reason and reviewed_against covering every listed id) (11)
- mx-altius-tijuana "Altius Boulder Gym" [g-948e804f68]
  - importer-warning: far-from-country: nearest known MX gym is 1780 km away -- check coordinates/country
  - single-source: all evidence comes from one source
- mx-ameyalli-chapalita "Ameyalli - Chapalita" [g-694795eaa6] reviewed_against must include: mx-ameyalli-chapultepec
  - same-website: candidate mx-ameyalli-chapultepec has the same website
  - single-source: all evidence comes from one source
- mx-ameyalli-chapultepec "Ameyalli - Chapultepec" [g-dc80f0062e] reviewed_against must include: mx-ameyalli-chapalita
  - same-website: candidate mx-ameyalli-chapalita has the same website
  - single-source: all evidence comes from one source
- mx-arena-boulder "Arena Boulder" [g-4638f740bc]
  - single-source: all evidence comes from one source
- mx-cima-morelia "CIMA Centro de Escalada" [g-76bf93ee63]
  - single-source: all evidence comes from one source
- mx-fusion "Rocódromo Fusión" [g-37252499e3]
  - single-source: all evidence comes from one source
- mx-grip-tijuana "GRIP Bouldering" [g-99a970ba05]
  - importer-warning: far-from-country: nearest known MX gym is 1779 km away -- check coordinates/country
  - single-source: all evidence comes from one source
- mx-moonrock "Moonrock Boulder" [g-45c84cda24]
  - single-source: all evidence comes from one source
- mx-pico-norte-san-pedro "Pico Norte - San Pedro" [g-86ba9e5c03]
  - single-source: all evidence comes from one source
- mx-summit-duo24 "Summit Escalada - Duo24" [g-1b65d81639] reviewed_against must include: mx-summit-la-perla
  - same-website: candidate mx-summit-la-perla has the same website
- mx-summit-la-perla "Summit Escalada - La Perla" [g-9af71636bf] reviewed_against must include: mx-summit-duo24
  - same-website: candidate mx-summit-duo24 has the same website
  - single-source: all evidence comes from one source

## Blocked: cannot be accepted (7)
- mx-casa-boulder "Casa Boulder": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); no-bouldering-evidence (bouldering is "yes" but no primary source (or 2+ recent visitor notes by different authors) confirms it) -> suggested: defer
- mx-cubo-pxm "Cubo Bouldering": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough) -> suggested: defer
- mx-ika "Iká Climbing Gym": bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- mx-kaya "Kaya Escuela de Escalada": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); no-bouldering-evidence (bouldering is "yes" but no primary source (or 2+ recent visitor notes by different authors) confirms it) -> suggested: defer
- mx-levita "Levita Centro de Escalada": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); no-bouldering-evidence (bouldering is "yes" but no primary source (or 2+ recent visitor notes by different authors) confirms it) -> suggested: defer
- mx-motion-bugambilias "Motion Boulder Bugambilias": coarse-coordinates (coordinates only locate the area, not the gym) -> suggested: defer
- mx-santuario "Santuario Boulder": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); no-bouldering-evidence (bouldering is "yes" but no primary source (or 2+ recent visitor notes by different authors) confirms it) -> suggested: defer

## Ready (no flags; still needs an explicit accept) (7)
- mx-adamanta-del-valle "Adamanta Del Valle" [g-f1e099a69e]
- mx-adamanta-gonzalitos "Adamanta Gonzalitos" [g-c2cfeba78f]
- mx-adamanta-puebla "Adamanta Puebla" [g-7bdd97f1a1]
- mx-adamanta-satelite "Adamanta Satélite" [g-fa4267c344]
- mx-bloc-e "Bloc E Centro de Escalada" [g-11faa44fd6]
- mx-boulder-grid "Boulder Grid" [g-a50c151674]
- mx-rocksolid-merida "RockSolid Mérida" [g-e048e602ee]

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-22-mexico`.
Nothing here touches production.
