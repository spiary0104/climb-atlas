# Import dry-run: 2026-12-31-cn-hours

**Result: READY for review/import** — this report is a dry-run; nothing was written anywhere except this batch directory.

| What would happen | Records |
|---|---:|
| Insert as NEW gyms | 0 |
| Update existing gyms (explicit update records) | 2 |
| Already exist — no action (identical content: 0; content differs, NOT applied: 0) | 0 |
| Probable duplicates — need a human decision | 0 |
| Invalid — rejected | 0 |
| Rejected by a human decision | 0 |
| **Total records in batch** | 2 |

Index: 4080 known gyms (sha256 ac5d2921918e…). Plan: cbd18c0577a6…

## Updates to existing gyms (2)

- line 1 `g-d3bfaa9430` — Hours from the gym's own RedNote post of 2026-02-24 (weekdays 12:00-24:00, weekend 10:00-24:00); the later posts that were read name no other regular hours, and its map listing agrees
  - FILLS gym information (only if empty in production; never overwrites): hours mon,tue,wed,thu,fri,sat,sun + source official-social xiaohongshu.com 2026-12-31
- line 2 `g-272caf2d6f` — Hours from the club's own RedNote notice of 2026-09-30, valid from 1 October 2026, for this branch (Mon-Fri 13:00-22:00, Sat-Sun 10:00-22:00)
  - FILLS gym information (only if empty in production; never overwrites): hours mon,tue,wed,thu,fri,sat,sun + source official-social xiaohongshu.com 2026-12-31

