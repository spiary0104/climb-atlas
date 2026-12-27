# Import dry-run: 2026-12-27-banana-pins

**Result: READY for review/import** — this report is a dry-run; nothing was written anywhere except this batch directory.

| What would happen | Records |
|---|---:|
| Insert as NEW gyms | 0 |
| Update existing gyms (explicit update records) | 4 |
| Already exist — no action (identical content: 0; content differs, NOT applied: 0) | 0 |
| Probable duplicates — need a human decision | 0 |
| Invalid — rejected | 0 |
| Rejected by a human decision | 0 |
| **Total records in batch** | 4 |

Index: 4063 known gyms (sha256 f571f550b80d…). Plan: aa074f7733f2… Also compared against staged batches: 2026-12-27-cn-held-and-banana.

## Updates to existing gyms (4)

- line 1 `seed-488` — Pin is about 1.7 km from the location the chain itself publishes for this branch.
  - address: null → "4F, KALEDO Mall, Poly Cultural Plaza, Wenxin 6th Rd, Nanshan District, Shenzhen"
  - lat: 22.53 → 22.519601
  - lng: 113.945 → 113.932775
- line 2 `seed-490` — Pin is about 4.5 km from the location the chain itself publishes for this branch.
  - lat: 22.539 → 22.542101
  - lng: 114.049 → 114.092675
- line 3 `seed-492` — Pin is about 1.8 km from the location the chain itself publishes for this branch.
  - lat: 22.528 → 22.536453
  - lng: 113.935 → 113.949977
- line 4 `seed-735` — Pin is about 2.0 km from the location the chain itself publishes for this branch.
  - address: null → "Grantral Centre, Guangzhou International Finance City, 652 Huangpu Middle Ave, Tianhe District, Guangzhou"
  - lat: 23.136 → 23.1205
  - lng: 113.362 → 113.371163

## Warnings

- `large-pin-move` × 4: lines 1, 2, 3, 4

