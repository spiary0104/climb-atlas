# Import dry-run: 2027-01-01-check-dates-01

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

Index: 4086 known gyms (sha256 81b98d38f0c4…). Plan: 9c78bb4f1672…

## Updates to existing gyms (100)

- line 1 `g-001304292f` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-5
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"12pm–10pm","mon":"12pm–10pm","sat":"10am–10pm","sun":"10am–10pm","thu":"12pm–10pm","tue":"12pm–10pm","wed":"10am–10pm"}
    - day_pass: confirmed, stays "€13.90 adult, €12.90 reduced"
    - info_source: (empty) → "https://www.neoliet.de/boulderbar/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 2 `g-028ee01351` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-4
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"11am–11pm","mon":"11am–11pm","sat":"9am–8pm","sun":"9am–8pm","thu":"11am–11pm","tue":"11am–11pm","wed":"7:30am–11pm"}
    - day_pass: confirmed, stays "CHF 38.10 adult off-peak, CHF 43.70 evening/Sun; bouldering only CHF 25.40/31.90"
    - info_source: (empty) → "https://www.kletterzentrum.com/standorte/waedenswil/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 3 `g-037048230e` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-14
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9am–11pm","mon":"9am–11pm","sat":"9am–11pm","sun":"9am–11pm","thu":"9am–11pm","tue":"9am–11pm","wed":"9am–11pm"}
    - day_pass: confirmed, stays "€16 adult (single entry, on site)"
    - info_source: (empty) → "https://arkose.com/en/tours"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 4 `g-0380c20ac0` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-10
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"12pm–8pm","mon":"12pm–9pm","sat":"10am–5pm","sun":"10am–5pm","thu":"12pm–9pm","tue":"12pm–9pm","wed":"12pm–9pm"}
    - day_pass: confirmed, stays "150 kr adult, 90 kr youth (16 and under)"
    - info_source: (empty) → "https://kungsbackaklattercenter.se/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 5 `g-03977c72a2` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-5
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"7am–10pm","mon":"7am–10pm","sat":"9am–10pm","sun":"9am–10pm","thu":"7am–10pm","tue":"7am–10pm","wed":"7am–10pm"}
    - day_pass: confirmed, stays "€13.50 adult, €11 reduced"
    - info_source: (empty) → "https://boulderklub.de/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 6 `g-03b424f0bf` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-16
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"7am–10pm","mon":"7am–10pm","sat":"10am–8pm","sun":"10am–8pm","thu":"7am–10pm","tue":"7am–10pm","wed":"7am–10pm"}
    - day_pass: confirmed, stays "199 kr adult peak, 159 kr off-peak"
    - info_source: (empty) → "https://betaboulders.se/malmo/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 7 `g-042e11766f` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-9
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"8am–11:30pm","mon":"8am–11:30pm","sat":"9am–10:30pm","sun":"9am–10:30pm","thu":"3pm–11:30pm","tue":"3pm–11:30pm","wed":"8am–11:30pm"}
    - info_source: (empty) → "https://climbin.ru/kontakty"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 8 `g-04a7320e40` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-5
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"8am–11pm","mon":"10am–11pm","sat":"9am–7pm","sun":"9am–7pm","thu":"10am–11pm","tue":"10am–11pm","wed":"8am–11pm"}
    - day_pass: confirmed, stays "CHF 27 adult day ticket, CHF 22 reduced"
    - info_source: (empty) → "https://obloc.ch/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 9 `g-067ede39c1` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-4
  - CORRECTS gym information (only while production holds exactly the old values):
    - day_pass: confirmed, stays "CHF 15 adult, CHF 10 child/youth (public entry Tue 6-10pm only)"
    - info_source: (empty) → "https://www.quergang.ch/abospreise"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 10 `g-0703ea4135` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-15
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9am–11pm","mon":"9am–11pm","sat":"9am–9pm","sun":"9am–9pm","thu":"9am–11pm","tue":"9am–11pm","wed":"9am–11pm"}
    - day_pass: confirmed, stays "€16 adult"
    - info_source: (empty) → "https://arkose.com/niort"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 11 `g-07480139ca` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-4
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"11:30am–10:30pm","mon":"11:30am–10:30pm","sat":"10am–8pm","sun":"10am–8pm","thu":"11:30am–10:30pm","tue":"11:30am–10:30pm","wed":"11:30am–10:30pm"}
    - day_pass: confirmed, stays "CHF 25 adult, CHF 21 adult early bird (Mon-Fri before 3pm)"
    - info_source: (empty) → "https://www.boulderlounge.ch/schlieren/zeiten/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 12 `g-08aaf7046f` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-6
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9:30am–10pm","mon":"9:30am–10pm","sat":"10am–8pm","sun":"10am–8pm","thu":"9:30am–10pm","tue":"9:30am–10pm","wed":"9:30am–10pm"}
    - info_source: (empty) → "https://kimeraclimbingbcn.com/en/rates/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 13 `g-091a08a77f` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-9
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"8am–12am","mon":"8am–12am","sat":"9am–12am","sun":"9am–12am","thu":"8am–12am","tue":"8am–12am","wed":"8am–12am"}
    - day_pass: confirmed, stays "1200 ₽ adult, 600 ₽ off-peak (weekdays before 4pm, weekends from 7pm)"
    - info_source: (empty) → "https://tengus.ru/climbing_walls"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 14 `g-09b76c2974` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-16
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"11am–9pm","mon":"11am–10pm","sat":"12pm–7pm","sun":"12pm–7pm","thu":"11am–10pm","tue":"11am–10pm","wed":"11am–10pm"}
    - day_pass: confirmed, stays "150 kr adult, 120 kr student"
    - info_source: (empty) → "https://www.klattervigoren.se/oppettider"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 15 `g-0a211b9124` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-8
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9am–5pm","mon":"7am–11pm","sat":"12pm–10pm","sun":"7am–11pm","thu":"7am–11pm","tue":"7am–11pm","wed":"3pm–11pm"}
    - day_pass: confirmed, stays "₪65 daily entry"
    - info_source: (empty) → "https://vking.co.il/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 16 `g-0a49bf9b5c` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-15
  - CORRECTS gym information (only while production holds exactly the old values):
    - day_pass: confirmed, stays "CHF 10 adult, CHF 8 student/apprentice"
    - info_source: (empty) → "https://www.bouldergate.ch/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 17 `g-0afab3b30c` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-5
  - CORRECTS gym information (only while production holds exactly the old values):
    - day_pass: confirmed, stays "100 Kč (under 15: 65 Kč)"
    - info_source: (empty) → "https://www.bouldervsiti.cz/en/cenik/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 18 `g-0bf1f11379` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-review-new-gym-info
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10:30am–10pm","mon":"10:30am–10pm","sat":"9am–6pm","sun":"9am–6pm","thu":"10:30am–10pm","tue":"10:30am–10pm","wed":"10:30am–10pm"}
    - day_pass: confirmed, stays "£15 adult (all day), £12.50 concession, £10 junior (under 18)"
    - info_source: (empty) → "https://www.rockstarclimbing.co.uk/contact-us"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 19 `g-0c73418922` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-14
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"11am–11pm","mon":"11am–11pm","sat":"9am–9pm","sun":"9am–9pm","thu":"11am–11pm","tue":"11am–11pm","wed":"11am–11pm"}
    - day_pass: confirmed, stays "€16 adult, €14 reduced"
    - info_source: (empty) → "https://brest.vertical-art.fr/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 20 `g-0e3863a1a0` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-14
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–11pm","mon":"10am–11pm","sat":"9am–8pm","sun":"9am–8pm","thu":"10am–11pm","tue":"10am–11pm","wed":"10am–11pm"}
    - day_pass: confirmed, stays "€15 adult, €13 reduced"
    - info_source: (empty) → "https://saint-etienne.climb-up.fr/tarifs-escalade/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 21 `g-102dc060a3` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-15
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10:30am–10pm","mon":"10:30am–10pm","sat":"9am–8pm","sun":"9am–8pm","thu":"10:30am–10pm","tue":"10:30am–10pm","wed":"10:30am–10pm"}
    - day_pass: confirmed, stays "€17 adult, €15 reduced"
    - info_source: (empty) → "https://www.blockout.fr/reims/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 22 `g-104902e680` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-5
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9am–10:30pm","mon":"9am–10:30pm","sat":"9am–8pm","sun":"9am–8pm","thu":"9am–10:30pm","tue":"9am–10:30pm","wed":"9am–10:30pm"}
    - day_pass: confirmed, stays "CHF 16 adult, CHF 14 student"
    - info_source: (empty) → "https://lecube.ch/horaires-tarifs/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 23 `g-1051fd5339` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-16
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"1pm–10pm","mon":"Closed","sat":"10am–6pm","sun":"10am–6pm","thu":"5pm–10pm","tue":"1pm–10pm","wed":"1pm–10pm"}
    - day_pass: confirmed, stays "¥2,200 adult, ¥2,000 student (all day, same weekday/weekend)"
    - info_source: (empty) → "https://www.d-b-c.jp/top/kumamoto-oyama/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 24 `g-127b24e5bd` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-16
  - CORRECTS gym information (only while production holds exactly the old values):
    - day_pass: confirmed, stays "€8 single entry (afternoon/weekend), €6 morning"
    - info_source: (empty) → "https://tokyowall.es/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 25 `g-1281064e8f` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-4
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–10pm","mon":"10am–10pm","sat":"9am–8pm","sun":"9am–8pm","thu":"7:30am–10pm","tue":"10am–10pm","wed":"10am–10pm"}
    - day_pass: confirmed, stays "CHF 38.10 adult off-peak, CHF 43.70 evening/Sun; bouldering only CHF 25.40/31.90"
    - info_source: (empty) → "https://www.kletterzentrum.com/standorte/greifensee/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- … and 75 more (see plan.json)

