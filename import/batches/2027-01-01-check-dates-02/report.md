# Import dry-run: 2027-01-01-check-dates-02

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

Index: 4086 known gyms (sha256 f6a92dff3f15…). Plan: b2da80d6a763…

## Updates to existing gyms (100)

- line 1 `g-52e5ee5e4f` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-5
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"2pm–11pm","mon":"2pm–11pm","sat":"10am–10pm","sun":"10am–10pm","thu":"10am–11pm","tue":"10am–11pm","wed":"2pm–11pm"}
    - day_pass: confirmed, stays "€17.50 adult (non-member), €14 reduced; bouldering only €10.50"
    - info_source: (empty) → "https://www.wupperwaende.de/oeffnungszeiten-und-preise"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 2 `g-52f004dcce` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-5
  - CORRECTS gym information (only while production holds exactly the old values):
    - day_pass: confirmed, stays "CHF 20 adult, CHF 18 student/AVS"
    - info_source: (empty) → "https://totem.ch/meyrin"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 3 `g-52f135b4e4` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-6
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"7am–12am","mon":"7am–12am","sat":"8am–12am","sun":"8am–12am","thu":"7am–12am","tue":"7am–12am","wed":"7am–12am"}
    - day_pass: confirmed, stays "€18 adult (single entry)"
    - info_source: (empty) → "https://arkose.com/en/montreuil"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 4 `g-54c13827ff` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-5
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–10pm","mon":"10am–10pm","sat":"9am–8pm","sun":"9am–8pm","thu":"10am–10pm","tue":"10am–10pm","wed":"10am–10pm"}
    - day_pass: confirmed, stays "CHF 14 adult bouldering (CHF 12 student), CHF 24 adult climbing"
    - info_source: (empty) → "https://www.klettern-bern.ch/home/infos"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 5 `g-5661495368` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-10
  - CORRECTS gym information (only while production holds exactly the old values):
    - day_pass: confirmed, stays "150 kr adult, 110 kr junior 13-17"
    - info_source: (empty) → "https://www.klattercentret.se/partille/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 6 `g-5668571748` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-15
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"11:30am–10:30pm","mon":"11:30am–10:30pm","sat":"9:30am–6pm","sun":"9:30am–6pm","thu":"11:30am–10:30pm","tue":"11:30am–10:30pm","wed":"9am–10:30pm"}
    - day_pass: confirmed, stays "CHF 22 adult, CHF 16.50 senior/youth/student"
    - info_source: (empty) → "https://sparta-bouldering.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 7 `g-5719e87fca` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-15
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9am–10pm","mon":"9am–10pm","sat":"9am–8pm","sun":"9am–8pm","thu":"9am–10pm","tue":"9am–10pm","wed":"9am–10pm"}
    - day_pass: confirmed, stays "CHF 24 adult (routes + bouldering), CHF 18 adult bouldering only"
    - info_source: (empty) → "https://lentrepot.ch/infos-pratiques/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 8 `g-57dfe1efab` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-17
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–11pm","mon":"10am–11pm","sat":"10am–11pm","sun":"10am–11pm","thu":"10am–11pm","tue":"10am–11pm","wed":"10am–11pm"}
    - day_pass: confirmed, stays "€10 adult, €8 concession"
    - info_source: (empty) → "https://boulderhalle-leipzig.de/bouldern/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 9 `g-580b85b8e7` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-10
  - CORRECTS gym information (only while production holds exactly the old values):
    - day_pass: confirmed, stays "฿400 adult, ฿350 kid/senior"
    - info_source: (empty) → "https://eagleeyeclimb.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 10 `g-59884f3a48` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-15
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–11:30pm","mon":"10am–11:30pm","sat":"10am–8:30pm","sun":"10am–8:30pm","thu":"10am–11:30pm","tue":"10am–11:30pm","wed":"10am–11:30pm"}
    - day_pass: confirmed, stays "€17 adult, €15 reduced"
    - info_source: (empty) → "https://dunkerque.vertical-art.fr/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 11 `g-5a408f59e1` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-6
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"11am–11pm","mon":"11am–11pm","sat":"9am–9pm","sun":"9am–9pm","thu":"11am–11pm","tue":"11am–11pm","wed":"11am–11pm"}
    - day_pass: confirmed, stays "€18 adult, €16 reduced"
    - info_source: (empty) → "https://www.blockout.fr/cergy/adulte/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 12 `g-5a6a2eb9b3` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-17
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–2pm, 4pm–10pm","mon":"10am–2pm, 4pm–10pm","sat":"11am–8pm","sun":"11am–8pm","thu":"10am–2pm, 4pm–10pm","tue":"10am–2pm, 4pm–10pm","wed":"10am–2pm, 4pm–10pm"}
    - day_pass: confirmed, stays "€11 adult (over 14), €8 under 14"
    - info_source: (empty) → "https://mg12.es/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 13 `g-5a9e9590e4` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-14
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"11am–11pm","mon":"11am–11pm","sat":"9am–9pm","sun":"9am–9pm","thu":"11am–11pm","tue":"11am–11pm","wed":"11am–11pm"}
    - day_pass: confirmed, stays "€15 adult, €12 reduced"
    - info_source: (empty) → "https://b-upclermont.fr/fr/b-up-delille"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 14 `g-5ab53036a3` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-15
  - CORRECTS gym information (only while production holds exactly the old values):
    - day_pass: confirmed, stays "CHF 18 adult (bouldering and auto-belay), CHF 15 student"
    - info_source: (empty) → "https://www.vertic-halle.ch/de/baltschieder"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 15 `g-5bd19e1888` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-15
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9am–10pm","mon":"4pm–10pm","sat":"9am–6pm","sun":"9am–6pm","thu":"1pm–10pm","tue":"9am–10pm","wed":"1pm–10pm"}
    - day_pass: confirmed, stays "CHF 20 adult, CHF 17 student"
    - info_source: (empty) → "https://isatis.ag/oeffnungszeiten/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 16 `g-5c0787a275` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-17
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–10pm","mon":"10am–10pm","sat":"10am–9pm","sun":"10am–9pm","thu":"10am–10pm","tue":"10am–10pm","wed":"10am–10pm"}
    - day_pass: confirmed, stays "€14 adult, €11 reduced (students 18-25), €10 under 18"
    - info_source: (empty) → "https://www.thefactoryboulder.com/tarifas"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 17 `g-5d2b19809d` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-10
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"10am–10pm","mon":"10am–10pm","sat":"10am–10pm","sun":"10am–10pm","thu":"10am–10pm","tue":"10am–10pm","wed":"10am–10pm"}
    - day_pass: confirmed, stays "฿450 adult, ฿350 student (weekdays)"
    - info_source: (empty) → "https://www.balanceclimbing.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 18 `g-5d6a16c6f8` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-16
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"3pm–2am","mon":"3pm–11pm","sat":"3pm–2am","sun":"3pm–10pm","thu":"3pm–11pm","tue":"3pm–11pm","wed":"3pm–11pm"}
    - day_pass: confirmed, stays "90 Kč adult, 70 Kč child under 10"
    - info_source: (empty) → "https://gekon-boulderbar.cz/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 19 `g-5dd3c45930` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-15
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9am–10:30pm","mon":"9am–10:30pm","sat":"9am–8pm","sun":"9am–8pm","thu":"9am–10:30pm","tue":"9am–10:30pm","wed":"9am–10:30pm"}
    - day_pass: confirmed, stays "CHF 28 adult, CHF 22 age 17-25/AVS"
    - info_source: (empty) → "https://www.grimper.ch/salles-descalade/villeneuve/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 20 `g-5e4ca0a4d9` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-14
  - CORRECTS gym information (only while production holds exactly the old values):
    - day_pass: confirmed, stays "€14 adult, €12 reduced"
    - info_source: (empty) → "https://ablok.fr/annecy"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 21 `g-5e6f270e19` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-16
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"2pm–10pm","mon":"Closed","sat":"10am–7pm","sun":"10am–8pm","thu":"5pm–10pm","tue":"2pm–10pm","wed":"2pm–10pm"}
    - day_pass: confirmed, stays "¥2,500 adult visitor weekday, ¥2,700 weekends/holidays"
    - info_source: (empty) → "https://cg-sorani.com/guide"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 22 `g-5fc24d9c85` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-15
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"11am–11pm","mon":"11am–11pm","sat":"9am–8pm","sun":"9am–8pm","thu":"11am–11pm","tue":"11am–11pm","wed":"11am–11pm"}
    - day_pass: confirmed, stays "€18 adult, €16 reduced"
    - info_source: (empty) → "https://www.blockout.fr/strasbourg/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 23 `g-606116f499` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-16
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9:30am–10pm","mon":"9:30am–10pm","sat":"9:30am–6pm","sun":"9:30am–6pm","thu":"9:30am–10pm","tue":"9:30am–10pm","wed":"9:30am–10pm"}
    - info_source: (empty) → "https://www.rockandwallclimbing.com/"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 24 `g-60a5691c56` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-16
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"4pm–10pm","mon":"Closed","sat":"10am–7pm","sun":"10am–7pm","thu":"Closed","tue":"Closed","wed":"1pm–10pm"}
    - day_pass: confirmed, stays "¥2,970 adult member 1 day (belay-only facility fee ¥550 extra)"
    - info_source: (empty) → "https://www.edgeandsofa.jp/gyminfo/index_ina.php"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- line 25 `g-60e15efebd` — Record the source and check date (2026-10-04) of the stored hours / price; values unchanged, from 2026-10-04-gym-info-15
  - CORRECTS gym information (only while production holds exactly the old values):
    - hours: confirmed, stays {"fri":"9am–10pm","mon":"9am–10pm","sat":"9am–6pm","sun":"9am–6pm","thu":"9am–10pm","tue":"9am–10pm","wed":"9am–10pm"}
    - day_pass: confirmed, stays "CHF 22 adult, CHF 17 in training (17-28)"
    - info_source: (empty) → "https://www.cityboulder.ch/index.php/infos/oeffnungszeiten"
    - info_source_kind: (empty) → "official-site"
    - info_checked_on: (empty) → "2026-10-04"
- … and 75 more (see plan.json)

