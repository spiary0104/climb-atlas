# Import dry-run: 2026-12-30-repair-encoding

**Result: READY for review/import** — this report is a dry-run; nothing was written anywhere except this batch directory.

| What would happen | Records |
|---|---:|
| Insert as NEW gyms | 0 |
| Update existing gyms (explicit update records) | 71 |
| Already exist — no action (identical content: 0; content differs, NOT applied: 0) | 0 |
| Probable duplicates — need a human decision | 0 |
| Invalid — rejected | 0 |
| Rejected by a human decision | 0 |
| **Total records in batch** | 71 |

Index: 4063 known gyms (sha256 f571f550b80d…). Plan: 3caf62a51662… Also compared against staged batches: 2026-12-27-cn-held-and-banana.

## Updates to existing gyms (71)

- line 1 `g-02fee2d4b4` — Repair broken characters (UTF-8 read as Windows-1252); the facts are unchanged
  - REPAIRS broken characters in hours: {"mon":"16:00â€“22:00","tue":"16:00â€“22:00","wed":"16:00â€“22:00","thu":"16:00â€“22:00","fri":"16:00â€“22:00","sat":"11:00â€“19:00","sun":"11:00â€“19:00"} → {"mon":"16:00–22:00","tue":"16:00–22:00","wed":"16:00–22:00","thu":"16:00–22:00","fri":"16:00–22:00","sat":"11:00–19:00","sun":"11:00–19:00"}
- line 2 `g-042e011bc3` — Repair broken characters (UTF-8 read as Windows-1252); the facts are unchanged
  - REPAIRS broken characters in day_pass: "Entrada de dÃ­a adulto 10 â‚¬, menor de 16 aÃ±os 8 â‚¬" → "Entrada de día adulto 10 €, menor de 16 años 8 €"
- line 3 `g-05e0c1e557` — Repair broken characters (UTF-8 read as Windows-1252); the facts are unchanged
  - REPAIRS broken characters in hours: {"tue":"17:00â€“20:00","wed":"17:00â€“20:00","fri":"17:00â€“20:00","sat":"14:00â€“17:00"} → {"tue":"17:00–20:00","wed":"17:00–20:00","fri":"17:00–20:00","sat":"14:00–17:00"}
- line 4 `g-0ba439ce08` — Repair broken characters (UTF-8 read as Windows-1252); the facts are unchanged
  - REPAIRS broken characters in day_pass: "Entrada 10 â‚¬ general, 8 â‚¬ matÃ­" → "Entrada 10 € general, 8 € matí"
- line 5 `g-1a7e5322bb` — Repair broken characters (UTF-8 read as Windows-1252); the facts are unchanged
  - REPAIRS broken characters in hours: {"mon":"06:00â€“22:00","tue":"06:00â€“22:00","wed":"06:00â€“22:00","thu":"06:00â€“22:00","fri":"06:00â€“22:00","sat":"08:00â€“20:00","sun":"08:00â€“20:00"} → {"mon":"06:00–22:00","tue":"06:00–22:00","wed":"06:00–22:00","thu":"06:00–22:00","fri":"06:00–22:00","sat":"08:00–20:00","sun":"08:00–20:00"}
- line 6 `g-1e1e481950` — Repair broken characters (UTF-8 read as Windows-1252); the facts are unchanged
  - REPAIRS broken characters in hours: {"mon":"12:00â€“21:00","tue":"12:00â€“21:00","wed":"12:00â€“21:00","thu":"12:00â€“21:00","fri":"12:00â€“21:00","sat":"09:00â€“21:00","sun":"09:00â€“21:00"} → {"mon":"12:00–21:00","tue":"12:00–21:00","wed":"12:00–21:00","thu":"12:00–21:00","fri":"12:00–21:00","sat":"09:00–21:00","sun":"09:00–21:00"}
