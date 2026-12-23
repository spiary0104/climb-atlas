# Regional research: USA: map sweep (2026-12-23-united-states)

Scope: US (whole country)
Index: 3840 gyms, sha256 9e9defd0484f… | staged batches compared: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-23-austria, 2026-12-23-belgium, 2026-12-23-canada, 2026-12-23-czechia, 2026-12-23-france, 2026-12-23-germany, 2026-12-23-italy, 2026-12-23-netherlands, 2026-12-23-poland, 2026-12-23-spain, 2026-12-23-switzerland, 2026-12-23-united-kingdom | other sections compared: 2026-10-06-us-midwest, 2026-10-06-us-northeast, 2026-10-06-us-south, 2026-10-06-us-west, 2026-10-13-us-california-metros, 2026-10-13-us-central-metros, 2026-10-13-us-ny-boston-metros
Review radii (stricter than the importer): any gym 150 m, related name 15 km, other country 2 km

## Summary
17 candidate(s): ready 11 | review 6 | blocked 0 | already in Bouldeer 0 | invalid 0

## Needs review (accept needs a reason and reviewed_against covering every listed id) (6)
- us-gemstone-climbing-center "Gemstone Climbing Center" [g-29959b6e93] reviewed_against must include: 2026-10-06-us-west#us-id-gemstone-climbing
  - other-section: 2026-10-06-us-west#us-id-gemstone-climbing "Gemstone Climbing": name-match renamed-or-related-name-nearby ("Gemstone Climbing Center" / "Gemstone Climbing", 0 m)
- us-grotto-climbing-yoga-miramar "Grotto Climbing & Yoga - Miramar" [g-c95d93899f] reviewed_against must include: seed-338
  - related-name-nearby: seed-338 "Grotto Climbing & Yoga": related names "Grotto Climbing & Yoga - Miramar" / "Grotto Climbing & Yoga" 13040 m apart
- us-klimb-rock-gym "Klimb Rock Gym" [g-cebc822510] reviewed_against must include: 2026-10-06-us-west#us-or-klimb-rock-gym
  - other-section: 2026-10-06-us-west#us-or-klimb-rock-gym "Klimb Rock Gym": name-match same-name ("Klimb Rock Gym" / "Klimb Rock Gym", 0 m)
- us-on-the-edge-rock-climbing-gym "On The Edge Rock Climbing Gym" [g-c2cacb5509] reviewed_against must include: 2026-10-06-us-south#fl-on-the-edge-melbourne
  - other-section: 2026-10-06-us-south#fl-on-the-edge-melbourne "On The Edge Rock Climbing Gym": name-match same-name ("On The Edge Rock Climbing Gym" / "On The Edge Rock Climbing Gym", 0 m)
- us-shaker-rocks "Shaker Rocks" [g-c648b94b08] reviewed_against must include: 2026-10-06-us-midwest#us-oh-d01
  - other-section: 2026-10-06-us-midwest#us-oh-d01 "Shaker Rocks": name-match same-name ("Shaker Rocks" / "Shaker Rocks", 2 m)
- us-ubergrippen-indoor-climbing-crag-denver "Übergrippen Indoor Climbing Crag - Denver" [g-f408c4a9e7] reviewed_against must include: 2026-10-13-us-central-metros#us-co-d01
  - other-section: 2026-10-13-us-central-metros#us-co-d01 "Denver Bouldering Club": related-name-nearby related names "Übergrippen Indoor Climbing Crag - Denver" / "Denver Bouldering Club" 11473 m apart

## Ready (no flags; still needs an explicit accept) (11)
- us-beargrass "beargrass" [g-0eaaa874ac]
- us-boulders-and-bubbles "Boulders and Bubbles" [g-8a8c89f6c5]
- us-climb-nittany "Climb Nittany" [g-58f1686351]
- us-crimper-s-climbing-gym "Crimper's Climbing Gym" [g-cc63a18f4d]
- us-elev8 "ELEV8" [g-cc12e6f551]
- us-high-altitude-fitness-incline-village "High Altitude Fitness Incline Village" [g-8413b2db08]
- us-kinetic-climbing "Kinetic Climbing" [g-338703d90f]
- us-momentum-indoor-climbing-trolley-square "Momentum Indoor Climbing Trolley Square" [g-c6d2c327fc]
- us-sequence-climb "Sequence Climb" [g-52d678e706]
- us-thrashin-climb-and-skate "Thrashin Climb and Skate" [g-5207b03222]
- us-vertical-adventures "Vertical Adventures" [g-a88811fc75]

## Next
Write review.json with one decision per candidate (docs/import-workflow.md, "Regional research"), then `node scripts/gym-import.js research stage 2026-12-23-united-states`.
Nothing here touches production.
