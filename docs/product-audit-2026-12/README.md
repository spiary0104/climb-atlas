# Product audit and roadmap, December 2026

Audited 2026-12-27. Goal: *the most reliable way to discover and visit climbing gyms when travelling internationally.*

**How to read this.** *Verified* = measured on the live site, the live public data (4,063 approved gyms, read-only) or the code.
*Judgement* = our opinion. Anything not tested is listed under "Not tested".

## Summary

Bouldeer has unusually good bones: wide coverage, local names, a careful sourcing process and a fast, coherent interface. Its
weak point is the promise it wants to make. **It can tell a traveller that a gym exists far more often than whether they can
climb there today, and until now it hid the evidence it does have.**

1. 824 gyms have a recorded source and check date. Only 4 showed it. (Fixed in the first PR.)
2. Another 1,177 gyms have hours or prices that exactly match an import record holding the gym's own URL, but show no source.
   They can be dated from existing records, with no new research.
3. Coverage is weakest where the need is greatest: China has hours for 4% of gyms, and no prices. South Korea has neither.
4. If Google Fonts, unpkg, jsDelivr or Supabase hangs instead of failing, the app does not recover. That is a realistic failure
   in China, and the offline list that should cover it never loads.
5. "climbing gym chengdu" finds 4 of Chengdu's 27 gyms, and no city result.

## A. Current product

**Works well (verified)**
- 4,063 gyms in 80+ countries. City search works in English and Chinese ("成都"), and local gym names are searchable ("香蕉攀岩").
- Open/closed is worked out in the gym's own time zone and says "unknown" rather than guessing.
- Unknown facts say "Not confirmed yet". Hours, prices and visitor facts can only be imported with a source URL.
- Local-script address with Copy address, and Open in Amap for China.
- No console errors in any normal journey tested. 520 automated tests: 489 passed, 31 skipped, 0 failed.

**Confusing**
- The same city appears twice with different counts: Chengdu 27 (city) and 28 (region); Seoul 128 and 67.
- Repetition: "Jinjiang District, Chengdu · Chengdu", and breadcrumbs reading "China › Chengdu › Chengdu".
- "Log", "Me" and "Regions" say little to a new visitor. "Climbed" beside "Check in" looks like the same action.
- "Listed by Bouldeer" does not say whether anything was checked.

**Incomplete**
- Visitor info exists for 4 gyms. Photos: none. Descriptions: none. Moderator-verified gyms: none.
- Saved gyms are one flat list, need an account, and cannot be grouped by trip or shared.

**More complicated than its use justifies (judgement)**
- Passport, stamps, milestones, points, levels and contributor medals are well built, but sit ahead of the traveller basics. Keep
  them; add nothing more until visitor information improves.

