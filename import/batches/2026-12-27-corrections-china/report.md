# Import dry-run: 2026-12-27-corrections-china

**Result: READY for review/import** — this report is a dry-run; nothing was written anywhere except this batch directory.

| What would happen | Records |
|---|---:|
| Insert as NEW gyms | 0 |
| Update existing gyms (explicit update records) | 1 |
| Retire existing gyms (closed / duplicate: status becomes rejected, record kept) | 5 |
| Already exist — no action (identical content: 0; content differs, NOT applied: 0) | 0 |
| Probable duplicates — need a human decision | 0 |
| Invalid — rejected | 0 |
| Rejected by a human decision | 0 |
| **Total records in batch** | 6 |

Index: 4068 known gyms (sha256 8dd14e68ae86…). Plan: 0f4ec208ef2a… Also compared against staged batches: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha.

## Updates to existing gyms (1)

- line 6 `seed-583` — The gym moved in 2026 to Lane 1899, Chunshen Road (its own post); pin from its Amap listing at that number.
  - address: "130m west of the south gate, Zhangmu Industrial Base, Chunshen area, Minhang District, Shanghai" → "Lane 1899, Chunshen Rd, Minhang District, Shanghai"
  - lat: 31.1001 → 31.114535
  - lng: 121.3812 → 121.422346

## Retirements of existing gyms (5)

Each gym is set to `rejected` with the reason below (the moderator UI's own decision format); the row is kept, never deleted. Listed apart from location changes.

- line 1 `seed-540` "Climbing Factory" (CN) — closed: Closed on 31 October 2026; the gym plans to reopen at a new site that has not been announced.
- line 2 `seed-577` "Beta Boulders (Jing'an)" (CN) — closed: Closed in summer 2026: five visitors posted farewells from 16 July to 29 August, and it is missing from a December 2026 list of Shanghai gyms.
- line 3 `seed-704` "K-PRO Climbing Center" (CN) — closed: Closed by August 2026: a visitor and the author of a Wuhan gym map both say so, and it is missing from a December 2026 list of Wuhan gyms.
- line 4 `seed-849` "Blue Whale Climbing (Jiqingmen)" (CN) — closed: Closes at the end of December 2026, according to several visitors in December 2026 (owner decision 2026-12-27).
- line 5 `seed-581` "Pake Climbing (Changning Rd)" (CN) — duplicate of `g-40c7268586`: Duplicate of g-40c7268586 Infinite Climbing: same gym in the same building, KiNG88 at 88 Changning Road; this pin was 4.7 km off.

## Warnings

- `duplicate-far-apart` × 1: lines 5
- `large-pin-move` × 1: lines 6

