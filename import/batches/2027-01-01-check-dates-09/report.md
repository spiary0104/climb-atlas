# Import dry-run: 2027-01-01-check-dates-09

**Result: READY for review/import** — this report is a dry-run; nothing was written anywhere except this batch directory.

| What would happen | Records |
|---|---:|
| Insert as NEW gyms | 0 |
| Update existing gyms (explicit update records) | 100 |
| Already exist — no action (identical content: 0; content differs, NOT applied: 0) | 0 |
| Probable duplicates — need a human decision | 0 |
| Invalid — rejected | 0 |
| Rejected by a human decision | 0 |
| **Total records in batch** | 100 |

Index: 4086 known gyms (sha256 81b98d38f0c4…). Plan: c9cbc2bddd4c…

## Updates to existing gyms (100)

- line 1 `seed-316` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-13
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–9pm","mon":"10am–9pm","sat":"10am–6pm","sun":"10am–6pm","thu":"10am–9pm","tue":"10am–9pm","wed":"10am–9pm"}
    - info_source: (empty) → "https://www.agilityboulders.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 2 `seed-318` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-2
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"2pm–9pm","mon":"2pm–9pm","sat":"11am–6pm","sun":"11am–6pm","thu":"2pm–9pm","tue":"2pm–9pm","wed":"2pm–9pm"}
    - info_source: (empty) → "https://www.climbasylum.com/contact"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 3 `seed-319` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-1
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"11am–10pm","mon":"11am–10pm","sat":"10am–7pm","sun":"10am–7pm","thu":"11am–10pm","tue":"11am–10pm","wed":"11am–10pm"}
    - info_source: (empty) → "https://www.benchmarkclimbing.com/locations"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 4 `seed-320` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-1
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"7am–10pm","mon":"7am–10pm","sat":"10am–7pm","sun":"10am–7pm","thu":"7am–10pm","tue":"7am–10pm","wed":"7am–10pm"}
    - info_source: (empty) → "https://www.benchmarkclimbing.com/locations"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 5 `seed-321` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-13
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–10pm","mon":"10am–10pm","sat":"10am–10pm","sun":"10am–10pm","thu":"10am–10pm","tue":"10am–10pm","wed":"10am–10pm"}
    - day_pass: confirmed, stays "$25 adult"
    - info_source: (empty) → "https://bluegraniteclimbing.com/rates/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 6 `seed-322` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-1
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"11am–10pm","mon":"11am–10pm","sat":"10am–8pm","sun":"10am–6pm","thu":"11am–10pm","tue":"11am–10pm","wed":"11am–10pm"}
    - info_source: (empty) → "https://to.boulderdashclimbing.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 7 `seed-323` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-1
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"11am–10pm","mon":"11am–10pm","sat":"10am–8pm","sun":"10am–6pm","thu":"11am–10pm","tue":"11am–10pm","wed":"11am–10pm"}
    - info_source: (empty) → "https://sfv.boulderdashclimbing.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 8 `seed-324` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-13
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"11am–10pm","mon":"11am–10pm","sat":"10am–8pm","sun":"10am–6pm","thu":"11am–10pm","tue":"11am–10pm","wed":"11am–10pm"}
    - day_pass: confirmed, stays "$25 adult, $20 youth (15 and under)"
    - info_source: (empty) → "https://v.boulderdashclimbing.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 9 `seed-325` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-1
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"12pm–10pm","mon":"12pm–10pm","sat":"8:45am–7:30pm","sun":"8:45am–7:30pm","thu":"12pm–10pm","tue":"12pm–10pm","wed":"12pm–10pm"}
    - info_source: (empty) → "https://www.bridgesrockgym.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 10 `seed-327` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-1
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"6:30am–10pm","mon":"6:30am–10pm","sat":"9am–7pm","sun":"9am–7pm","thu":"6:30am–10pm","tue":"6:30am–10pm","wed":"6:30am–10pm"}
    - info_source: (empty) → "https://touchstoneclimbing.com/class-5/location-hours/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 11 `seed-328` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-1
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"6:30am–10pm","mon":"6:30am–10pm","sat":"8am–7pm","sun":"8am–7pm","thu":"6:30am–10pm","tue":"6:30am–10pm","wed":"6:30am–10pm"}
    - info_source: (empty) → "https://touchstoneclimbing.com/cliffs-of-id/location-hours/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 12 `seed-329` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-13
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"6am–10pm","mon":"6am–10pm","sat":"9am–6pm","sun":"9am–6pm","thu":"6am–10pm","tue":"6am–10pm","wed":"6am–10pm"}
    - day_pass: confirmed, stays "$35 adult (after 3pm), $30 before 3pm Mon-Fri"
    - info_source: (empty) → "https://touchstoneclimbing.com/diablorock/contact-us/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 13 `seed-33` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-1
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"6am–10pm","mon":"6am–10pm","sat":"9am–9pm","sun":"9am–9pm","thu":"10am–10pm","tue":"10am–10pm","wed":"6am–10pm"}
    - info_source: (empty) → "https://mlb.blochaus.com.au/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 14 `seed-330` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-1
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"7am–10pm","mon":"7am–10pm","sat":"10am–7pm","sun":"10am–7pm","thu":"7am–11pm","tue":"7am–11pm","wed":"7am–10pm"}
    - info_source: (empty) → "https://touchstoneclimbing.com/dogpatch-boulders/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 15 `seed-331` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-13
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9am–9pm","mon":"9am–9pm","sat":"9am–9pm","sun":"9am–9pm","thu":"9am–9pm","tue":"9am–9pm","wed":"9am–9pm"}
    - day_pass: confirmed, stays "$15 adult, $12 child (12 and under)"
    - info_source: (empty) → "https://climbfarnorth.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 16 `seed-332` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-13
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"8am–10pm","mon":"8am–10pm","sat":"8am–7pm","sun":"8am–7pm","thu":"6am–10pm","tue":"6am–10pm","wed":"8am–10pm"}
    - day_pass: confirmed, stays "$30 adult, $25 youth (17 and under)"
    - info_source: (empty) → "https://www.flowstoneclimbing.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 17 `seed-333` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-2
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–10pm","mon":"10am–10pm","sat":"10am–9pm","sun":"10am–9pm","thu":"10am–10pm","tue":"10am–10pm","wed":"10am–10pm"}
    - info_source: (empty) → "https://fluxtrainingcenter.com/contact/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 18 `seed-334` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-13
  - CORRECTS gym information (only while production holds exactly the old values):
    - day_pass: confirmed, stays "$22 adult, $19 student/service/youth/senior"
    - info_source: (empty) → "https://www.goldcrushclimbing.com/rates"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 19 `seed-335` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-13
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"11am–10pm","mon":"11am–10pm","sat":"11am–10pm","sun":"12pm–5pm","thu":"11am–10pm","tue":"11am–10pm","wed":"11am–10pm"}
    - day_pass: confirmed, stays "$25 adult, $22 youth/young adult (21 and under)"
    - info_source: (empty) → "https://www.granitearch.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 20 `seed-336` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-1
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9am–10pm","mon":"9am–10pm","sat":"9am–8pm","sun":"9am–8pm","thu":"9am–10pm","tue":"9am–10pm","wed":"9am–10pm"}
    - info_source: (empty) → "https://gravityvault.com/locations/marin-county-ca/hours"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 21 `seed-337` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-1
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"6am–10pm","mon":"6am–10pm","sat":"9am–4pm","sun":"9am–4pm","thu":"6am–10pm","tue":"6am–10pm","wed":"6am–10pm"}
    - info_source: (empty) → "https://touchstoneclimbing.com/gwpower-co/location-hours/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 22 `seed-338` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-2
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"7am–10pm","mon":"7am–10pm","sat":"9am–7pm","sun":"9am–7pm","thu":"7am–10pm","tue":"7am–10pm","wed":"7am–10pm"}
    - info_source: (empty) → "https://www.grottoclimbing.com/contact"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 23 `seed-339` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-13
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–9pm","mon":"10am–10pm","sat":"10am–8pm","sun":"10am–8pm","thu":"10am–10pm","tue":"10am–10pm","wed":"10am–10pm"}
    - info_source: (empty) → "https://climbhangar18.com/east-riverside/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 24 `seed-340` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-13
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–9pm","mon":"10am–10pm","sat":"10am–8pm","sun":"10am–8pm","thu":"10am–10pm","tue":"10am–10pm","wed":"10am–10pm"}
    - info_source: (empty) → "https://climbhangar18.com/high-desert/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 25 `seed-341` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-1
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–9pm","mon":"10am–10pm","sat":"10am–8pm","sun":"10am–8pm","thu":"10am–10pm","tue":"10am–10pm","wed":"10am–10pm"}
    - info_source: (empty) → "https://climbhangar18.com/long-beach/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- … and 75 more (see plan.json)

