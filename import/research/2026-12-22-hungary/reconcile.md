# Regional research: Hungary: coverage gap (2026-12-22-hungary)

Scope: HU (whole country)
Index: 3644 gyms, sha256 70d04dc6ff0f… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-22-denmark, 2026-12-22-finland, 2026-12-22-mexico, 2026-12-22-norway, 2026-12-22-taiwan | other sections compared: none
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
22 candidate(s): ready 12 | review 2 | blocked 7 | already in Bouldeer 1 | invalid 0

## Already in Bouldeer (suggested: same-as; never inserted) (1)
- hu-spider-budaors "Spider Club Budaörs" -> seed-1433 "Spider Club Budaörs" (same-name, 816 m) | also: insufficient-evidence, bouldering-unknown

## Needs review (accept needs a reason and reviewed_against covering every listed id) (2)
- hu-flow2 "Flow Boulder 2" [g-0feafe7134] reviewed_against must include: seed-1424
  - related-name-nearby: seed-1424 "Flow Boulder": related names "Flow Boulder 2" / "Flow Boulder" 8942 m apart
- hu-gi "Gi boulder" [g-0dc1e26b84] reviewed_against must include: seed-1425
  - related-name-nearby: seed-1425 "GI Boulder Club": related names "Gi boulder" / "GI Boulder Club" 3208 m apart

## Blocked: cannot be accepted (7)
- hu-barlang "Boulder Barlang": not-public (appointment-only venue: not open to the general public, never listed) -> suggested: defer
- hu-bxsc "Batta Xtreme Boulder": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- hu-campone "Camp One Gym": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- hu-climberry "Climberry": not-public (kids-only venue: not open to the general public, never listed); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- hu-mfit "Békéscsaba Boulder (M-Fit)": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- hu-redrock "Redrock Falmászóterem": bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer
- hu-torony "Torony Climbing": bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer

## Ready (no flags; still needs an explicit accept) (12)
- hu-2bfit "2BFit Boulder Gym" [g-9e477b9a7d]
- hu-beta "BETA Climbing & Bouldering" [g-bb95930e44]
- hu-csipi "Csipi Boulder" [g-883af07830]
- hu-factory "Factory Aréna" [g-42e9939196]
- hu-focus "Focus Boulder (Bobo Fun Park)" [g-ab942aaed1]
- hu-goat "GOAT Boulder" [g-72f92d6e69]
- hu-hi5 "Hi5 Boulder" [g-c26a942c3a]
- hu-ibex "Ibex Sport Falmászás" [g-d30ce6a8b0]
- hu-klebi "Klébi Sportmászás" [g-2e1a725385]
- hu-manimal "Manimal Boulder" [g-660b8eab70]
- hu-unity "Unity Boulder" [g-d33f21cf2b]
- hu-zenit "Zenit Boulder" [g-bdef14ea34]

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-22-hungary`.
Nothing here touches production.