- line 7 `g-1e95dd9047` — Repair broken characters (UTF-8 read as Windows-1252); the facts are unchanged
  - REPAIRS broken characters in hours: {"mon":"11:00â€“22:00","tue":"06:00â€“22:00","wed":"11:00â€“22:00","thu":"06:00â€“22:00","fri":"11:00â€“22:00","sat":"09:00â€“21:00","sun":"09:00â€“21:00"} → {"mon":"11:00–22:00","tue":"06:00–22:00","wed":"11:00–22:00","thu":"06:00–22:00","fri":"11:00–22:00","sat":"09:00–21:00","sun":"09:00–21:00"}
- line 8 `g-214f78f469` — Repair broken characters (UTF-8 read as Windows-1252); the facts are unchanged
  - REPAIRS broken characters in hours: {"mon":"06:00â€“21:00","tue":"06:00â€“21:00","wed":"06:00â€“21:00","thu":"06:00â€“21:00","fri":"06:00â€“21:00","sat":"09:00â€“21:00","sun":"09:00â€“21:00"} → {"mon":"06:00–21:00","tue":"06:00–21:00","wed":"06:00–21:00","thu":"06:00–21:00","fri":"06:00–21:00","sat":"09:00–21:00","sun":"09:00–21:00"}
- line 9 `g-23e95b8848` — Repair broken characters (UTF-8 read as Windows-1252); the facts are unchanged
  - REPAIRS broken characters in hours: {"mon":"07:00â€“24:00 (no socios desde 09:00)","tue":"07:00â€“24:00 (no socios desde 09:00)","wed":"07:00â€“24:00 (no socios desde 09:00)","thu":"07:00â€“24:00 (no socios desde 09:00)","fri":"07:00â€“24:00 (no socios desde 09:00)","sat":"07:00â€“24:00 (no socios desde 09:00)","sun":"07:00â€“24:00 (no socios desde 09:00)"} → {"mon":"07:00–24:00 (no socios desde 09:00)","tue":"07:00–24:00 (no socios desde 09:00)","wed":"07:00–24:00 (no socios desde 09:00)","thu":"07:00–24:00 (no socios desde 09:00)","fri":"07:00–24:00 (no socios desde 09:00)","sat":"07:00–24:00 (no socios desde 09:00)","sun":"07:00–24:00 (no socios desde 09:00)"}
  - REPAIRS broken characters in day_pass: "Entrada 1 dÃ­a 10 â‚¬ (reserva por telÃ©fono)" → "Entrada 1 día 10 € (reserva por teléfono)"
- line 10 `g-23f097018a` — Repair broken characters (UTF-8 read as Windows-1252); the facts are unchanged
  - REPAIRS broken characters in hours: {"mon":"14:00â€“22:00","tue":"08:00â€“22:00","wed":"08:00â€“22:00","thu":"08:00â€“22:00","fri":"14:00â€“22:00","sat":"10:00â€“18:00","sun":"10:00â€“18:00"} → {"mon":"14:00–22:00","tue":"08:00–22:00","wed":"08:00–22:00","thu":"08:00–22:00","fri":"14:00–22:00","sat":"10:00–18:00","sun":"10:00–18:00"}
- line 11 `g-259c7bfcc9` — Repair broken characters (UTF-8 read as Windows-1252); the facts are unchanged
  - REPAIRS broken characters in hours: {"mon":"12:00â€“21:30","tue":"12:00â€“21:30","wed":"12:00â€“21:30","thu":"12:00â€“21:30","fri":"12:00â€“21:30","sat":"10:00â€“19:00","sun":"12:00â€“18:00"} → {"mon":"12:00–21:30","tue":"12:00–21:30","wed":"12:00–21:30","thu":"12:00–21:30","fri":"12:00–21:30","sat":"10:00–19:00","sun":"12:00–18:00"}
- line 12 `g-29bd2c8625` — Repair broken characters (UTF-8 read as Windows-1252); the facts are unchanged
  - REPAIRS broken characters in hours: {"mon":"09:00â€“23:00","tue":"09:00â€“23:00","wed":"09:00â€“23:00","thu":"09:00â€“23:00","fri":"09:00â€“23:00","sat":"09:00â€“23:00","sun":"09:00â€“23:00"} → {"mon":"09:00–23:00","tue":"09:00–23:00","wed":"09:00–23:00","thu":"09:00–23:00","fri":"09:00–23:00","sat":"09:00–23:00","sun":"09:00–23:00"}
  - REPAIRS broken characters in day_pass: "Una sesiÃ³n de escalada 10 â‚¬, pies de gato incluidos" → "Una sesión de escalada 10 €, pies de gato incluidos"
