# Import dry-run: 2027-01-01-check-dates-04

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

Index: 4086 known gyms (sha256 f6a92dff3f15…). Plan: 45108c1b2c6f…

## Updates to existing gyms (100)

- line 1 `g-fcab43fa8c` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-15
  - CORRECTS gym information (only while production holds exactly the old values):
    - day_pass: confirmed, stays "CHF 16 adult, CHF 13 student"
    - info_source: (empty) → "https://www.alphaboulder.ch/en/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 2 `g-fddd9062bb` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-16
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–10pm","mon":"10am–10pm","sat":"10am–10pm","sun":"10am–8pm","thu":"10am–10pm","tue":"10am–10pm","wed":"10am–10pm"}
    - day_pass: confirmed, stays "€11.30 adult, €8 weekdays 10am–5pm"
    - info_source: (empty) → "https://climbat.com/centro/zaragoza/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 3 `g-fec3a85643` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-9
  - CORRECTS gym information (only while production holds exactly the old values):
    - day_pass: confirmed, stays "700 ₽ adult weekdays 3pm-8pm, 800 ₽ weekends and holidays"
    - info_source: (empty) → "https://www.rock-climbing.ru/climbing-gym/schedule/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 4 `g-feec19078c` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-10
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9am–10pm","mon":"9am–10pm","sat":"9am–8pm","sun":"9am–8pm","thu":"9am–10pm","tue":"9am–10pm","wed":"9am–10pm"}
    - day_pass: confirmed, stays "190 kr adult, 135 kr adult weekdays before 4pm"
    - info_source: (empty) → "https://www.klattercentret.se/solna/engangsbesok/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 5 `seed-0` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-1
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–10pm","mon":"10am–10pm","sat":"8am–9pm","sun":"8am–9pm","thu":"10am–10pm","tue":"4pm–10pm","wed":"6am–10pm"}
    - info_source: (empty) → "https://9degrees.com.au/locations"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 6 `seed-1` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-1
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–10pm","mon":"10am–10pm","sat":"8am–10pm","sun":"8am–10pm","thu":"6am–10pm","tue":"6am–10pm","wed":"4pm–10pm"}
    - info_source: (empty) → "https://9degrees.com.au/locations"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 7 `seed-10` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-1
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"6am–10pm","mon":"6am–10pm","sat":"8am–8pm","sun":"8am–8pm","thu":"6am–10pm","tue":"6am–10pm","wed":"6am–10pm"}
    - info_source: (empty) → "https://www.climbfit.com.au/location/climbfit-kirrawee/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 8 `seed-100` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-13
  - CORRECTS gym information (only while production holds exactly the old values):
    - day_pass: confirmed, stays "$19.50 adult, $13 youth (10-17)"
    - info_source: (empty) → "https://steamboatclimbingcollective.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 9 `seed-1000` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-17
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–10pm","mon":"10am–10pm","sat":"10am–10pm","sun":"10am–10pm","thu":"10am–10pm","tue":"10am–10pm","wed":"10am–10pm"}
    - info_source: (empty) → "https://www.kletterzentrum-regensburg.de/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 10 `seed-1002` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-5
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"7am–11pm","mon":"10am–11pm","sat":"9am–10pm","sun":"9am–10pm","thu":"10am–11pm","tue":"7am–11pm","wed":"10am–11pm"}
    - day_pass: confirmed, stays "€14.90 adult, €12.90 reduced"
    - info_source: (empty) → "https://www.dersteinbock-nuernberg.de/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 11 `seed-1003` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-5
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9am–11pm","mon":"2pm–11pm","sat":"9am–10pm","sun":"9am–10pm","thu":"2pm–11pm","tue":"2pm–11pm","wed":"2pm–11pm"}
    - day_pass: confirmed, stays "€13.90 adult, €11.90 reduced"
    - info_source: (empty) → "https://www.dersteinbock-zirndorf.de/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 12 `seed-1004` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-5
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"3pm–10pm","mon":"Closed","sat":"10am–9pm","sun":"10am–9pm","thu":"3pm–10pm","tue":"3pm–10pm","wed":"3pm–10pm"}
    - day_pass: confirmed, stays "€11 adult, €9 reduced"
    - info_source: (empty) → "https://www.diegaemse.de/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 13 `seed-1005` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-6
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"2pm–10pm","mon":"2pm–10pm","sat":"10am–9pm","sun":"10am–9pm","thu":"10am–11pm","tue":"2pm–11pm","wed":"2pm–10pm"}
    - day_pass: confirmed, stays "€11.50 adult, €9.50 reduced"
    - info_source: (empty) → "https://www.dolomiti-boulderbox.de/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 14 `seed-1006` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-6
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9am–11:30pm","mon":"3pm–11:30pm","sat":"9am–11:30pm","sun":"8:15am–9:30pm","thu":"8:15am–11:30pm","tue":"8:15am–11:30pm","wed":"9am–11:30pm"}
    - day_pass: confirmed, stays "€14 adult, €12 reduced"
    - info_source: (empty) → "https://dynochrom.com/preise-und-oeffnungszeiten/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 15 `seed-1007` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-17
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–10pm","mon":"10am–10pm","sat":"11am–10pm","sun":"10am–10pm","thu":"10am–10pm","tue":"10am–10pm","wed":"10am–10pm"}
    - day_pass: confirmed, stays "€13 adult, €11.50 concession"
    - info_source: (empty) → "https://www.eifelblock.de/infometternich/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 16 `seed-1008` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-6
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"6am–11pm","mon":"6am–11pm","sat":"9am–11pm","sun":"9am–11pm","thu":"6am–11pm","tue":"6am–11pm","wed":"6am–11pm"}
    - day_pass: confirmed, stays "€15.50 adult, €12.90 reduced"
    - info_source: (empty) → "https://muenchen.einstein-boulder.com/preisezeiten/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 17 `seed-1009` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-17
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–11pm","mon":"10am–11pm","sat":"10am–10pm","sun":"10am–10pm","thu":"10am–11pm","tue":"10am–11pm","wed":"10am–11pm"}
    - day_pass: confirmed, stays "€15.50 adult, €12.90 concession"
    - info_source: (empty) → "https://ulm.einstein-boulder.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 18 `seed-101` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-13
  - CORRECTS gym information (only while production holds exactly the old values):
    - day_pass: confirmed, stays "$20 guest pass (with a member, or during volunteer hours Mon-Fri 6-8pm)"
    - info_source: (empty) → "https://www.summitclimbing.org/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 19 `seed-1010` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-17
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9am–11pm","mon":"3pm–11pm","sat":"9am–11pm","sun":"9am–11pm","thu":"9am–11pm","tue":"9am–11pm","wed":"9am–11pm"}
    - day_pass: confirmed, stays "€16 adult at the desk (€15 online), €13 reduced"
    - info_source: (empty) → "https://kassel.element-boulders.de/preise-oeffnungszeiten.html"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 20 `seed-1012` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-17
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"12pm–10pm","mon":"12pm–10pm","sat":"10am–9pm","sun":"10am–9pm","thu":"12pm–10pm","tue":"12pm–10pm","wed":"12pm–10pm"}
    - info_source: (empty) → "https://www.felshelden.de/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 21 `seed-1013` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-review-fills
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–10pm","mon":"10am–10pm","sat":"10am–10pm","sun":"10am–10pm","thu":"8am–10pm","tue":"8am–10pm","wed":"10am–10pm"}
    - day_pass: confirmed, stays "€16 adult climbing & bouldering, €14 concession, €9 kids/teens 6-17; bouldering only €11 adult"
    - info_source: (empty) → "https://felswerk-landau.de/preise-2026/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 22 `seed-1014` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-6
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–11pm","mon":"10am–11pm","sat":"9am–10pm","sun":"9am–10pm","thu":"10am–11pm","tue":"10am–11pm","wed":"10am–11pm"}
    - day_pass: confirmed, stays "€15.90 adult, €11.90 early bird (Mo-Fr before 4pm)"
    - info_source: (empty) → "https://www.flashh.de/oeffnungszeiten"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 23 `seed-1015` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-17
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"12pm–10pm","mon":"10am–10pm","sat":"10am–10pm","sun":"10am–10pm","thu":"10am–10pm","tue":"12pm–10pm","wed":"10am–10pm"}
    - day_pass: confirmed, stays "€15 adult, €11 concession"
    - info_source: (empty) → "https://www.flensbloc.de/zeiten-preise/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 24 `seed-1017` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-6
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"12pm–11pm","mon":"12pm–11pm","sat":"9am–9pm","sun":"9am–9pm","thu":"12pm–11pm","tue":"12pm–11pm","wed":"12pm–11pm"}
    - day_pass: confirmed, stays "€18 adult climbing (incl. bouldering), €11 bouldering"
    - info_source: (empty) → "https://www.griffwerk-klettern.de/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 25 `seed-1018` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-17
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–9pm","mon":"1pm–10pm","sat":"10am–9pm","sun":"10am–9pm","thu":"1pm–10pm","tue":"1pm–10pm","wed":"1pm–10pm"}
    - day_pass: confirmed, stays "€13 adult, €11 reduced"
    - info_source: (empty) → "https://grips-boulderhalle.de/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- … and 75 more (see plan.json)

