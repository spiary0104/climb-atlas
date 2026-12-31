# Import dry-run: 2026-12-30-tokyo-corrections

**Result: READY for review/import** — this report is a dry-run; nothing was written anywhere except this batch directory.

| What would happen | Records |
|---|---:|
| Insert as NEW gyms | 0 |
| Update existing gyms (explicit update records) | 8 |
| Already exist — no action (identical content: 0; content differs, NOT applied: 0) | 0 |
| Probable duplicates — need a human decision | 0 |
| Invalid — rejected | 0 |
| Rejected by a human decision | 0 |
| **Total records in batch** | 8 |

Index: 4063 known gyms (sha256 f571f550b80d…). Plan: 2826b55e4602… Also compared against staged batches: 2026-12-27-cn-held-and-banana.

## Updates to existing gyms (8)

- line 1 `g-64d95e6af3` — Correct outdated day pass price, and add visitor facts, from the gym's own site
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"mon":"1pm–11pm","tue":"1pm–11pm","wed":"1pm–11pm","thu":"1pm–11pm","fri":"1pm–11pm","sat":"10am–10pm","sun":"10am–9pm"}
    - day_pass: "¥1,760 adult weekday, ¥1,980 weekend/holiday (tax incl.)" → "¥1,870 adult weekday, ¥2,090 weekend/holiday (tax incl.)"
    - visitor: (empty) → {"payment":"Cash only","shoe_hire":"¥330","note":"First visit: ¥1,320 registration, valid at both WESTROCK gyms"}
    - info_source: (empty) → "https://www.westrock-climbing.com/hours_price/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-12-30"
- line 2 `g-e7a431952a` — Correct outdated day pass price, and add visitor facts, from the gym's own site
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"mon":"1pm–11pm","tue":"1pm–11pm","wed":"1pm–11pm","thu":"1pm–11pm","fri":"1pm–11pm","sat":"10am–10pm","sun":"10am–9pm"}
    - day_pass: "¥1,760 adult weekday, ¥1,980 weekend/holiday (tax incl.)" → "¥1,870 adult weekday, ¥2,090 weekend/holiday (tax incl.)"
    - visitor: (empty) → {"payment":"Cash only","shoe_hire":"¥330","note":"First visit: ¥1,320 registration, valid at both WESTROCK gyms"}
    - info_source: (empty) → "https://www.westrock-climbing.com/hours_price/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-12-30"
- line 3 `g-478f41fdba` — Correct outdated day pass price, and add visitor facts, from the gym's own site
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"mon":"10am–11pm","tue":"10am–11pm","wed":"10am–11pm","thu":"10am–11pm","fri":"10am–11pm","sat":"10am–9pm","sun":"10am–9pm"}
    - day_pass: "¥2,200 adult, ¥1,650 student" → "¥2,420 adult, ¥2,200 for 2 hours, ¥1,870 student"
    - visitor: (empty) → {"booking":"Not needed","payment":"Cash or PayPay","note":"First visit: ¥1,650 registration. Unstaffed 6am–10am and until 2am: only age 18+ with own shoes, after signing up with staff"}
    - info_source: (empty) → "https://www.d-b-c.jp/top/yokohama/price/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-12-30"
- line 4 `g-6419a4e7b5` — Correct outdated day pass price, and add visitor facts, from the gym's own site
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"mon":"2pm–10pm","tue":"2pm–10pm","wed":"2pm–10pm","thu":"2pm–10pm","fri":"2pm–10pm","sat":"9am–6pm","sun":"9am–6pm"}
    - day_pass: "¥2,300 men / ¥1,700 women and student (weekday rate)" → "¥2,400 men, ¥1,800 women and student"
    - visitor: (empty) → {"shoe_hire":"¥330","note":"First visit: ¥1,650 registration. Last entry one hour before closing"}
    - info_source: (empty) → "https://www.d-b-c.jp/top/kasukabe/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-12-30"