- line 13 `g-2fe637b486` — Repair broken characters (UTF-8 read as Windows-1252); the facts are unchanged
  - REPAIRS broken characters in hours: {"mon":"12:00â€“21:00","tue":"12:00â€“21:00","wed":"12:00â€“21:00","thu":"12:00â€“21:00","fri":"12:00â€“21:00","sat":"12:00â€“20:00","sun":"12:00â€“20:00"} → {"mon":"12:00–21:00","tue":"12:00–21:00","wed":"12:00–21:00","thu":"12:00–21:00","fri":"12:00–21:00","sat":"12:00–20:00","sun":"12:00–20:00"}
- line 14 `g-2fed1e9638` — Repair broken characters (UTF-8 read as Windows-1252); the facts are unchanged
  - REPAIRS broken characters in hours: {"mon":"16:00â€“21:00","tue":"08:00â€“21:00","wed":"12:00â€“21:00","thu":"08:00â€“21:00","fri":"12:00â€“21:00","sat":"09:00â€“20:00","sun":"09:00â€“18:00"} → {"mon":"16:00–21:00","tue":"08:00–21:00","wed":"12:00–21:00","thu":"08:00–21:00","fri":"12:00–21:00","sat":"09:00–20:00","sun":"09:00–18:00"}
- line 15 `g-38c15fa8d0` — Repair broken characters (UTF-8 read as Windows-1252); the facts are unchanged
  - REPAIRS broken characters in hours: {"mon":"15:00â€“22:00","tue":"15:00â€“22:00","wed":"15:00â€“22:00","thu":"15:00â€“22:00","fri":"15:00â€“22:00","sat":"10:00â€“20:00","sun":"10:00â€“20:00"} → {"mon":"15:00–22:00","tue":"15:00–22:00","wed":"15:00–22:00","thu":"15:00–22:00","fri":"15:00–22:00","sat":"10:00–20:00","sun":"10:00–20:00"}
- line 16 `g-3b3d7d1cef` — Repair broken characters (UTF-8 read as Windows-1252); the facts are unchanged
  - REPAIRS broken characters in hours: {"thu":"11:00â€“20:00","fri":"11:00â€“20:00","sat":"10:00â€“20:00","sun":"12:00â€“20:00"} → {"thu":"11:00–20:00","fri":"11:00–20:00","sat":"10:00–20:00","sun":"12:00–20:00"}
- line 17 `g-3e1daf2704` — Repair broken characters (UTF-8 read as Windows-1252); the facts are unchanged
  - REPAIRS broken characters in hours: {"mon":"09:00â€“21:00","tue":"09:00â€“21:00","wed":"09:00â€“21:00","thu":"09:00â€“21:00","fri":"09:00â€“21:00","sat":"10:00â€“21:00","sun":"12:00â€“18:00"} → {"mon":"09:00–21:00","tue":"09:00–21:00","wed":"09:00–21:00","thu":"09:00–21:00","fri":"09:00–21:00","sat":"10:00–21:00","sun":"12:00–18:00"}
- line 18 `g-3f9337be1c` — Repair broken characters (UTF-8 read as Windows-1252); the facts are unchanged
  - REPAIRS broken characters in hours: {"mon":"10:00â€“22:00","tue":"10:00â€“22:00","wed":"10:00â€“22:00","thu":"10:00â€“22:00","fri":"10:00â€“22:00","sat":"10:00â€“22:00","sun":"10:00â€“22:00"} → {"mon":"10:00–22:00","tue":"10:00–22:00","wed":"10:00–22:00","thu":"10:00–22:00","fri":"10:00–22:00","sat":"10:00–22:00","sun":"10:00–22:00"}
