# Import dry-run: 2026-12-31-cn-types

**Result: READY for review/import** — this report is a dry-run; nothing was written anywhere except this batch directory.

| What would happen | Records |
|---|---:|
| Insert as NEW gyms | 0 |
| Update existing gyms (explicit update records) | 1 |
| Already exist — no action (identical content: 0; content differs, NOT applied: 0) | 0 |
| Probable duplicates — need a human decision | 0 |
| Invalid — rejected | 0 |
| Rejected by a human decision | 0 |
| **Total records in batch** | 1 |

Index: 4086 known gyms (sha256 81b98d38f0c4…). Plan: 4b27e967dc65…

## Updates to existing gyms (1)

- line 1 `g-272caf2d6f` — Adds top rope: the club's own RedNote visitor guide (both Kunming branches, edited 2026-06-25) says the gym uses automatic belay devices and sends beginners to the high wall first
  - CORRECTS identity (types; the stored slug and every other field stay as they are):
  - types: ["indoor-bouldering"] → ["indoor-bouldering","top-rope"]

