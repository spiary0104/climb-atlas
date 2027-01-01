# Check dates for stored hours and prices (2027-01-01)

Covers `2027-01-01-check-dates-01` to `-12`: 1,102 gyms. Product audit item P1-2.

- **What it writes:** the source page and the check date, and nothing else. Hours and prices are restated unchanged, which the importer requires.
- **Where the dates come from:** the October 2026 import record that supplied the values. 1,099 say 2026-10-04, 1 says 2026-10-05, 2 say 2026-10-06.
  The dates are when the page was read then. Nobody re-read the hours on 2027-01-01.
- **Which gyms:** live hours, price and visitor facts must all equal one October record, and no source may be stored yet.
- **Links:** every source page was requested on 2027-01-01. 59 refused automated requests (403) and 1 gave a server error (500, klatterdomen.se); those gyms are kept.

## Left out (27 gyms, still without a date)

| Gym | Country | Why |
|---|---|---|
| Northern Problems (`g-039b6ea9b5`) | GB | no check date written in the October record |
| BOUBA Boulder Baden (`g-17adf20ff5`) | CH | source page no longer exists: https://boulder-baden.ch/oeffnungszeiten-preise/ |
| BOULBAKA2 (`g-1c0ffa88fd`) | JP | source page is http only (the database accepts https) |
| Free Climbing Palermo (`g-569cef7574`) | IT | no check date written in the October record |
| Urban Climbing Rehovot (`g-6e5ed8fefe`) | IL | source page no longer exists: https://www.uclimb-en.com/rehovotb |
| Climbing Gym GIRI.GIRI (`g-758d79d131`) | JP | source page did not open (UND_ERR_CONNECT_TIMEOUT): https://climbing-girigiri.com/gym-info/fee-hours/ |
| Örebro Klättergym (`g-84c25ac496`) | SE | source page no longer exists: https://www.orebroklattergym.se/priser-och-oppettider/ |
| Klätterverket Sickla (`g-90fdca529c`) | SE | source page no longer exists: https://klatterverket.se/sickla/ |
| El Roko (`g-9be2fb9806`) | ES | source page did not open (ERR_TLS_CERT_ALTNAME_INVALID): https://elroko.com/ |
| Biwak Climbing - Derio (`g-c413cc2f48`) | ES | source page did not open (UND_ERR_CONNECT_TIMEOUT): https://biwakexperience.com/ |
| Urban Climbing Jerusalem (`g-cea6787feb`) | IL | source page no longer exists: https://www.uclimb-en.com/jerusalemb |
| Kletterwerk Radolfzell (`seed-1032`) | DE | source page did not open (CERT_HAS_EXPIRED): https://www.kletterwerk.de/ |
| Kletterzentrum Saarbrücken (`seed-1038`) | DE | source page is http only (the database accepts https) |
| Minimum - Flüela Zürich (`seed-1292`) | CH | source page no longer exists: https://minimum.ch/bouldern/neue-preise/ |
| Minimum - Zürich Leutsch (`seed-1293`) | CH | source page no longer exists: https://minimum.ch/bouldern/neue-preise/ |
| AADED Escalando (`seed-1518`) | AR | source page is http only (the database accepts https) |
| Salt Pump Newburyport (`seed-308`) | US | source page no longer exists: https://www.saltpumpclimbing.com/newburyport-massachusetts/rates/ |
| The El Dojo (`seed-313`) | US | source page is http only (the database accepts https) |
| Alpine (`seed-317`) | US | source page did not open (TimeoutError): https://climbatalpine.com/ |
| Climbing Gym Adsummum (`seed-419`) | JP | source page is http only (the database accepts https) |
| CAIRN Climbing Gym (`seed-420`) | JP | source page is http only (the database accepts https) |
| Climbing Gym B'nuts (`seed-441`) | JP | source page is http only (the database accepts https) |
| Moment Izumi (`seed-442`) | JP | source page is http only (the database accepts https) |
| Switch Climbing Gym (`seed-443`) | JP | source page is http only (the database accepts https) |
| Quail Climbing Gym (`seed-454`) | JP | source page is http only (the database accepts https) |
| The Pool - Climb Newcastle (`seed-924`) | GB | source page no longer exists: https://www.climbnewcastle.com/centres/prices |
| The Valley - Climb Newcastle (`seed-925`) | GB | source page no longer exists: https://www.climbnewcastle.com/centres/prices |