**What sets it apart.** Google Maps has the pins and reviews. Bouldeer can win on three things: knowing what *kind* of climbing a
gym has, bridging the local language, and saying where a fact came from and when it was checked. Two other gym directories
advertise about 2,000 gyms ([Climbing Gyms](https://apps.apple.com/lu/app/climbing-gyms/id6743945755),
[Climbingapp](https://apps.apple.com/us/app/climbingapp/id574645575)), so listing size alone is not a lasting advantage.

## B. UX

| Area | Finding | Type |
|---|---|---|
| Homepage | Opens on the densest city of the visitor's *home* country (London for en-GB/AU test browsers). Good for locals; travellers must search. | Verified; the effect is judgement |
| Homepage copy | The headline is clear. The body sells passport stamps, not local names, hours or prices. | Verified |
| Search, empty | Offers six countries. No example cities and no hint that local-language names work. | Verified |
| Search, natural phrases | Every word must match, so "climbing gym chengdu" returns 4 gyms and no city; "bouldering tokyo" returns only gyms with "bouldering" in the name. | Verified |
| Search, local script | "ボルダリング" and "도쿄" return nothing. "chengdou" (typo) returns nothing. | Verified |
| Map and list | Solid. On a 375px phone the third row is under the tab bar while the intro card shows. | Verified |
| Shared place links | `/?place=CN:CHENGDU:~chengdu` without a map position shows "0 gyms in view · Chengdu" over London. The app leaves the position out while the visitor's own location is on screen, so real links can hit this. | Verified for the URL; the app path is from code |
| Gym page | Essentials come first on phones. The gym's day pass, hours and address fit one screen. | Verified |
| Gym page, China | The main Directions button always opens Google Maps, including in China. Amap is a smaller button higher up the page. | Verified |
| Gym page text | 3 gyms say things like "sister gym J&S Nakano is already in Bouldeer": research wording. | Verified |
| City pages | 27 rows with name and district. No hours, price or "open now", so they do not help someone choose. | Verified |
| Saved gyms | Save opens a sign-in dialog. Nothing can be saved without an account. | Verified |
| Touch targets | List controls are 30-32px tall; the row Save button is 32px. Some have a larger invisible hit area, not measured. | Partly verified |

**Labels to change (recommendation).** Log → Logbook; Regions → Places; Worth traveling for → Popular countries; Listed by
Bouldeer → drop once the check date shows. Leave Me, Save, Check in and Directions.

## C. Data quality

Share of live gyms with each fact (verified, 2026-12-27):

| | Gyms | Website | Hours | Day pass | Local name | Source + date |
|---|---|---|---|---|---|---|
| All | 4,063 | 62% | 44% | 35% | 13% | 20% |
| China | 468 | 5% | 4% | 0% | 88% | 3% |
| Chengdu | 27 | 11% | 19% | 0% | 81% | 26% |
| Japan | 352 | 91% | 58% | 42% | 0% | 35% |
| Tokyo | 93 | 96% | 78% | 68% | 0% | 25% |
| South Korea | 250 | 3% | 0% | 0% | 48% | 0% |
| Seoul | 96 | 2% | 0% | 0% | 55% | 0% |
| United States | 595 | 93% | 75% | 39% | 0% | 30% |
| United Kingdom | 195 | 91% | 64% | 57% | 0% | 26% |

(City rows use a simple radius, so counts differ slightly from the app's city pages.)

**Field by field**

| Wanted | In the database? | State |
|---|---|---|
| Last checked, source, URL | Yes: `info_checked_on`, `info_source`, `info_source_kind` | 824 gyms. One date covers hours, price and visitor facts together |
| Hours, day pass | Yes, free text | Currency is inside the text; it cannot be compared or converted |
| Shoe hire | Twice: a `facilities` tag (1,284 gyms) and `visitor.shoe_hire` (4) | A gym can say "Shoe hire" and "shoe hire: not confirmed" on one page |
| Chalk hire | No | Can go in the visitor note |
| Payment, booking, ID, English help | Yes: `visitor` | Empty |
| Local name, address | Yes | No Japanese gym has a local name. Many addresses are already in local script |
| Entrance location | No | Only the pin. China has 138 known unconfirmed pins or missing addresses |
| Existence last confirmed | **No** | A 2026-12 check found 351 of 450 China gyms open and 91 unclear. That result cannot be stored or shown |

**Facts shown without evidence.** 1,273 gyms show hours, a price or facilities with no source or date. For 1,187 of them that is
hours or a price, and 1,177 of those match an import record from 4-5 October 2026 that cites a source URL. The page currently
gives no sign that these are different from dated facts.

**A gap found while building the first PR.** Approving a user's edit replaces the hours and price but keeps the old official source
and date. No live gym is affected yet. The first PR hides the line for edited gyms; approval should clear the three fields.

**Duplicates.** 8 pairs or groups share almost the same pin, worth a manual look. 4 same-name pairs are real branches, but
search shows them with identical names. No records were changed.

### Recommended verification model

Two separate questions, never merged into one badge:

1. **Is this gym there?** "Seen open December 2026", or nothing.
2. **Are these facts current?** One line under the facts, in one of four states:

| State | Rule | Text |
|---|---|---|
| Dated | Source and date recorded | Source: official site, checked Nov 22, 2026 |
| Ageing | Dated, over 12 months old | ...checked Nov 2025. Confirm before you go |
| Undated | Facts, no date | Check date not recorded. Confirm with the gym |
| Unknown | No facts | Not confirmed yet |

No coloured badges, no scores, no "Verified" tick: a tick implies a promise about today that no one can keep.

**Workflow.** Re-check by value, not evenly: destination cities first, then the oldest dates. A useful target is every gym in ten
chosen cities checked within 12 months. Let signed-in users confirm "still correct" later (already an idea in TASKS.md, not built).

**Database changes (later, need approval).** `last_seen_open_on` with its source; clear provenance on approved edits; optionally
`day_pass_amount` and `day_pass_currency`. Not needed for anything in phases 1-3.

## D. China readiness

**How it was tested.** We made requests to one host hang in a clean browser and watched for 35 seconds. This shows how the app fails,
not how often these hosts fail in China. **No test was run from a Chinese network.**

| Host that hangs | Used for | Result after 35 s |
|---|---|---|
| fonts.googleapis.com | Fonts | **Blank page** |
| unpkg.com | Map styles, clustering | **Blank page** |
| cdn.jsdelivr.net | Supabase client | Empty frame, no gyms |
| supabase.co | Gym list | Loading placeholders, no gyms, **offline list never used** |
| basemaps.cartocdn.com | Map background | List works, no background map |

- The offline list only loads when Supabase returns an *error*. There is no time limit. (`js/modules/data-load.js` `loadSpots`.)
- Vercel says it cannot guarantee availability in mainland China, and that resources from blocked services
  [can stall a page that is otherwise reachable](https://vercel.com/kb/guide/accessing-vercel-hosted-sites-from-mainland-china).
  It suggests self-hosting them. That is free and needs no mainland hosting.
- **Roaming and travel eSIMs.** Most sources say data routed outside China reaches Google, and hotel Wi-Fi or a local SIM does not
  ([Airalo](https://www.airalo.com/blog/does-google-maps-work-china), [Trip.com](https://www.trip.com/blog/google-maps-in-china)).
  [One vendor disagrees](https://www.jetpacglobal.com/blog/is-google-maps-blocked-in-china/). All sell travel products. Test it
  with a real traveller before advising users.
- **Amap** solves directions only. It does nothing for loading Bouldeer.
- **CARTO needs attention.** Its documentation now says basemap use
  [requires an API key](https://docs.carto.com/faqs/carto-basemaps), free for non-commercial use up to 5 million tiles a month
  and commercial use up to 1 million. We use it without one. It still works today, but could stop without notice. TASKS.md still
  records the older keyless arrangement.
- Mainland hosting: **not recommended.** Nothing found here justifies the cost or the ICP licence.

## E. Destination pages and SEO

- 5,404 URLs are in the sitemap. City pages have their own title, description and canonical address, but the page body sent to
  crawlers contains no gym names: it is drawn by JavaScript.
- 1,526 gyms have no website, hours, price, facilities or visitor facts, so their pages are thin.
- Google lists pages "targeted at specific regions or cities that funnel users to one page" as an example of
  [doorway abuse](https://developers.google.com/search/docs/essentials/spam-policies). Fifty templated city introductions would
  add risk and little value.
- **Recommendation:** start with one, by hand. Improve every city page first with facts already held (open now, price, local
  name), then write a short sourced guide for Tokyo, where 78% of gyms have hours and 68% have prices. Chengdu and Seoul should
  wait: no prices exist for either, so a guide could not answer what a visitor asks.

## F. Roadmap

Size: S under a day, M a few days, L a week or more. The privacy policy promises no analytics, so success is measured from data
coverage, automated tests, totals already in the database, and watching real people. Nothing here needs tracking.

### P0: reliability

**P0-1 Survive hanging services.** *Problem:* blank or empty app when a host stalls. *Solution:* self-host fonts, MapLibre,
Supercluster and the Supabase client; use the offline list if Supabase takes over about 8 seconds, then swap in live data if it
arrives. *Benefit:* the app opens on poor or filtered networks everywhere. *Size:* M, in two PRs. *Depends on:* nothing.
*Risks:* library updates become manual; the offline list lacks prices. *Success:* repeat the table above; every row shows a gym list in 10 s.

**P0-2 Directions that work in China.** *Problem:* the main button opens Google Maps. *Solution:* in China, Directions opens Amap,
with Google as the secondary link. *Benefit:* people reach the gym. *Size:* S. *Depends on:* checking Amap's English and web
behaviour on a phone. *Risks:* roaming users may prefer Google, so keep both. *Success:* a tester reaches 5 pins in Chengdu.

**P0-3 Get a CARTO key.** *Problem:* maps rely on access the provider no longer documents. *Solution:* register, add the key.
*Benefit:* maps keep working. *Size:* S. *Depends on:* the owner registering. *Risks:* the key is public in the page; restrict it to our domains. *Success:* all map requests carry the key.

### P1: high impact

**P1-1 Show source and check date.** *Problem:* 820 gyms hide their evidence. *Solution:* one line under hours and price. *Benefit:*
people can judge how fresh a fact is. *Size:* S. *Depends on:* nothing. *Risks:* dates will age visibly, which is the point.
*Success:* 824 gyms show it, up from 4. **Done in the first PR.**

**P1-2 Backfill 1,177 dates.** *Problem:* sourced facts look unsourced. *Solution:* a reviewed import batch from existing records.
*Benefit:* dated gyms go from about 20% to 49%. *Size:* M. *Depends on:* owner approval of a production write, and confirming the
true reading date of each source. *Risks:* a wrong date is worse than none, so exclude any gym whose live value differs. *Success:* about 2,000 dated gyms. **Prepared 2027-01-01** (1,102 gyms in 12 batches, `import/batches/2027-01-01-check-dates-*`) and **applied the same day**: 2,000 of 4,086 gyms now have a date. 27 were left out (`-01/notes.md`).

**P1-3 Say when a date is missing or old.** *Problem:* undated facts look confirmed. *Solution:* the Undated and Ageing lines above.
*Benefit:* honest expectations. *Size:* S, in 9 languages. *Depends on:* best after P1-2, so it shows on about 100 gyms, not 1,273.
*Risks:* clutter. *Success:* no fact appears without a state.

**P1-4 Search the way people type.** *Problem:* "climbing gym chengdu" misses most gyms. *Solution:* ignore generic words
(climbing, gym, bouldering, 攀岩, ボルダリング, 클라이밍) when a place matches; add local names for major cities. *Benefit:* the first
search works. *Size:* M. *Depends on:* nothing. *Risks:* gyms with "Climbing" in the name must still rank. *Success:* a fixed list of 30 real queries as an automated test.

**P1-5 Fill visitor facts for ten cities.** *Problem:* the core promise is empty. *Solution:* research booking, price, payment, shoes
and ID for destination gyms from official sources. *Benefit:* the real reason to choose Bouldeer. *Size:* L, ongoing.
*Depends on:* choosing cities; someone with WeChat for China. *Risks:* upkeep; do fewer cities properly. *Success:* 80% of gyms in each city have hours, price and booking, checked within 12 months.

**P1-6 More useful city lists.** *Problem:* rows do not help anyone choose. *Solution:* show open now, day pass and climbing type,
with open gyms first. *Benefit:* a decision from one page. *Size:* M. *Depends on:* loading price with city pages. *Risks:* sparse in China. *Success:* a tester picks a Tokyo gym without opening more than two pages.

### P2: useful

| Item | Problem → solution | Benefit | Size | Depends on | Risk | Success |
|---|---|---|---|---|---|---|
| P2-1 Save without an account | Sign-in wall → save on the device, merge on sign-in | Planning starts at once | M | Privacy wording check | Lost if storage is cleared; say so | Saves per account; tester feedback |
| P2-2 Saved gyms by city, offline | Flat list → group by city, keep details offline | A trip list without a planner | M | P0-1 | Stale offline facts; show the date | Works in flight mode |
| P2-3 Homepage copy and search hints | Sells stamps → sell local names, hours, prices; suggest cities | Purpose is clear | S | P1-4 | Promising facts we lack in some places | 5 new users explain it in one sentence |
| P2-4 Clearer labels | Log, Regions → Logbook, Places | Easier to find | S | 9 languages | Familiar users adjust | Same 5-user test |
| P2-5 Shared place links | Wrong map area → fly to the place when no position is given | Links work | S | None | Low | Automated test |
| P2-6 One Chengdu | City and region both listed → hide a region its city duplicates | Less doubt | S | None | Region links must still work | One result for Chengdu |
| P2-7 Clear source on approved edits | Old source stays on new facts → clear it on approval | Dates stay true | S | None | Low | Automated test |
| P2-8 Store "last seen open" | Checks are thrown away → new column | Fewer wasted trips | M | Migration approval | More upkeep | 351 China gyms dated |
| P2-9 One destination guide | No local advice → a hand-written Tokyo page | Real reason to land here | M | P1-6 | Ages; date it | Search Console clicks, if connected |

### P3: nice to have
Shareable list links (after P2-2); typo-tolerant search; structured prices with currency conversion; gym names in the HTML sent
to crawlers; a "still correct" button; tidying the 3 research-style texts and outdated README and ARCHITECTURE lines.

**Not recommended now:** an itinerary planner, more languages, more gamification, mainland hosting, bulk city pages.

## G. Order of work

| Phase | PRs | Needs you? |
|---|---|---|
| 1 | P1-1 (done) | Review |
| 2 | P0-1a offline list time limit; P0-1b self-hosted libraries and fonts | Review |
| 3 | P0-2 directions; P2-5 place links; P2-7 edits clear the source | Review |
| 4 | P0-3 CARTO key | Register for the key |
| 5 | P1-2 backfill, then P1-3 wording | Approve the production write |
| 6 | P1-4 search, then P2-3 and P2-6 | Review |
| 7 | P1-6 city lists, with P1-5 research running alongside | Choose cities |
| 8 | P2-1 and P2-2 saved gyms; P2-9 guide | Approve approach |

Each PR stands alone and can be reverted by itself.

## Trips: the simplest version

Discover, save, visit, check in and log all exist. The breaks are at Save (needs an account) and between Save and travel (one flat
list, details not kept offline). P2-1 and P2-2 fix both. Grouping by city gives a trip list without dates, names or a planner.

## Not tested
- Anything from inside China, or on a real phone, or with a screen reader.
- Signed-in journeys (saving, check-in, logbook, moderation): production writes were out of scope. Reviewed in code only.
- Real user behaviour. There is no analytics, and no user interviews were done. Demand for trip lists and guides is a judgement.
- Whether gyms' published facts are still correct today.
