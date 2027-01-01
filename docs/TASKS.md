# Tasks — open items only

Full history: `docs/archive/tasks.md` (archived, do not read); git log is the changelog.

Entry format: `### title` / Status / What / Notes. Move finished items out
(delete them; git keeps history). Keep this file under 60 lines.

## In progress
### Apply queue — owner runs `scripts\apply-batch.ps1`
- Applied 2026-11-11 (36 batches, verified): Korea 8 sections, cn-shanghai, 14 cn 2026-11-08 cities, 12 China info fills, retire seed-713/499;
  production then 3,612 gyms. Applied 2026-12-22 and 2026-12-23 (new-gym rounds, verified; last one 46 gyms in 15 countries): applied 2026-12-25 (22 batches, verified): 31 new gyms in 19 countries, 102 fixes, 8 retired: production 4,072 gyms. Applied 2026-12-25 later: `2026-12-25-websites-1` and `-2` (150 websites, verified); then `2026-12-25-corrections-3` (4 retired incl. Dyno-Rock, 1 moved), `2026-12-25-websites-3` and `-4` (161 websites), verified: production 4,068 gyms; applied 2026-12-27: `2026-12-27-corrections-china` (5 retired, 1 moved), verified: production 4,063 gyms. Applied 2026-12-31: `2026-12-27-cn-held-and-banana` (17 new Chinese gyms) and `2026-12-27-banana-pins` (4 pins moved), verified: production 4,080 gyms. Applied 2026-12-31 later: `2026-12-31-cn-hours` (hours of 2 of the new Chinese gyms, verified; its `notes.md` confirms the 3 uncertain ones are open). Applied 2027-01-01: `2027-01-01-check-dates-01` to `-12` (source and check date for 1,102 gyms, verified: 2,000 of 4,086 gyms now dated; 27 left out, see `-01/notes.md`). `2026-12-31-cn-types` (top rope for Xiaoxiong Yunling Tianjiao) applied 2026-12-31, verified; Panyang's open questions are in its `notes.md`. China checked on RedNote (450; 91 unclear); 491 listed gyms elsewhere not yet checked (Korea 134). Open leads: `import/research/FOLLOW-UPS-2026-12-25.md`, `FOLLOW-UPS-2026-12-23-round-2.md`. Chinese leads compared: `import/research/2026-12-27-china-leads-comparison.md`. Then `2026-12-31-cn-visitor-leads` (6 new Chinese gyms, verified): production 4,086 gyms; Ascent-Ever has a street-level pin. For later: opening hours of StoneWave (Sun-Thu 11-22, Fri-Sat 11-23) and Milu-Up (Mon-Thu 10-22, Fri-Sun 10-22:30), sources in that section.
- apply-batch.ps1 rebuilds the index and re-plans each batch itself, so committed plan.json files going stale is expected.
### China data
- Chinese names worklist (`import/research/2026-11-22-cn-names-worklist.md`, Results section): 54 names applied 2026-11-22 (`2026-11-22-cn-names-amap-3`, verified 61/61);
  7 retired in the same batch (3 kids-only, 4 closed on Amap; 3,651 live); held: 7 name/address conflicts (seed-505 kept, owner); 52 with no clear Amap listing remain unnamed. Earlier note: mostly kids' or sports-centre walls with no account, or brands whose accounts list no stores
  (RedNote read-only, 30 s between reads avoids captchas). Owner checks: `import/research/MANUAL-CHECKS-china-2026-10-12.md`.
