# Import dry-run: 2026-12-25-corrections

**Result: READY for review/import** — this report is a dry-run; nothing was written anywhere except this batch directory.

| What would happen | Records |
|---|---:|
| Insert as NEW gyms | 0 |
| Update existing gyms (explicit update records) | 57 |
| Retire existing gyms (closed / duplicate: status becomes rejected, record kept) | 2 |
| Already exist — no action (identical content: 0; content differs, NOT applied: 0) | 0 |
| Probable duplicates — need a human decision | 0 |
| Invalid — rejected | 0 |
| Rejected by a human decision | 0 |
| **Total records in batch** | 59 |

Index: 4049 known gyms (sha256 64d6c26081e8…). Plan: 762b658f94ab… Also compared against staged batches: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha, 2026-12-25-belgium, 2026-12-25-bulgaria, 2026-12-25-czechia, 2026-12-25-france, 2026-12-25-germany, 2026-12-25-hungary, 2026-12-25-italy, 2026-12-25-latvia, 2026-12-25-luxembourg, 2026-12-25-malaysia, 2026-12-25-new-zealand, 2026-12-25-poland, 2026-12-25-romania, 2026-12-25-slovakia, 2026-12-25-slovenia, 2026-12-25-spain, 2026-12-25-switzerland, 2026-12-25-switzerland-board-rooms, 2026-12-25-ukraine, 2026-12-25-united-kingdom.

## Updates to existing gyms (57)

- line 1 `seed-1695` — The map pin is 4.5 km away from the gym: the gym's own site prints the listed address and OpenStreetMap has the gym at that address. The address is unchanged.
  - lat: 13.6729067 → 13.6639476
  - lng: 100.6071289 → 100.6479003
- line 2 `seed-462` — The map pin is 4.3 km away from the gym: the gym's own site prints the listed address and OpenStreetMap has the gym at that address. The address is unchanged.
  - lat: 43.6629 → 43.6670376
  - lng: -79.3957 → -79.4492775
- line 3 `seed-306` — The map pin is 1.1 km away from the gym: the gym's own site prints the listed address and OpenStreetMap has the gym at that address. The address is unchanged.
  - lat: 42.4084 → 42.4076681
  - lng: -71.0537 → -71.0672409
- line 4 `seed-370` — The map pin is 760 m away from the gym: the gym's own site prints the listed address and OpenStreetMap has the gym at that address. The address is unchanged.
  - lat: 38.5449 → 38.538198
  - lng: -121.7405 → -121.7387786
- line 5 `seed-246` — The map pin is 665 m away from the gym: the gym's own site prints the listed address and OpenStreetMap has the gym at that address. The address is unchanged.
  - lat: 34.027521399885 → 34.0215565
  - lng: -84.568227755327 → -84.5687559
- line 6 `seed-1736` — The map pin is 642 m away from the gym: the gym's own site prints the listed address and OpenStreetMap has the gym at that address. The address is unchanged.
  - lat: 44.770258 → 44.7760175
  - lng: 17.2098952 → 17.2104681
- line 7 `seed-1749` — The map pin is 625 m away from the gym: the gym's own site prints the listed address and OpenStreetMap has the gym at that address. The address is unchanged.
  - lat: 45.5603483 → 45.5651915
  - lng: -73.6003551 → -73.5962836
- line 8 `seed-1346` — The map pin is 581 m away from the gym: the gym's own site prints the listed address and OpenStreetMap has the gym at that address. The address is unchanged.
  - lat: 60.1996696 → 60.2038115
  - lng: 25.0414014 → 25.0478039
- line 9 `g-c5e291d2dd` — The map pin is 300 m away from the gym: the gym's own site prints the listed address and OpenStreetMap has the gym at that address. The address is unchanged.
  - lat: 39.2619394 → 39.2612959
  - lng: -84.3739042 → -84.3705195
- line 10 `g-9e58ce39ed` — The map pin is 272 m away from the gym: the gym's own site prints the listed address and OpenStreetMap has the gym at that address. The address is unchanged.
  - lat: 45.625431 → 45.6252454
  - lng: -73.832985 → -73.8294924
- line 11 `seed-241` — The map pin is 6.8 km away from the gym: the gym's own site gives coordinates that agree with the gym on OpenStreetMap. The address is unchanged.
  - lat: 33.4479 → 33.4811185
  - lng: -82.2018 → -82.140159
