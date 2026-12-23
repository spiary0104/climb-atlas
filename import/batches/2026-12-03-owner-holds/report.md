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

Index: 4050 known gyms (sha256 e2238cc8f154…). Plan: 2b47b940299c… Also compared against staged batches: 2026-10-12-cn-beijing-chengdu, 2026-10-12-cn-kunming-changsha.

## Updates to existing gyms (2)

- line 2 `g-8cd75fe6cc` — ClimbPro's own contact page gives the address as Calle Ebanisteria-1 nave 8, 03008 Alicante (Poligono Las Atalayas).
  - address: "Carrer de l'Ebenisteria 1, 03007 Alicante" → "Calle Ebanisteria 1, nave 8, 03008 Alicante"
- line 3 `seed-1159` — Arkose's own Canal page gives the address as Rue Willy de Bruyn Straat 52, 1000 Bruxelles.
  - address: "Allée Verte 52, Bruxelles, Belgium" → "Rue Willy de Bruyn Straat 52, 1000 Bruxelles"

## Retirements of existing gyms (1)

Each gym is set to `rejected` with the reason below (the moderator UI's own decision format); the row is kept, never deleted. Listed apart from location changes.

- line 1 `seed-1548` "Mahalo Extreme Park" (CO) — insufficient-evidence: No current source confirms a public climbing wall at Mahalo Extreme Park; its own site shows only a cafe and park.

