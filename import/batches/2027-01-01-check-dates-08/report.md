# Import dry-run: 2027-01-01-check-dates-08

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

Index: 4086 known gyms (sha256 81b98d38f0c4…). Plan: 03719f5105ae…

## Updates to existing gyms (100)

- line 1 `seed-204` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-13
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"6am–10pm","mon":"6am–10pm","sat":"8am–8pm","sun":"8am–8pm","thu":"9am–10pm","tue":"9am–10pm","wed":"6am–10pm"}
    - info_source: (empty) → "https://centralrockgym.com/troy/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 2 `seed-205` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-13
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"6am–10pm","mon":"9am–10pm","sat":"9am–7pm","sun":"9am–7pm","thu":"9am–10pm","tue":"9am–10pm","wed":"6am–10pm"}
    - info_source: (empty) → "https://centralrockgym.com/syracuse/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 3 `seed-208` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-1
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"7am–10pm","mon":"7am–10pm","sat":"10am–8pm","sun":"10am–8pm","thu":"7am–10pm","tue":"7am–10pm","wed":"7am–10pm"}
    - info_source: (empty) → "https://www.gp-81.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 4 `seed-209` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-13
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9am–10pm","mon":"6am–10pm","sat":"10am–8pm","sun":"10am–8pm","thu":"9am–10pm","tue":"9am–10pm","wed":"6am–10pm"}
    - day_pass: confirmed, stays "$24 adult"
    - info_source: (empty) → "https://hudsonboulders.com/rates/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 5 `seed-21` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-16
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–9pm","mon":"10am–9pm","sat":"9am–6pm","sun":"9am–5pm","thu":"10am–9pm","tue":"10am–9pm","wed":"10am–9pm"}
    - day_pass: confirmed, stays "A$28.50 adult, A$23.50 child (under 12)"
    - info_source: (empty) → "https://hangdog.com.au/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 6 `seed-211` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-13
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"4pm–9pm","mon":"4pm–9pm","sat":"10am–6pm","sun":"10am–6pm","thu":"4pm–9pm","tue":"4pm–9pm","wed":"4pm–9pm"}
    - info_source: (empty) → "https://www.rocksportny.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 7 `seed-212` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-1
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"8am–10pm","mon":"8am–10pm","sat":"9am–10pm","sun":"9am–10pm","thu":"8am–10pm","tue":"8am–10pm","wed":"8am–10pm"}
    - info_source: (empty) → "https://bushwick.metrorock.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 8 `seed-213` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-1
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"7am–11pm","mon":"7am–11pm","sat":"9am–10pm","sun":"9am–10pm","thu":"7am–11pm","tue":"7am–11pm","wed":"7am–11pm"}
    - info_source: (empty) → "https://movementgyms.com/gowanus"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 9 `seed-214` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-1
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"7am–10pm","mon":"7am–10pm","sat":"9am–9pm","sun":"9am–9pm","thu":"7am–10pm","tue":"7am–10pm","wed":"7am–10pm"}
    - info_source: (empty) → "https://movementgyms.com/harlem"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 10 `seed-215` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-1
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–10pm","mon":"10am–10pm","sat":"9am–8pm","sun":"9am–6pm","thu":"10am–10pm","tue":"10am–10pm","wed":"10am–10pm"}
    - info_source: (empty) → "https://movementgyms.com/valhalla"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 11 `seed-216` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-13
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–10pm","mon":"10am–10pm","sat":"10am–9pm","sun":"10am–7pm","thu":"10am–10pm","tue":"10am–10pm","wed":"10am–10pm"}
    - day_pass: confirmed, stays "$21 adult, $19 discounted (22 and under, 65+, teachers etc.)"
    - info_source: (empty) → "https://www.mustangsbouldering.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 12 `seed-217` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-13
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9am–11pm","mon":"9am–10pm","sat":"9am–9pm","sun":"9am–7pm","thu":"11am–10pm","tue":"11am–10pm","wed":"9am–10pm"}
    - day_pass: confirmed, stays "$20 adult (23+), $17 college/military/youth/senior"
    - info_source: (empty) → "https://www.rocventuresclimbing.com/about"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 13 `seed-218` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-1
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"8am–11pm","mon":"8am–11pm","sat":"9am–10pm","sun":"9am–10pm","thu":"8am–11pm","tue":"8am–11pm","wed":"8am–11pm"}
    - info_source: (empty) → "https://www.vitalclimbinggym.com/wh-ues"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 14 `seed-220` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-13
  - CORRECTS gym information (only while production holds exactly the old values):
    - day_pass: confirmed, stays "$18 day pass"
    - info_source: (empty) → "https://www.tablerockbouldering.com/pricing"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 15 `seed-222` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-13
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–10pm","mon":"10am–10pm","sat":"9am–9pm","sun":"1pm–7pm","thu":"10am–10pm","tue":"10am–10pm","wed":"10am–10pm"}
    - day_pass: confirmed, stays "$20 adult (two-hour pass)"
    - info_source: (empty) → "https://theedgehalfmoon.com/hours-rates/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 16 `seed-223` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-13
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9am–10pm","mon":"9am–10pm","sat":"9am–8pm","sun":"9am–8pm","thu":"9am–10pm","tue":"9am–10pm","wed":"9am–10pm"}
    - day_pass: confirmed, stays "$28 adult, $25 youth (20 & under)"
    - info_source: (empty) → "https://gravityvault.com/locations/melville-ny"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 17 `seed-224` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-13
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9am–10pm","mon":"9am–10pm","sat":"9am–8pm","sun":"9am–8pm","thu":"9am–10pm","tue":"9am–10pm","wed":"9am–10pm"}
    - day_pass: confirmed, stays "$28 adult, $25 youth (20 & under), $14 senior 70+"
    - info_source: (empty) → "https://gravityvault.com/locations/poughkeepsie-ny"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 18 `seed-225` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-13
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"12pm–9pm","mon":"12pm–9pm","sat":"10am–9pm","sun":"10am–9pm","thu":"12pm–9pm","tue":"12pm–9pm","wed":"12pm–9pm"}
    - day_pass: confirmed, stays "$24 adult (3pm–10pm), $18 youth / early bird (12pm–3pm Mon–Fri)"
    - info_source: (empty) → "https://thepadclimbing.org/binghamton/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 19 `seed-226` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-1
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9:30am–10pm","mon":"9:30am–10pm","sat":"9:30am–8pm","sun":"9:30am–8pm","thu":"9:30am–10pm","tue":"9:30am–10pm","wed":"9:30am–10pm"}
    - info_source: (empty) → "https://pinebrookfitness.com/the-rock-club/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 20 `seed-229` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-1
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"8am–10pm","mon":"8am–11pm","sat":"9am–10pm","sun":"9am–10pm","thu":"8am–11pm","tue":"8am–11pm","wed":"8am–11pm"}
    - info_source: (empty) → "https://www.vitalclimbinggym.com/brooklyn"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 21 `seed-23` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-16
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"12pm–10pm","mon":"12pm–10pm","sat":"9am–6pm","sun":"9am–6pm","thu":"6:30am–10pm","tue":"12pm–10pm","wed":"12pm–10pm"}
    - day_pass: confirmed, stays "A$24 adult, A$21 concession"
    - info_source: (empty) → "https://pulseclimbing.com.au/locations/warners-bay/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 22 `seed-230` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-1
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"8am–10pm","mon":"8am–11pm","sat":"9am–10pm","sun":"9am–10pm","thu":"8am–11pm","tue":"8am–11pm","wed":"8am–11pm"}
    - info_source: (empty) → "https://www.vitalclimbinggym.com/lower-east-side"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 23 `seed-231` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-1
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–8pm","mon":"11am–10pm","sat":"10am–8pm","sun":"10am–8pm","thu":"11am–10pm","tue":"11am–10pm","wed":"11am–10pm"}
    - info_source: (empty) → "https://www.vitalclimbinggym.com/wh-ues"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 24 `seed-232` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-13
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"4pm–11pm","mon":"4pm–11pm","sat":"10am–10pm","sun":"10am–8pm","thu":"11am–11pm","tue":"11am–11pm","wed":"4pm–11pm"}
    - day_pass: confirmed, stays "$25 adult, $20 youth/senior 55+/military"
    - info_source: (empty) → "https://www.niagaraclimbingcenter.com/day-pricing"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 25 `seed-233` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-13
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–10pm","mon":"10am–10pm","sat":"9am–9pm","sun":"9am–9pm","thu":"7:30am–10pm","tue":"7:30am–10pm","wed":"10am–10pm"}
    - day_pass: confirmed, stays "$20 adult, $15 ages 5-11, $10 ages 4 and under"
    - info_source: (empty) → "https://www.refugeclimbing.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- … and 75 more (see plan.json)

