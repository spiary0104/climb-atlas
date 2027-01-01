# Import dry-run: 2027-01-01-check-dates-12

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

Index: 4086 known gyms (sha256 f6a92dff3f15…). Plan: 01d3cc2b8b8a…

## Updates to existing gyms (2)

- line 1 `seed-998` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-5
  - CORRECTS gym information (only while production holds exactly the old values):
    - day_pass: confirmed, stays "€15 adult guest, €11.50 DAV member, €8 Hersbruck section member"
    - info_source: (empty) → "https://www.raiffeisenbank-kletterwelt.de/info-und-service/eintrittspreise"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 2 `seed-999` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-17
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"2pm–10:30pm","mon":"2pm–10:30pm","sat":"10am–9pm","sun":"10am–9pm","thu":"2pm–10:30pm","tue":"2pm–10:30pm","wed":"2pm–10:30pm"}
    - info_source: (empty) → "https://hiclimb.de/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"

