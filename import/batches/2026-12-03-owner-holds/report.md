# Import dry-run: 2026-12-03-owner-holds

**Result: READY for review/import** — this report is a dry-run; nothing was written anywhere except this batch directory.

| What would happen | Records |
|---|---:|
| Insert as NEW gyms | 0 |
| Update existing gyms (explicit update records) | 2 |
| Retire existing gyms (closed / duplicate: status becomes rejected, record kept) | 1 |
| Already exist — no action (identical content: 0; content differs, NOT applied: 0) | 0 |
| Probable duplicates — need a human decision | 0 |
| Invalid — rejected | 0 |
| Rejected by a human decision | 0 |
| **Total records in batch** | 3 |

Index: 3644 known gyms (sha256 70d04dc6ff0f…). Plan: 205607d2eb78… Also compared against staged batches: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha.

## Updates to existing gyms (2)

- line 2 `g-8cd75fe6cc` — ClimbPro's own contact page gives the address as Calle Ebanisteria-1 nave 8, 03008 Alicante (Poligono Las Atalayas).
  - address: "Carrer de l'Ebenisteria 1, 03007 Alicante" → "Calle Ebanisteria 1, nave 8, 03008 Alicante"
- line 3 `seed-1159` — Arkose's own Canal page gives the address as Rue Willy de Bruyn Straat 52, 1000 Bruxelles.
  - address: "Allée Verte 52, Bruxelles, Belgium" → "Rue Willy de Bruyn Straat 52, 1000 Bruxelles"

## Retirements of existing gyms (1)

Each gym is set to `rejected` with the reason below (the moderator UI's own decision format); the row is kept, never deleted. Listed apart from location changes.

- line 1 `seed-1548` "Mahalo Extreme Park" (CO) — insufficient-evidence: No current source confirms a public climbing wall at Mahalo Extreme Park; its own site shows only a cafe and park.



## Owner check list: decision for every gym (re-checked 2026-12-03, public evidence only)

| # | Gym | Id | Decision | Evidence |
|---|---|---|---|---|
| 1 | Play Mountain Okazaki | g-b158de335f | KEEP (open, name unchanged) | Its own Threads account (https://www.threads.com/@playmountain_okazaki) posted about 5 days before 2026-12-03 the December route set, 28 Nov to 20 Dec, 63 problems; a July 2026 summer-sale post too. playmountain.jp still has a broken TLS cert. A 2026-05-01 name-change notice exists on the Nagoya site (unreadable, cert); nothing shows it concerns Okazaki. |
| 2 | Climb Cleveland | g-36babe30ce | KEEP (open) | Own Instagram https://www.instagram.com/climbcleveland/ has posts dated 30 Nov 2026 and 16 Nov 2026 and bio hours Mon-Fri 3-10 PM, Sat-Sun 10 AM-8 PM; own site https://climb-cleveland.com/ (2190 Professor Ave) shows no closure. climbcleveland.org is an unrelated Lung Association stair-climb page (28 Feb 2027). |
| 3 | EVO Rock + Fitness | g-16ff5289b4 | HOLD (not renamed) | https://www.saltpumpclimbing.com/ lists "EVO Rock + Fitness", 65 Warren Ave; https://evorock.com/ is still titled "Evo Rock & Fitness Portland". |
| 4 | Mahalo Extreme Park | seed-1548 | RETIRE insufficient-evidence | mahaloxsports.com home shows a cafe/bar and a Salgar branch, no wall; its /on-the-slopes.html page is hijacked slot spam (domain no longer reliable). A wall is mentioned only by a 2015 blog and 2009 press. |
| 5 | ClimbPro Alicante | g-8cd75fe6cc | ADDRESS update | https://climbpro.es/contacto/: "Calle Ebanisteria-1 nave 8, 03008", Poligono Las Atalayas. Bouldering confirmed (https://climbpro.es/rocodromo/, two boulder zones). Record had postcode 03007. Pin NOT re-checked or changed. |
| 6 | Arkose Canal, Brussels (not Paris) | seed-1159 | ADDRESS update | https://arkose.com/en/canal: "Rue Willy de Bruyn Straat 52, 1000 Bruxelles". Record had "Allée Verte 52". Pin NOT re-checked or changed; owner to confirm it sits at Willy de Bruyn 52. |
| 7 | CAT Torino | not in index | OPEN QUESTION | https://centroarrampicatatorino.org/ describes only lead and speed ("lead e di speed", 60+ routes), no bouldering text. Ask the venue (011 0360098, info@centroarrampicatatorino.org). |
| 8 | Kletterhuette Ilmenau | not in index | NOT OPEN | https://xn--kletterhtte-0hb.de/en/ still says "Opening soon", no date or address. |
| 9 | Hwang Pyeong-ju Climbing Class | not in index | UNKNOWN | No page for the venue found (web search 2026-12-03); only a person of that name in Gwangju sport climbing. Needs a call to the venue. |
| L | Austin Bouldering Project, 121 Pickle Rd | lead only, no insert | UNCONFIRMED | ABP pre-opening page and KXAN confirm the lease; no source found that it has opened. Check before a research batch. |
