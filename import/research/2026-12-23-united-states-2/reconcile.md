# Regional research: USA: map sweep, second round (2026-12-23-united-states-2)

Scope: US (whole country)
Index: 4004 gyms, sha256 2c84a0728244… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-23-austria-2, 2026-12-23-czechia-2, 2026-12-23-finland-2, 2026-12-23-france-2, 2026-12-23-germany-2, 2026-12-23-india-2, 2026-12-23-italy-2, 2026-12-23-japan-2, 2026-12-23-norway-2, 2026-12-23-switzerland-2, 2026-12-23-united-kingdom-2 | other sections compared: 2026-10-06-us-midwest, 2026-10-06-us-northeast, 2026-10-06-us-south, 2026-10-06-us-west, 2026-10-13-us-california-metros, 2026-10-13-us-central-metros, 2026-10-13-us-ny-boston-metros, 2026-12-23-united-states
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
12 candidate(s): ready 3 | review 8 | blocked 1 | already in Bouldeer 0 | invalid 0

## Needs review (accept needs a reason and reviewed_against covering every listed id) (8)
- us-high-plains-climbing "High Plains Climbing" [g-11528be86f] reviewed_against must include: 2026-10-06-us-south#ok-the-silos-climbing
  - other-section: 2026-10-06-us-south#ok-the-silos-climbing "The Silos Climbing, Yoga and Fitness": nearby-gym 113 m apart
  - single-source: all evidence comes from one source
- us-methow-spires "Methow Spires" [g-b5355bac46]
  - single-source: all evidence comes from one source
- us-red-barn-climbing-rit "Red Barn Climbing (RIT)" [g-7f2eaee7b0]
  - limited-access: university wall: check it is open to the public
- us-rendezvous-climbing-gym "Rendezvous Climbing Gym" [g-734ac99e16]
  - single-source: all evidence comes from one source
- us-rifle-climbing-center "Rifle Climbing Center" [g-87270b914f]
  - single-source: all evidence comes from one source
- us-ripple-boulder "Ripple Boulder" [g-66c2355016]
  - single-source: all evidence comes from one source
- us-rock-revolution-climbing "Rock Revolution Climbing" [g-7108c09918]
  - single-source: all evidence comes from one source
- us-seacoast-climb "Seacoast Climb" [g-98d6afb03d]
  - single-source: all evidence comes from one source

## Blocked: cannot be accepted (1)
- us-winona-state-climbing-center "Winona State Climbing Center": insufficient-evidence (needs a primary source (official site/social, chain store list) confirming it exists and is open, or 2+ recent visitor notes by different authors plus a map listing; a directory or search result alone is not enough); bouldering-unknown (bouldering offering not established (never assumed)) -> suggested: defer

## Ready (no flags; still needs an explicit accept) (3)
- us-berkshire-boulders "Berkshire Boulders" [g-846d8d41d2]
- us-mount-vernon-rec-center "Mount Vernon Rec Center" [g-7cd2e93be1]
- us-the-ultimate-climbing-gym "The Ultimate Climbing Gym" [g-2ed5629e6b]

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-23-united-states-2`.
Nothing here touches production.
