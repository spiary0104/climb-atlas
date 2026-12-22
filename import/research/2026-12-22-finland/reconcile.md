# Regional research: Finland: coverage gap (2026-12-22-finland)

Scope: FI (whole country)
Index: 3644 gyms, sha256 70d04dc6ff0f… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-22-argentina, 2026-12-22-chile, 2026-12-22-colombia, 2026-12-22-denmark, 2026-12-22-hungary, 2026-12-22-mexico, 2026-12-22-norway, 2026-12-22-philippines, 2026-12-22-taiwan | other sections compared: none
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
21 candidate(s): ready 17 | review 1 | blocked 3 | already in Bouldeer 0 | invalid 0

## Needs review (accept needs a reason and reviewed_against covering every listed id) (1)
- fi-bk-espoo "Boulderkeskus Espoo" [g-19d9589efb] reviewed_against must include: fi-bk-flash
  - importer-probable-duplicate: g-8ed7d57587 same-address-different-name 0 m
  - name-match: candidate fi-bk-flash "Boulderkeskus Flash": same-address-different-name ("Boulderkeskus Espoo" / "Boulderkeskus Flash", 0 m)

## Blocked: cannot be accepted (3)
- fi-bk-flash "Boulderkeskus Flash": not-public (kids-only venue: not open to the general public, never listed) -> suggested: defer
- fi-boulderverstas "Boulderverstas": not-public (members-only venue: not open to the general public, never listed); insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough) -> suggested: defer
- fi-kiipeilypalatsi "Kiipeilypalatsi": bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer

## Ready (no flags; still needs an explicit accept) (17)
- fi-bk-turku "Boulderkeskus Turku" [g-0419809ce4]
- fi-boulder-lakeus "Boulder Lakeus" [g-1ab13ac945]
- fi-boulder-porvoo "Boulder Porvoo" [g-89d3e2330e]
- fi-bouldersaimaa "BoulderSaimaa" [g-e9223f399f]
- fi-bouldertehdas "Bouldertehdas" [g-c3e5ad756c]
- fi-hutunki "Hutunki" [g-35d6a09cc4]
- fi-jyvaskyla "Jyväskylän Kiipeilykeskus" [g-24587c1e14]
- fi-k2 "Kiipeilykeskus K2" [g-eafc8f6909]
- fi-kauppi "Kauppi Sports Center" [g-b57e27b6f7]
- fi-konepaja "Project Konepaja" [g-f739336b9f]
- fi-ote "Ote Kiipeilykeskus" [g-5d860992a3]
- fi-rocklands "Rocklands - Riihimäen Kiipeilykeskus" [g-1bffb9c117]
- fi-saimaa-stadiumi "Saimaa Stadiumi (climbing)" [g-e4183151e6]
- fi-slouppi "Kiipeilykeskus Slouppi" [g-deb0e08e9d]
- fi-vanaja "Vanaja Boulder" [g-efb962eb09]
- fi-voema "Voema" [g-7858a26e45]
- fi-wasaup "Wasa Up" [g-ebe0bf5883]

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-22-finland`.
Nothing here touches production.