- line 19 `g-4215c8d0a9` — Repair broken characters (UTF-8 read as Windows-1252); the facts are unchanged
  - REPAIRS broken characters in hours: {"mon":"12:00â€“22:00","tue":"12:00â€“22:00","wed":"12:00â€“22:00","thu":"12:00â€“22:00","fri":"12:00â€“22:00","sat":"09:00â€“21:00","sun":"09:00â€“21:00"} → {"mon":"12:00–22:00","tue":"12:00–22:00","wed":"12:00–22:00","thu":"12:00–22:00","fri":"12:00–22:00","sat":"09:00–21:00","sun":"09:00–21:00"}
- line 20 `g-42f8062a7f` — Repair broken characters (UTF-8 read as Windows-1252); the facts are unchanged
  - REPAIRS broken characters in hours: {"wed":"10:00â€“13:00 / 16:30â€“21:30","thu":"10:00â€“13:00 / 16:30â€“21:30","fri":"10:00â€“13:00 / 16:30â€“21:30","sat":"10:00â€“14:00 / 17:30â€“21:30","sun":"10:00â€“14:00 / 17:00â€“21:00"} → {"wed":"10:00–13:00 / 16:30–21:30","thu":"10:00–13:00 / 16:30–21:30","fri":"10:00–13:00 / 16:30–21:30","sat":"10:00–14:00 / 17:30–21:30","sun":"10:00–14:00 / 17:00–21:00"}
  - REPAIRS broken characters in day_pass: "Entrada dÃ­a adulto (16+) 8 â‚¬, hasta 15 aÃ±os 6 â‚¬" → "Entrada día adulto (16+) 8 €, hasta 15 años 6 €"
- line 21 `g-467aeb2a5b` — Repair broken characters (UTF-8 read as Windows-1252); the facts are unchanged
  - REPAIRS broken characters in day_pass: "Adulto dÃ­a completo 9 â‚¬ (festivos y fin de semana), maÃ±anas 7 â‚¬; infantil 5â€“14 aÃ±os 7 â‚¬" → "Adulto día completo 9 € (festivos y fin de semana), mañanas 7 €; infantil 5–14 años 7 €"
- line 22 `g-48b09ffb21` — Repair broken characters (UTF-8 read as Windows-1252); the facts are unchanged
  - REPAIRS broken characters in hours: {"mon":"10:00â€“22:00","tue":"07:00â€“22:00","wed":"08:00â€“22:00","thu":"07:00â€“22:00","fri":"10:00â€“22:00","sat":"08:00â€“18:00","sun":"08:00â€“18:00"} → {"mon":"10:00–22:00","tue":"07:00–22:00","wed":"08:00–22:00","thu":"07:00–22:00","fri":"10:00–22:00","sat":"08:00–18:00","sun":"08:00–18:00"}
- line 23 `g-51c4fb316f` — Repair broken characters (UTF-8 read as Windows-1252); the facts are unchanged
  - REPAIRS broken characters in day_pass: "Adulto 10 â‚¬, maÃ±anas L-V hasta 15:00 8 â‚¬, niÃ±os (4â€“16) 5 â‚¬" → "Adulto 10 €, mañanas L-V hasta 15:00 8 €, niños (4–16) 5 €"
- line 24 `g-51de64e903` — Repair broken characters (UTF-8 read as Windows-1252); the facts are unchanged
  - REPAIRS broken characters in day_pass: "12 â‚¬/adulto, 10 â‚¬/infantil (6 a 15 aÃ±os)" → "12 €/adulto, 10 €/infantil (6 a 15 años)"
- line 25 `g-524594bd39` — Repair broken characters (UTF-8 read as Windows-1252); the facts are unchanged
  - REPAIRS broken characters in hours: {"mon":"15:00â€“22:00","tue":"08:00â€“22:00","wed":"08:00â€“22:00","thu":"08:00â€“22:00","fri":"15:00â€“22:00","sat":"10:00â€“18:00","sun":"10:00â€“18:00"} → {"mon":"15:00–22:00","tue":"08:00–22:00","wed":"08:00–22:00","thu":"08:00–22:00","fri":"15:00–22:00","sat":"10:00–18:00","sun":"10:00–18:00"}
- … and 46 more (see plan.json)