- Sources: RedNote/Amap/WeChat read-only (WeChat: a gym's own 公众号 article = official-social; mini programs have no citable URL).
### China (Chengdu) pilot — Gate 0 done 2026-10-31; Gate 1 approved 2026-11-01; pilot data and name_local schema live
- Network: no mainland hosting now (Supabase ~28% reachable on mainland networks; ICP needs a Chinese entity); roaming/eSIM
  guidance + a minimal offline "download a city" mode later. Plan: https://claude.ai/artifact/GVHNLJWVT6gdQyQCVSM4Lm
- name_local (lists, leads in a matching UI language), address_local + Amap (gym page) shown; visitor info: shown when filled.
  Visitor info: WeChat checks by someone with WeChat (owner note 2026-11-01). Tokyo: batch 2026-12-30-tokyo-visitor-facts (64 gyms, applied 2026-12-30); 9 gyms with outdated stored values are in its notes.md.
- Map tiles: CARTO keyless under its non-commercial terms (owner 2026-11-01); if use turns commercial, fall back to OpenFreeMap.

## Gym data
### Owner manual checks
- Wave 3A: 17 gyms (`import/research/MANUAL-CHECKS-wave-3a.md`).
- Follow-up 2026-11-11: 592 checks verified on public sources (42 resolved, 26 already resolved, 115 need a human, 393 open), index
  `import/research/MANUAL-CHECKS-followup-2026-11-11.md`. Later: the ~70 pin/entrance checks (owner, map inspection); Korea + small EU files not covered.
- Owner policy 2026-11-11: RedNote visitor notes count (2+ authors, 12 months, + map listing; flagged); rooms with training boards only are listed with the `board-room` tag (2026-12-25); kids-only, members-only municipal and
  appointment-only venues are not listed. Done 2026-11-22: 16 China kids-only venues retired (`not-public`); no other live venue matches.
- Done: 8 gyms added, 1 tag fix, the rest declined (`import/research/MANUAL-CHECKS-2026-10-06.md`). Open: CAT Torino (own site shows lead and speed only; ask the venue);
  Kletterhütte Ilmenau (still "opening soon" 2026-12-03), Hwang Pyeong-ju (no page found; call the venue).
- Decisions: the merged Jeonnam-Gwangju region name in Korean addresses.
### Chain expansions
- Camp5 MY (~6), Hive CA (~4), Boulderwelt DE (~4), B-PUMP JP (~3), 9 Degrees AU (~2), Boulder Co NZ (~1). Verify each branch.
### Gym information (website, hours, day pass, facilities)
- ~1,418 live gyms still lack website/hours/day pass (KR 248, CN 440: Naver Place / RedNote/Amap/WeChat; rest: LatAm ~100 (mostly Instagram-only), JP ~77, US ~50, smaller countries). Applied: 2026-11-23 392 (hubs, FR, DE, CA, ES); 2026-11-24 330 (US, JP regions, NL/BE, DE towns, IT/AT); 2026-11-27 236 (US East/West 96, JP 58, LatAm 29, CA/GB/AU/NZ/IE 53). Dropped prices on a separate page from the cited one: listed in each 2026-11-27 report.md. Unfound gyms: each batch report.md.
- Owner checks (open, re-checked 2026-12-03, `import/research/2026-12-03-owner-holds-recheck.md`): batch `2026-12-03-owner-holds` applied 2026-12-24 (Mahalo seed-1548 retired; address fixes ClimbPro g-8cd75fe6cc, Arkose Canal seed-1159, pins unchecked). Still open: EVO Portland ME g-16ff5289b4 (not renamed yet, re-check later); SPOLE Tsukuba (kept); Ozark -> Stoneyard (brand decision); Elite NJ, Edge Miami, Aiguille FL, Ethos Toronto kept (open per own sites).
### Locations and addresses
- Owner manual pin checks: 39 (`import/pin-check/2026-10-06/MANUAL-CHECK-{europe,rest-of-world}.md`). China: 138 gyms with unconfirmed pins
  or no address (Amap pins, GCJ-02 -> WGS-84; several pin batches already applied).
### Regional expansion
- Wave 3C paused. Global gap ranking (58 countries, 2026-10-06): `docs/research/coverage-gap-2026-10/ranking-countries.md`.

## Product
- **Product audit and roadmap (2026-12-27, for owner review):** `docs/product-audit-2026-12/README.md`. First PR: source and check date on gym pages.
### Gym aliases: live since 2026-12-24 (column applied, 136 checked names on 126 gyms, searchable)
- Open: 353 names not confirmed on a gym's own site: `import/research/FOLLOW-UPS-2026-12-24-aliases.md`.
- Import pipeline: write only verified aliases (own signage/site/social). Visitor i18n model: `visitor` stays the original; optional `visitor_lang`, `visitor_i18n` jsonb {en:{...}}.
### i18n (docs/i18n.md): 9 languages + place names live; legal pages translated (9 languages, English version prevails); open: native review, unify 岩馆/攀岩馆; SEO per-language URLs and Play/TWA are owner decisions.
### Welcome / account deletion / community publishing
- One-time welcome after a new account's first sign-in: built 2026-11-23 (welcome.js). Account deletion built (Me page + Edge Function);
  deployed 2026-11-22 (docs/migrations.md).
- Phase 4: publish-then-review for edits, photos and confirm points are not built.
### Map performance: lazy map live (PR #77). Next if needed: Fraunces (118 KB) competes with the list on slow phones.
### Website rework with the promo video and new mascot art: About video, milestone badges, 13 city stamps, empty screens built 2026-12-24 (DESIGN.md 11.4, 12.2, 13B); passport badges, earned or outlined, built 2027-01-01 (11.3)
- Left: the video shows the old photo-card search (re-record when next edited); original art and video masters (`design/mascot/generated-2026-11-30/`, `design/store/promo-video/`) are not backed up. New top grade (sheet and badge) reads V-scale and YDS only, but the French form suggests Font grades ("6A").

## Blocked: none
