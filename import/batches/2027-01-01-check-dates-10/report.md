# Import dry-run: 2027-01-01-check-dates-10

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

Index: 4086 known gyms (sha256 f6a92dff3f15…). Plan: 1d988a92d6da…

## Updates to existing gyms (100)

- line 1 `seed-424` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-16
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"Closed","mon":"1pm–11pm","sat":"10am–8pm","sun":"10am–8pm","thu":"1pm–11pm","tue":"1pm–11pm","wed":"1pm–11pm"}
    - day_pass: confirmed, stays "¥2,100 adult, ¥1,650 high school/university student"
    - info_source: (empty) → "https://barehands.biz/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 2 `seed-426` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-16
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–10:30pm","mon":"10am–10:30pm","sat":"10am–9pm","sun":"10am–9pm","thu":"10am–10:30pm","tue":"10am–10:30pm","wed":"10am–10:30pm"}
    - day_pass: confirmed, stays "¥1,900 adult weekday, ¥2,200 weekends/holidays (all day)"
    - info_source: (empty) → "https://colorfulrock.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 3 `seed-427` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-16
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9am–10pm","mon":"9am–10pm","sat":"9am–9pm","sun":"9am–9pm","thu":"9am–10pm","tue":"9am–10pm","wed":"9am–10pm"}
    - day_pass: confirmed, stays "¥1,900 adult weekday, ¥2,300 weekends/holidays (free time)"
    - info_source: (empty) → "https://pinna2.com/sakae.html"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 4 `seed-43` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-1
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"4pm–10pm","mon":"4pm–10pm","sat":"11am–7pm","sun":"11am–7pm","thu":"4pm–10pm","tue":"4pm–10pm","wed":"4pm–10pm"}
    - info_source: (empty) → "https://cliffhanger.com.au/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 5 `seed-436` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-8
  - CORRECTS gym information (only while production holds exactly the old values):
    - day_pass: confirmed, stays "¥2,100 adult all-day, ¥1,800 for 120 min"
    - info_source: (empty) → "https://www.gravity-research.jp/shop/mintkobe/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 6 `seed-437` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-8
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–10:30pm","mon":"10am–10:30pm","sat":"6am–10:30pm","sun":"6am–9:30pm","thu":"10am–10:30pm","tue":"10am–10:30pm","wed":"10am–10:30pm"}
    - info_source: (empty) → "https://outdoorlab.happy-osekkai.com/wagomu"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 7 `seed-438` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-8
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–10pm","mon":"10am–10pm","sat":"10am–8pm","sun":"10am–8pm","thu":"10am–10pm","tue":"10am–10pm","wed":"10am–10pm"}
    - day_pass: confirmed, stays "¥2,400 adult, ¥2,000 student"
    - info_source: (empty) → "https://www.stonergym-sendai.jp/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 8 `seed-44` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-1
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"11am–10pm","mon":"6:30am–10pm","sat":"9am–9pm","sun":"9am–9pm","thu":"11am–10pm","tue":"11am–10pm","wed":"6:30am–10pm"}
    - info_source: (empty) → "https://www.rocket-climbing.com.au/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 9 `seed-440` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-8
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"2pm–10pm","mon":"2pm–10pm","sat":"10am–8pm","sun":"10am–6pm","thu":"2pm–10pm","tue":"2pm–10pm","wed":"Closed"}
    - day_pass: confirmed, stays "¥2,000 adult weekday, ¥2,500 weekends/holidays"
    - info_source: (empty) → "https://bolz-climb.com/price/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 10 `seed-445` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-16
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"1pm–10pm","mon":"Closed","sat":"10am–7pm","sun":"10am–5pm","thu":"1pm–10pm","tue":"1pm–10pm","wed":"1pm–10pm"}
    - info_source: (empty) → "https://climbinggympuregreen.jimdofree.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 11 `seed-448` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-16
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9am–9pm","mon":"9am–9pm","sat":"9am–9pm","sun":"9am–9pm","thu":"9am–9pm","tue":"Closed","wed":"9am–9pm"}
    - day_pass: confirmed, stays "¥240 adult/student per 2 hours, ¥130 child/senior (65+)"
    - info_source: (empty) → "https://www.ounoyama.jp/each-facility-guidance/budokan/educate-traning-hall/climbing-and-sumo-hall/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 12 `seed-45` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-5
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"6am–10pm","mon":"9am–10pm","sat":"8am–10pm","sun":"8am–10pm","thu":"9am–10pm","tue":"9am–10pm","wed":"6am–10pm"}
    - day_pass: confirmed, stays "A$26 adult, A$24 student"
    - info_source: (empty) → "https://www.9degrees.com.au/info"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 13 `seed-46` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-5
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"6am–10pm","mon":"6am–10pm","sat":"8am–8pm","sun":"8am–8pm","thu":"6am–10pm","tue":"6am–10pm","wed":"6am–10pm"}
    - day_pass: confirmed, stays "A$26 adult, A$24 student"
    - info_source: (empty) → "https://urbanclimb.com.au/locations/milton/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 14 `seed-462` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-4
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9am–11pm","mon":"9am–11pm","sat":"9am–9pm","sun":"9am–9pm","thu":"9am–11pm","tue":"9am–11pm","wed":"9am–11pm"}
    - day_pass: confirmed, stays "C$28 + tax"
    - info_source: (empty) → "https://boulderzclimbing.com/the-junction-toronto-location/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 15 `seed-463` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-4
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9am–11pm","mon":"9am–11pm","sat":"9am–10pm","sun":"9am–10pm","thu":"9am–11pm","tue":"9am–11pm","wed":"9am–11pm"}
    - day_pass: confirmed, stays "C$28 adult + HST, C$25 youth (22 and under)"
    - info_source: (empty) → "https://www.rockoasis.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 16 `seed-464` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-4
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–11pm","mon":"10am–11pm","sat":"10am–10pm","sun":"10am–10pm","thu":"7am–11pm","tue":"7am–11pm","wed":"10am–11pm"}
    - day_pass: confirmed, stays "C$28 adult, C$25 student/youth/senior"
    - info_source: (empty) → "https://basecampclimbing.ca/bloor/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 17 `seed-465` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-4
  - CORRECTS gym information (only while production holds exactly the old values):
    - day_pass: confirmed, stays "C$28 adult + HST, C$25 22 and under"
    - info_source: (empty) → "https://www.joerockheads.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 18 `seed-466` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-15
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"7am–11pm","mon":"12pm–11pm","sat":"10am–10pm","sun":"10am–10pm","thu":"7am–11pm","tue":"12pm–11pm","wed":"7am–11pm"}
    - day_pass: confirmed, stays "C$32 adult, C$24 student"
    - info_source: (empty) → "https://www.hiveclimbing.com/locations/vancouver-boulder"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 19 `seed-467` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-15
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"7am–11pm","mon":"7am–10pm","sat":"9am–11pm","sun":"9am–10pm","thu":"7am–11pm","tue":"7am–10pm","wed":"7am–10pm"}
    - day_pass: confirmed, stays "C$30.50 adult (19+), C$25 youth/student"
    - info_source: (empty) → "https://progressionbouldering.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 20 `seed-468` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-15
  - CORRECTS gym information (only while production holds exactly the old values):
    - day_pass: confirmed, stays "C$31 adult, C$23 youth (14-18)"
    - info_source: (empty) → "https://climbbase5.com/climb/memberships-passes/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 21 `seed-469` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-15
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9am–10pm","mon":"9am–11pm","sat":"10am–10pm","sun":"10am–10pm","thu":"2pm–11pm","tue":"9am–11pm","wed":"2pm–11pm"}
    - day_pass: confirmed, stays "C$32 adult, C$24 student"
    - info_source: (empty) → "https://www.hiveclimbing.com/locations/vancouver-heights"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 22 `seed-47` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-5
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"6am–10pm","mon":"6am–10pm","sat":"8am–8pm","sun":"8am–8pm","thu":"6am–10pm","tue":"6am–10pm","wed":"6am–10pm"}
    - day_pass: confirmed, stays "A$26 adult, A$24 student"
    - info_source: (empty) → "https://urbanclimb.com.au/locations/newstead/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 23 `seed-470` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-5
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–11pm","mon":"10am–11pm","sat":"9am–9pm","sun":"9am–9pm","thu":"10am–11pm","tue":"10am–11pm","wed":"10am–11pm"}
    - day_pass: confirmed, stays "C$19 adult, C$10 age 18 and under"
    - info_source: (empty) → "https://blocshop.com/chabanel/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 24 `seed-471` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-5
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"6:30am–11pm","mon":"6:30am–11pm","sat":"8:30am–10pm","sun":"8:30am–10pm","thu":"6:30am–11pm","tue":"6:30am–11pm","wed":"6:30am–11pm"}
    - day_pass: confirmed, stays "C$23.75 adult"
    - info_source: (empty) → "https://allezup.com/en/pointe_saint_charles/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 25 `seed-472` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-5
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"7am–11pm","mon":"7am–11pm","sat":"9am–9pm","sun":"9am–9pm","thu":"7am–11pm","tue":"7am–11pm","wed":"7am–11pm"}
    - day_pass: confirmed, stays "C$25.95 adult, C$19 child 2-12"
    - info_source: (empty) → "https://cafebloc.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- … and 75 more (see plan.json)