- line 5 `g-4847fac950` — Correct outdated opening hours and day pass price, and add visitor facts, from the gym's own site
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: {"fri":"10am–10pm","mon":"10am–10pm","sat":"10am–7pm","sun":"10am–7pm","thu":"10am–10pm","tue":"10am–10pm","wed":"10am–10pm"} → {"mon":"3pm–10pm","tue":"3pm–10pm","wed":"3pm–10pm","thu":"3pm–10pm","fri":"3pm–10pm","sat":"10am–7pm","sun":"10am–7pm"}
    - day_pass: "¥2,300 men / ¥1,700 women, student weekday; ¥2,400 / ¥1,800 weekend" → "¥2,400 men, ¥1,800 women and student"
    - visitor: (empty) → {"booking":"Not needed","shoe_hire":"¥330","note":"Hours are the staffed times; come then for a first visit. Climbers already registered with D.Bouldering can enter 24 hours"}
    - info_source: (empty) → "https://www.d-b-c.jp/top/tachikawa/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-12-30"
- line 6 `seed-449` — Correct outdated opening hours and day pass price, and add visitor facts, from the gym's own site
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: {"fri":"10:30am–10:30pm","mon":"Closed","sat":"10am–9pm","sun":"10am–9pm","thu":"10:30am–10:30pm","tue":"10:30am–10:30pm","wed":"10:30am–10:30pm"} → {"mon":"Closed","tue":"10:30am–10:30pm","wed":"10:30am–10:30pm","thu":"10:30am–10:30pm","fri":"10:30am–10:30pm","sat":"10am–8:30pm","sun":"10am–8:30pm"}
    - day_pass: "¥1,980 adult weekday, ¥2,310 weekend/holiday" → "¥2,090 adult weekday, ¥2,420 weekend/holiday; student ¥1,650 / ¥1,870"
    - visitor: (empty) → {"shoe_hire":"¥330","note":"First visit: ¥1,650 registration. If Monday is a holiday, closed on Tuesday instead"}
    - info_source: (empty) → "https://energy-climbing.co.jp/urawa/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-12-30"
- line 7 `seed-408` — Correct outdated opening hours, and add visitor facts, from the gym's own site
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: {"fri":"10am–11pm","mon":"10am–11pm","sat":"8am–11pm","sun":"8am–11pm","thu":"10am–11pm","tue":"10am–11pm","wed":"10am–11pm"} → {"mon":"24 hours","tue":"24 hours","wed":"24 hours","thu":"24 hours","fri":"24 hours","sat":"24 hours","sun":"24 hours"}
    - day_pass: confirmed, stays "¥2,200 adult, ¥1,650 student/senior"
    - visitor: (empty) → {"payment":"Cash, cards, QR and IC payments","shoe_hire":"¥330","note":"First visit: ¥550 registration, in staffed hours (weekdays 2pm–9pm, weekends 10am–9pm). Unstaffed times need prior sign-up"}
    - info_source: (empty) → "https://beta-climbing.com/price"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-12-30"
- line 8 `g-d4f4c087b5` — Correct outdated day pass price, and add visitor facts, from the gym's own site
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"mon":"7am–11pm","tue":"7am–11pm","wed":"7am–11pm","thu":"7am–11pm","fri":"7am–11pm","sat":"10am–9pm","sun":"10am–9pm"}
    - day_pass: "¥1,760–¥2,200 adult weekday, ¥1,980–¥2,420 weekend (door price by entry time)" → "First visit ¥2,980; then ¥1,870–¥2,200 weekday, ¥2,200–¥2,420 weekend (door price by entry time)"
    - visitor: (empty) → {"booking":"Book online before the first visit","payment":"Online in advance (cheaper) or at the desk","shoe_hire":"¥440"}
    - info_source: (empty) → "https://boulcom.jp/tokyo/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-12-30"

