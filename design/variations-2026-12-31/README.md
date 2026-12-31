# Asset variations, 2026-12-31

Seven assets, two variations each (A and B), for the owner to choose from. **Nothing here is used by the app yet.**

All artwork was generated in Higgsfield (`gpt_image_2_6`) from the existing Bouldeer stamps, badges, deer poses and banner as
references: 26 images, 40 credits (two stamps were redone). Afterwards the colours were matched to the brand palette
(DESIGN.md 1A), white backgrounds were made transparent and sheets were split into single files. Captions, the Bouldeer name and the
app screenshots are real text and real screens placed on top (`layout.html`), because image models garble them.

| Folder | A | B |
|---|---|---|
| `1-no-photo` | Climbing wall corner | Gym front |
| `2-link-preview` (1200×630) | Cream, travelling deer and wall map | Forest, deer on its boulder |
| `3-city-stamps` Beijing | Temple of Heaven | Great Wall |
| Guangzhou | Canton Tower | Zhenhai Tower |
| Shenzhen | Ping An Finance Centre | Civic Center |
| Chengdu | Anshun Bridge | West Pearl Tower |
| Hong Kong | Junk boat and skyline | Clock Tower and ferry |
| Paris | Eiffel Tower | Arc de Triomphe |
| `4-badges` (8 locked badges) | Grey with a padlock | Outline waiting to be filled |
| `5-store-screenshots` (5 at 1080×1920) | Cream | Forest |
| `6-icons` (12) | Line | Colour |
| `7-profile-pictures` (6) | Deer | Climbing emblems |

`preview.png` in most folders shows both variations together. The name and date on the stamps there are samples.

Before use: stamps, badges and icons need tracing to SVG (`design/tools/trace_mascot.py`); stamps also need a `CITY_STAMPS` row and a
metro; deer profile pictures and a page of locked badges need a DESIGN.md 12.2 decision. The no-photo picture must never stand in for
a real photo of a gym; `1-no-photo/photo-permission-messages.md` has two unsent messages asking gyms for real ones.