- line 12 `seed-1655` — The map pin is 1.1 km away from the gym: the gym's own site gives coordinates that agree with the gym on OpenStreetMap. The address is unchanged.
  - lat: 21.060941 → 21.0646106
  - lng: 105.8240684 → 105.8338725
- line 13 `seed-1433` — The map pin is 786 m away from the gym: the gym's own site gives coordinates that agree with the gym on OpenStreetMap. The address is unchanged.
  - lat: 47.4722 → 47.4656509
  - lng: 18.8993 → 18.8953799
- line 14 `seed-263` — The map pin is 723 m away from the gym: the gym's own site gives coordinates that agree with the gym on OpenStreetMap. The address is unchanged.
  - lat: 40.5590008 → 40.5644408
  - lng: -111.8932736 → -111.8979523
- line 15 `seed-264` — The map pin is 1.7 km away from the gym: the gym's own site gives coordinates that agree with the gym on OpenStreetMap. The address is unchanged.
  - lat: 40.3916 → 40.3826503
  - lng: -111.8508 → -111.8340765
- line 16 `seed-1596` — The map pin is 372 m away from the gym: the gym's own site gives coordinates that agree with the gym on OpenStreetMap. The address is unchanged.
  - lat: 32.2801293 → 32.2768687
  - lng: 34.8624999 → 34.861596
- line 17 `seed-1141` — The map pin is 5.7 km away from the gym: OpenStreetMap has the gym, by name, at the listed street and number. The address is unchanged.
  - lat: 45.3834179 → 45.4146674
  - lng: 9.0312842 → 9.088671
- line 18 `seed-1347` — The map pin is 1.0 km away from the gym: OpenStreetMap has the gym, by name, at the listed street and number. The address is unchanged.
  - lat: 60.1615717 → 60.1608275
  - lng: 24.8693855 → 24.8880092
- line 19 `seed-1632` — The map pin is 303 m away from the gym: OpenStreetMap has the gym, by name, at the listed street and number. The address is unchanged.
  - lat: -33.9000279 → -33.8988511
  - lng: 18.4785634 → 18.4815242
- line 20 `seed-1445` — The map pin is 1.5 km away from the gym: OpenStreetMap has the gym, by name, at the listed street and number. The address is unchanged.
  - lat: 38.0522668 → 38.0609094
  - lng: 23.767152 → 23.779851
- line 21 `seed-1618` — The map pin is 1.0 km away from the gym: OpenStreetMap has the gym, by name, at the listed street and number. The address is unchanged.
  - lat: 23.0138559 → 23.011325
  - lng: 120.1999226 → 120.1900737
- line 22 `seed-454` — The map pin is 3.1 km away from the gym: the national address register puts the listed address at the gym on OpenStreetMap. The address is unchanged.
  - lat: 35.7506445 → 35.7562432
  - lng: 139.6162651 → 139.6496744
- line 23 `seed-411` — The map pin is 632 m away from the gym: the national address register puts the listed address at the gym on OpenStreetMap. The address is unchanged.
  - lat: 35.7141 → 35.7122855
  - lng: 139.7774 → 139.7840386
- line 24 `seed-406` — The map pin is 487 m away from the gym: the national address register puts the listed address at the gym on OpenStreetMap. The address is unchanged.
  - lat: 35.6984 → 35.699909
  - lng: 139.7731 → 139.768037
- line 25 `seed-427` — The map pin is 262 m away from the gym: the national address register puts the listed address at the gym on OpenStreetMap. The address is unchanged.
  - lat: 35.163891 → 35.1621855
  - lng: 136.9123899 → 136.9143849
- … and 32 more (see plan.json)

## Retirements of existing gyms (2)

Each gym is set to `rejected` with the reason below (the moderator UI's own decision format); the row is kept, never deleted. Listed apart from location changes.

- line 58 `seed-1685` "Ronimisministeerium" (EE) — closed: Closed: the Hipodroomi hall ended in September 2026 (own history page). The halls at T1 and Mustika are listed.
- line 59 `seed-1478` "Climb Again Climbing Hall" (RO) — closed: Closed: the Bucium hall closed for good on 10 November 2026 (own site). The new hall at Calea Chișinăului 132 is listed.

## Warnings

- `large-pin-move` × 41: lines 1, 2, 3, 4, 5, 6, 7, 8, 11, 12, 13, 14, …
- `rename` × 1: lines 57

