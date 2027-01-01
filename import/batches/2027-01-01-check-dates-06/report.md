# Import dry-run: 2027-01-01-check-dates-06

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

Index: 4086 known gyms (sha256 81b98d38f0c4…). Plan: 393bea3b06c5…

## Updates to existing gyms (100)

- line 1 `seed-1306` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-9
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"8am–10:30pm","mon":"8am–10:30pm","sat":"9am–10pm","sun":"9am–10pm","thu":"8am–10:30pm","tue":"8am–10:30pm","wed":"8am–10:30pm"}
    - day_pass: confirmed, stays "45 zł adult (after 3pm and weekends), 33 zł Mon–Fri before 3pm"
    - info_source: (empty) → "https://obiekto.pl/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 2 `seed-1308` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-9
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"8am–11pm","mon":"8am–11pm","sat":"9am–10pm","sun":"9am–10pm","thu":"8am–11pm","tue":"8am–11pm","wed":"8am–11pm"}
    - day_pass: confirmed, stays "45 zł adult peak/weekend, 35 zł off-peak (Mon–Fri 8am–3pm)"
    - info_source: (empty) → "https://voltboulderownia.pl/warszawa/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 3 `seed-1309` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-9
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"8am–11pm","mon":"8am–11pm","sat":"8am–11pm","sun":"8am–11pm","thu":"8am–11pm","tue":"8am–11pm","wed":"8am–11pm"}
    - info_source: (empty) → "https://westbouldering.pl/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 4 `seed-131` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-14
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"8am–10pm","mon":"8am–10pm","sat":"8am–10pm","sun":"8am–10pm","thu":"8am–10pm","tue":"8am–10pm","wed":"8am–10pm"}
    - day_pass: confirmed, stays "$19 adult (24+), $17 young adult 16-23"
    - info_source: (empty) → "https://armadilloboulders.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 5 `seed-1310` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-9
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"8am–10:30pm","mon":"8am–10:30pm","sat":"9am–9pm","sun":"9am–9pm","thu":"8am–10:30pm","tue":"8am–10:30pm","wed":"8am–10:30pm"}
    - day_pass: confirmed, stays "45 zł adult, 35 zł Mon–Fri before 3pm"
    - info_source: (empty) → "https://wgore.eu/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 6 `seed-1311` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-9
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–10pm","mon":"10am–10:30pm","sat":"10am–10pm","sun":"10am–10pm","thu":"10am–10:30pm","tue":"10am–10:30pm","wed":"10am–10:30pm"}
    - day_pass: confirmed, stays "45 zł adult wall, 38 zł bouldering (Mon–Fri from 2pm, weekends); 30 zł Mon–Fri before 2pm"
    - info_source: (empty) → "https://centrumwspinaczkowe.pl/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 7 `seed-1312` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-9
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"7am–11pm","mon":"10am–11pm","sat":"10am–11pm","sun":"10am–11pm","thu":"10am–11pm","tue":"7am–11pm","wed":"10am–11pm"}
    - day_pass: confirmed, stays "45 zł adult (Mon–Fri from 2pm, weekends), 38 zł Mon–Fri before 2pm"
    - info_source: (empty) → "https://www.fpinka.pl/cennik,14,pl.html"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 8 `seed-1313` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-9
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"8am–10pm","mon":"3pm–10pm","sat":"10am–10pm","sun":"10am–10pm","thu":"3pm–10pm","tue":"3pm–10pm","wed":"8am–10pm"}
    - day_pass: confirmed, stays "45 zł adult (Mon–Fri from 3pm, weekends), 30 zł Mon–Fri before 3pm"
    - info_source: (empty) → "https://eiger.pl/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 9 `seed-1315` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-9
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"7am–11pm","mon":"7am–11pm","sat":"9am–11pm","sun":"9am–11pm","thu":"7am–11pm","tue":"7am–11pm","wed":"7am–11pm"}
    - day_pass: confirmed, stays "47 PLN adult, 42 PLN reduced; 42 PLN Mon–Fri before 3pm"
    - info_source: (empty) → "https://flowclimbingspace.pl/en/wroclaw-dlugosza-en/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 10 `seed-1316` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-9
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–11pm","mon":"10am–11pm","sat":"9am–10pm","sun":"9am–10pm","thu":"10am–11pm","tue":"10am–11pm","wed":"10am–11pm"}
    - day_pass: confirmed, stays "40 PLN adult (Mon–Fri from 3pm, weekends), 30 PLN Mon–Fri before 3pm"
    - info_source: (empty) → "https://groto.pl/wroclaw/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 11 `seed-1317` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-9
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9am–11pm","mon":"12pm–11pm","sat":"9am–10pm","sun":"9am–9pm","thu":"7am–11pm","tue":"7am–11pm","wed":"7am–11pm"}
    - day_pass: confirmed, stays "45 PLN adult (Mon–Fri from 3pm, weekends), 33 PLN Mon–Fri before 3pm"
    - info_source: (empty) → "https://lokal32.pl/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 12 `seed-1319` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-9
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9am–10pm","mon":"9am–10pm","sat":"9am–9pm","sun":"9am–9pm","thu":"9am–10pm","tue":"9am–10pm","wed":"9am–10pm"}
    - info_source: (empty) → "https://balickaboulder.myavatar.pl/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 13 `seed-132` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-14
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"8am–10pm","mon":"8am–10pm","sat":"8am–10pm","sun":"8am–10pm","thu":"8am–10pm","tue":"8am–10pm","wed":"8am–10pm"}
    - day_pass: confirmed, stays "$19 adult (24+), $17 young adult 16-23"
    - info_source: (empty) → "https://armadilloboulders.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 14 `seed-1320` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-9
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"7am–11pm","mon":"7am–11pm","sat":"9am–10pm","sun":"9am–10pm","thu":"7am–11pm","tue":"7am–11pm","wed":"7am–11pm"}
    - info_source: (empty) → "https://myavatar.pl/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 15 `seed-1321` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-9
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–11pm","mon":"3pm–11pm","sat":"9am–10pm","sun":"9am–10pm","thu":"10am–11pm","tue":"10am–11pm","wed":"10am–11pm"}
    - info_source: (empty) → "https://cubeboulder.com/boulderownia-w-krakowie-kontakt-cube-czyzyny/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 16 `seed-1322` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-9
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–11pm","mon":"10am–11pm","sat":"10am–10pm","sun":"10am–10pm","thu":"10am–11pm","tue":"10am–11pm","wed":"10am–11pm"}
    - day_pass: confirmed, stays "45 zł adult (Mon–Fri from 3pm, weekends), 40 zł Mon–Fri before 3pm"
    - info_source: (empty) → "https://cwf.pl/raclawicka-60/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 17 `seed-1323` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-9
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"7am–11pm","mon":"3pm–11pm","sat":"9am–11pm","sun":"9am–10pm","thu":"7am–11pm","tue":"7am–11pm","wed":"7am–11pm"}
    - info_source: (empty) → "https://hellomood.pl/kontakt-boulderownia-w-centrum-krakowa/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 18 `seed-1324` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-9
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"2pm–10pm","mon":"2pm–10pm","sat":"10am–7pm","sun":"10am–7pm","thu":"2pm–10pm","tue":"2pm–10pm","wed":"2pm–10pm"}
    - day_pass: confirmed, stays "40 zł adult (Mon–Fri from 3pm, weekends), 35 zł Mon–Fri before 3pm"
    - info_source: (empty) → "https://renisport.pl/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 19 `seed-1325` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-9
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–11pm","mon":"10am–11pm","sat":"9am–11pm","sun":"9am–10pm","thu":"10am–11pm","tue":"10am–11pm","wed":"10am–11pm"}
    - day_pass: confirmed, stays "45 zł adult peak, 40 zł off-peak"
    - info_source: (empty) → "https://slabbouldering.pl/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 20 `seed-1326` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-17
  - CORRECTS gym information (only while production holds exactly the old values):
    - day_pass: confirmed, stays "35 zł adult, 30 zł reduced (student/under 18)"
    - info_source: (empty) → "https://www.climbingspot.pl/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 21 `seed-1327` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-17
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"8am–10:30pm","mon":"8am–10:30pm","sat":"8am–10:30pm","sun":"8am–10:30pm","thu":"8am–10:30pm","tue":"8am–10:30pm","wed":"8am–10:30pm"}
    - day_pass: confirmed, stays "40 zł adult, 35 zł reduced (student/under 18)"
    - info_source: (empty) → "https://www.climbingspot.pl/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 22 `seed-1328` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-17
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9am–10:30pm","mon":"7am–10:30pm","sat":"9am–10pm","sun":"9am–10pm","thu":"9am–10:30pm","tue":"7am–10:30pm","wed":"7am–10:30pm"}
    - day_pass: confirmed, stays "45 zł adult, 38 zł reduced (30 zł Mon-Fri before 3pm)"
    - info_source: (empty) → "https://groto.pl/poznan/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 23 `seed-1329` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-17
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"8am–10:30pm","mon":"8am–10:30pm","sat":"8am–10:30pm","sun":"8am–10:30pm","thu":"8am–10:30pm","tue":"8am–10:30pm","wed":"8am–10:30pm"}
    - day_pass: confirmed, stays "45 zł adult, 38 zł reduced (30 zł Mon-Fri before 3pm)"
    - info_source: (empty) → "https://karmaclimb.pl/debiec/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 24 `seed-133` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-14
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"8am–10pm","mon":"8am–10pm","sat":"8am–10pm","sun":"8am–10pm","thu":"8am–10pm","tue":"8am–10pm","wed":"8am–10pm"}
    - day_pass: confirmed, stays "$19 adult (24+), $17 young adult 16-23"
    - info_source: (empty) → "https://armadilloboulders.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 25 `seed-1330` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-17
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9am–11pm","mon":"9am–11pm","sat":"8am–11pm","sun":"8am–11pm","thu":"9am–11pm","tue":"9am–11pm","wed":"9am–11pm"}
    - day_pass: confirmed, stays "38 zł adult bouldering, 44 zł adult rope climbing (reduced 35 / 39 zł)"
    - info_source: (empty) → "https://blokline.pl/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- … and 75 more (see plan.json)

