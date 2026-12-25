# Import dry-run: 2026-12-25-corrections-3

**Result: NOT importable yet** — this report is a dry-run; nothing was written anywhere except this batch directory.

| What would happen | Records |
|---|---:|
| Insert as NEW gyms | 0 |
| Update existing gyms (explicit update records) | 1 |
| Retire existing gyms (closed / duplicate: status becomes rejected, record kept) | 4 |
| Already exist — no action (identical content: 0; content differs, NOT applied: 0) | 0 |
| Probable duplicates — need a human decision | 0 |
| Invalid — rejected | 1 |
| Rejected by a human decision | 0 |
| **Total records in batch** | 6 |

Index: 4072 known gyms (sha256 398ffc03f4fe…). Plan: a40517671e22… Also compared against staged batches: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha.

## Blockers
- 1 invalid record(s) must be fixed or removed

## Invalid records (1)

- line 5:
  - `rename-duplicates-other-gym` (name): the corrected identity of seed-1833 "Proxy Climbing" would make it a probable duplicate of seed-1849 "Vita Beta Climbing Gym (Tsuen Wan)" -- same-name-but-pin-differs, 13684 m

## Updates to existing gyms (1)

- line 6 `seed-1608` — The gym is now at Lane 56 of Zhongzheng Road (travel.yam.com and housefeel.com.tw print this address); OpenStreetMap has this exact house number.
  - address: "No.58-12 Sanhe Rd, Xinzhuang District, New Taipei City 242, Taiwan" → "No. 5, Lane 56, Zhongzheng Rd, Xinzhuang District, New Taipei City 242, Taiwan"
  - lat: 25.0351413 → 25.0409365
  - lng: 121.4453134 → 121.4608591

## Retirements of existing gyms (4)

Each gym is set to `rejected` with the reason below (the moderator UI's own decision format); the row is kept, never deleted. Listed apart from location changes.

- line 1 `seed-144` "Dyno-Rock" (US) — closed: Closed since a fire on 2 November 2025; website offline, no reopening found (owner decision 2026-12-25).
- line 2 `seed-1831` "Verm City" (HK) — closed: Closed in April 2025 according to the BaseClimb list of Hong Kong gyms (updated August 2026); the Little Steps Asia guide also marks the venue as closed.
- line 3 `seed-1844` "Sheung Shan Rock Gym (尚山岩舘)" (HK) — closed: Marked closed in the BaseClimb list of Hong Kong gyms (updated August 2026); a search extract of the operator's own Facebook page announces a stock clearance and the end of the gym.
- line 4 `seed-1851` "Urban Stone Climbing Gym" (HK) — closed: Last day of business was 18 August 2024 according to the BaseClimb list of Hong Kong gyms (updated August 2026).

## Warnings

- `large-pin-move` × 1: lines 6

