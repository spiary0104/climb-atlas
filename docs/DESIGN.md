# Bouldeer — Design & UX Implementation Specification

*Version 1.1 · 26 September 2026 (Brand Pass: the deer's palette, marks and placement; §1A, §12.0) · Version 1.0 · 25 September 2026.*
*Source decisions: the critical design review (hybrid B + A + C-limited), the design strategy, the research reports, and the concept boards. Reviewed against the current codebase: vanilla HTML/CSS/JS, MapLibre GL + supercluster, Supabase (PostgREST + RLS), 2,127 gyms.*

This file is the single reference for all UI work on Bouldeer, web now and the native app later. It is written as decisions, not discussion. If an implementation choice cannot be traced to a section here, question it before building it.

---

## 0. Decision summary

### 0.1 Non-negotiable Design DNA

These fourteen constraints govern every screen. They are not up for reinterpretation during implementation.

1. **Paper for reading, rock for finding.** Documents (gym pages, region pages, logbook, profile, forms) sit on cream surfaces. The map and its immediate controls sit on rock-black. Nothing else is dark; nothing on the map canvas is cream except floating cards and controls.
2. **Density is a feature.** Any list that can exceed twenty items defaults to 56px rows. Photo cards are for first looks and heroes, never for scale.
3. **Missing data is invisible, not placeholdered.** A section with no data does not render. The only substitute is one contribution prompt per page.
4. **Cream first; the deer's colours carry the identity.** Cream is the dominant surface. Forest is the one UI accent (primary action, active state, selected pin). Fawn and bark are the deer's own colours: marks, the seal, placeholders and brand labels, never controls or large fills. Mustard means collecting: START, stamps, session days, milestones, the saved ring. Climb types own their three colours and mean nothing else.
5. **Hairlines for data, the object line for things, two shadows only.** Rows, tables, inputs and panels use 1px hairlines. Objects you pick up or collect (the primary button, START, cards, the peek card, place tiles, the seal, stamps) carry the 1.5px ink object line, the deer's outline translated into UI. `shadow.raised` is for the peek card over the map; `shadow.overlay` is for sheets and dialogs. No card, tile or row casts a shadow.
6. **One radius factor: 6 / 10 / 14 / 20.** Pills only on filter chips and the primary button.
7. **Serif for names, sans for everything, figures tabular.** Fraunces at 18px and above for wordmark, page titles, region names and stamps. Inter for the interface. Tabular figures on every number. No third family.
8. **Every place has a URL.** Gyms, regions, cities and profiles are pages, never popups or modals.
9. **The map and the list are one view.** The list is scoped to the viewport with a visible count; selection is synced both ways; on mobile the list is a persistent three-stop sheet, never a separate screen.
10. **Provenance is always visible and always quiet.** A small mark on the card, one line on the page, never a badge that competes with the name.
11. **The deer is the brand, not a sticker.** Cute character, mature interface: the deer supplies the personality, the Field Guide supplies the credibility. The deer appears as a brand mark (app icon, favicon, wordmark lockup, START, the seal and default avatar, stamps) and as full-body art only at spot size in first-run empties, empty / offline / not-found screens (owner decision 2026-12-24), milestones and the passport (§12.2). Never in forms, validation errors, moderation, the map canvas or dense lists; one character appearance per screen besides START. Never larger than the primary action. Motion only on the stamp landing and the milestone reveal.
12. **The stamp is the souvenir.** Check-in → stamp → passport → share card. First release.
13. **Indoor first in vocabulary, place-agnostic in structure.** Copy and imagery speak gym. Page structure works for a crag with different fields. Photo placeholders use the deer art's holds boulder; contour texture only on the passport and travel moments.
14. **Tokens are the product.** Every colour, radius, shadow, size and duration is a named semantic role in one file that web and app both read. Components never reference a raw value.

### 0.2 Approved implementation decisions

- Primary visual language is **Field Guide** (cream, ink hairlines and the object line, serif display, stamps, the deer; boulder placeholders). **Chalk & Rock** supplies the dark map, 56px rows, moderation, stats and every data-heavy surface. From **Companion** only the raised START face and the milestone celebration sheet are adopted; every other Companion element is rejected (rounded display face, pill-everything, tinted icon tiles, ambient card shadows, light basemap, search-bar avatar).
- Typography: Fraunces (display) + Inter (interface). Space Grotesk and Space Mono are retired.
- Colour roles: cream document surfaces, rock-black map, forest green accent, fawn and bark (the deer's colours) for identity and warmth, mustard for START/collecting/stamps/celebrations, ember orange demoted to the boulder climb-type colour, ink for text, outlines and hairlines.
- Map: the existing dark CARTO basemap is retained for Explore; mini maps on document pages are paper-toned (§8). Pins are type-coloured teardrops with an ink outline; 16px at city zoom, 6px dots below zoom 11; clusters are cream discs with an ink count. The per-region colour palette is deleted.
- Navigation: five areas (Explore · Regions · Log · Me, plus START on mobile). Passport lives inside Me at launch.
- Routing: real URLs for gyms, regions, cities, profiles via the History API with a hash fallback.
- Check-in is a first-release feature, stored in its own table, producing a stamp and a passport.
- The codebase is evolved, not rewritten: `index.html`, `css/style.css`, `js/app.js` are retained and split into modules where a section grows.

### 0.3 First-release features (this redesign)

Gym pages with real URLs; viewport-scoped map/list with "N gyms in view"; mobile persistent bottom sheet; designed no-photo placeholder; one icon system replacing emoji; consolidated button system; type-colour-only pins; removal of the region palette; cream surfaces against the dark map; check-in with stamp and passport; search across gym/city/region/country; region and city pages; provenance indicators; the existing logbook re-skinned (not redesigned); moderation queue re-skinned to the dense-row system.

### 0.4 Optional enhancements (after first release, only when asked for)

Warm custom basemap; hover synchronisation refinements beyond the basic card↔pin highlight; grade-system normalisation in the logbook; achievements beyond the passport's own milestones; facilities and hours data model plus the contribution flow to populate it.

### 0.5 Deferred (do not build in this redesign)

Five-photo mosaic hero; full-body mascot animation; photo or session feed; live "who's climbing now"; paper-grain textures; 3D/terrain layers; a command palette beyond good search; per-gym colour systems before a routes UI exists; public profiles with handles (see open decisions).

### 0.6 Open decisions requiring the owner's input

Listed in §19. None blocks Phase 1.

---

## 1. Bouldeer design foundation

### 1.1 The idea

Bouldeer is a guidebook to climbing places with a map inside it, kept by a deer who climbs. That sentence produces every visual rule. A guidebook is paper: cream, hairlines, a serif for names, dense tables where the data is dense. Finding a place is terrain: dark, quiet, precise, with the pins as the only colour. Moving between the two is what a climber does on a trip, and the check-in stamp is the mark left behind. The three source concepts survive in exactly those roles: Field Guide is the paper, Chalk & Rock is the terrain, and Companion contributes the one warm gesture (the character on the START button and at milestones) that makes the transition human.

### 1.2 Why it is one system, not three

Every choice derives from a single split, surface versus map, and each side has one set of rules:

| | Paper (documents) | Rock (map) |
|---|---|---|
| Canvas | `surface.canvas` cream | `map.canvas` rock-black |
| Text | ink | rock-light |
| Borders | 1px ink hairline | 1px rock hairline |
| Accent | forest | forest (selected pin, locate) |
| Type | Fraunces titles, Inter body | Inter only |
| Density | dense rows for lists; generous for pages | dense |
| Colour | type colours on tags only | type colours on pins only |
| Character | START face, first-run, milestones, passport | never |

Floating elements over the map (peek card, controls, cluster discs) are paper objects placed on rock: cream, hairline, `shadow.raised`. That is the only place the two meet, and it is where the contrast does its work.

### 1.3 What is explicitly excluded

Rounded display faces; pills on anything but chips and the primary button; shadows on cards, tiles or rows; tinted icon tiles; ambient glows; light basemaps in Explore; textures on surfaces; hero-sized character art in product; full-bleed photos on cards; region-coloured anything; emoji as icons; a third type family; instructional banners; a legend panel.

### 1A. Brand identity (Brand Pass, 26 Sep 2026)

**Direction:** cute character + mature Field Guide interface. The deer provides cuteness and personality; cream paper, ink structure, Fraunces names and dense data provide maturity. Not childish UI, giant rounded cards, pastels, cartoon controls, points everywhere or saturated panda-style colour.

**Source of truth for the character:** `design/mascot/deer/` (the owner's ten renders; README maps each pose to its role). Product art is flat-vector derived from it, never a new character (§12.0).

| Level | What | Owner |
|---|---|---|
| Identity | Head lockup, BOULDEER seal, antler crest, app icon, favicon | the deer |
| Voice | Cream paper, Fraunces names, ink structure, hairlines, guidebook pages | Field Guide (B) |
| Warmth | Fawn and bark in marks, placeholders, brand labels, the seal; never large surfaces | the deer's palette |
| Action | Forest: primary buttons, active states, links, selected pin | UI accent |
| Collecting | Mustard: START, stamps, session days, milestones, saved ring | Concept C, selectively |
| Tools | Dark Explore map, 56px rows, moderation, stats | Chalk & Rock (A) |
| Data | Ember, lake, plum on pins and type tags only | climb types |

**Marks** (all in the repo, all traced from `design/mascot/deer/head-on-boulder.png` or the passport emblem):

- **Head** `assets/mascot/head.svg`: colour, the head peeking over the holds boulder. START (44px, in a cream medallion on the mustard disc), wordmark lockup (28px), default avatar (32px, compact seal: fawn-cream disc, 1.5px ink ring, no lettering), seal centre.
- **Lockup**: head + "Bouldeer" in Fraunces 600 SOFT 100, 8px gap. Top bar and static pages. The head is decorative; the word is the name.
- **BOULDEER seal**: ring + arched Fraunces caps + head + antler crest at the foot. In the app it is inline SVG with live text (`js/modules/brand.js sealSvg`, colour and mono); static outlined files `assets/brand/seal.svg`, `seal-mono.svg` for marketing, the native app and off-browser share cards. Minimum 88px (`--size-seal`); below that use the compact seal. Wording: BOULDEER only.
- **Antler crest** `assets/brand/antlers.svg`: two antlers from one base (the passport emblem in the source art). Single ink via currentColor; the passport emblem (mustard on forest), badge and notification icon, seal foot.
- **Stamp head** `assets/mascot/stamp-head.svg`: single ink, two line weights, no boulder. Stamps, the mono seal, the passport grid.
- **App icon** `icons/icon.svg` (fills the tile), `icons/icon-maskable.svg` (80% safe zone), PNG 192/512/maskable-512 and `apple-touch-icon.png` (180): the full cream head-on-boulder on fawn-cream. **Favicon** `icons/favicon.svg`: the simplified head (no boulder) on a fawn-cream tile, legible at 16px.
- **Platform colours**: `theme-color`, manifest `theme_color` and `background_color` are cream (`paper.2`); the splash is cream with the icon.
- Marks sit on cream or paper; on rock they sit inside a cream tile or medallion, never directly on the dark map.

---

## 2. Design tokens

### 2.1 Architecture

Three layers. Components reference **only** the third.

1. **Primitives** — raw ramps, named by hue and step. Never used in component CSS.
2. **Semantic roles** — `category.property.modifier` (e.g. `color.text.muted`, `color.border.strong`, `shadow.overlay`). Themed: the same role resolves differently on paper and rock.
3. **Component tokens** — only where a component needs a value that is not a plain role (e.g. `pin.size.city`). Kept to a minimum.

Storage: one source file `design/tokens.json` (W3C Design Tokens format) generates `css/tokens.css` (custom properties) for the web and is consumed directly by the native app later. Until a build step exists, `css/tokens.css` is hand-maintained and `tokens.json` mirrors it; the two must not drift.

CSS naming: `--{category}-{property}-{modifier}` (e.g. `--color-text-muted`). Theme scoping: `:root` carries paper values; `[data-theme="rock"]` (applied to the map region only) overrides the surface, text and border roles.

### 2.2 Primitives

Warm neutrals (paper → rock), 12 steps, OKLCH-generated, validated for APCA contrast between step pairs 1/11, 2/11, 3/12, 9/1.

```
paper.0  #FFFCF4   paper.6  #BFB7A6
paper.1  #FAF5EA   paper.7  #9C9484
paper.2  #F6F0E3   paper.8  #6F6A5E
paper.3  #EEE6D6   paper.9  #4A463E
paper.4  #E2DCCE   paper.10 #2F2C27
paper.5  #D5CEBE   paper.11 #1B1916
```

Ink (text and hairlines on paper):

```
ink.12 #22312A   ink.9 #5E6E64   ink.7 #8A968E   ink.4 #C6CDC8
ink.alpha.08  rgba(34,49,42,0.08)
ink.alpha.20  rgba(34,49,42,0.20)
ink.alpha.40  rgba(34,49,42,0.40)
ink.outline   #171B16   the deer art's outline: illustrations, marks, stamps
```

Rock (map neutrals):

```
rock.0 #1B1916   rock.3 #35312B   rock.6 #7A7366   rock.9 #F1EDE4
rock.1 #23211D   rock.4 #433E36   rock.7 #A39C8F
rock.2 #2B2823   rock.5 #5A544A   rock.8 #CFC8BA
```

Forest (UI accent; the spruce of the deer's clothes and passport):

```
forest.1 #EEF3EF  forest.4 #A2BCA8  forest.7 #3B5E47  forest.9 #243A2C
forest.2 #DDE7DF  forest.5 #6A8C72  forest.8 #2F4B39  forest.10 #182820
forest.3 #C3D4C7  forest.6 #52705A
```

Mustard (START, collecting, stamps, celebration; the art's holds, flag and passport emblem):

```
mustard.1 #FCF4E0  mustard.3 #EFD290  mustard.5 #DDA23A  mustard.7 #8A6412
mustard.2 #F7E6BC  mustard.4 #E6BC5C  mustard.6 #C08A22  mustard.8 #74540E
```

Fawn (the deer's coat, measured #DD9F53) and bark (antlers and hooves, measured #754D33): identity and warmth, never controls or large fills:

```
fawn.1 #F9EEDB  fawn.2 #F2DFC0  fawn.3 #EBC596  fawn.5 #DD9F53  fawn.8 #8A5A26 (text-safe, 5.2:1 on paper.2)
bark.3 #B08A6E  bark.5 #754D33  bark.7 #52341F
```

Climb-type hues (three, distinct from the accent):

```
ember.3 #F5C4AC   ember.5 #E2793F   ember.7 #8A3F17      (boulder)
lake.3  #BFD7E6   lake.5  #3F7FA6   lake.7  #2C5C7A      (top rope)
plum.3  #DCC4D9   plum.5  #8A4E7A   plum.7  #63365A      (lead)
```

Status:

```
brick.5 #B8452B  brick.1 #FBEAE5     (danger)
```

Stamp ink is forest (`stamp.ink` = forest.8) with a mustard emblem, as on the deer's passport; the brand has no red.

Primitive values may be regenerated for contrast, but the *roles* below must keep their meaning.

### 2.3 Semantic roles — colour

Paper theme (`:root`):

```
--color-surface-canvas      paper.2     page background
--color-surface-default     paper.0     cards, sheets, panels
--color-surface-subtle      paper.1     grouped list backgrounds, table stripes
--color-surface-raised      paper.3     selected row, hover on dense rows
--color-surface-inverse     rock.0      tooltips, the map region

--color-text-primary        ink.12
--color-text-secondary      ink.9
--color-text-muted          ink.7       captions, placeholders (≥ 4.5:1 on paper.0 only at 12px+ regular; use ink.9 below that)
--color-text-inverse        rock.9
--color-text-link           forest.7
--color-text-on-accent      paper.0
--color-text-on-collect     ink.12
--color-text-brand          fawn.8      brand eyebrows and non-form section labels

--color-border-subtle       ink.alpha.20   default hairline
--color-border-strong       ink.12         primary button, selected card, focused input
--color-border-divider      ink.alpha.08   inside grouped lists

--color-accent-solid        forest.7
--color-accent-hover        forest.8
--color-accent-pressed      forest.9
--color-accent-subtle       forest.1       selected chip background, active tab tint
--color-accent-text         forest.8

--color-collect-solid       mustard.5      START, stamps, session days, milestones, saved ring
--color-collect-subtle      mustard.1
--color-collect-muted       mustard.3
--color-collect-text        mustard.7      (4.7:1 on paper.2)

--color-status-success      forest.6       --color-status-success-subtle forest.1
--color-status-warning      mustard.6      --color-status-warning-subtle mustard.1
--color-status-danger       brick.5        --color-status-danger-subtle  brick.1
--color-status-info         lake.5         --color-status-info-subtle    lake.3

--color-focus-ring          forest.5    (3.3:1 on paper.2)
```

Brand and stamps (theme-independent):

```
--color-brand-fawn          fawn.5      marks, seal ring, illustration
--color-brand-fawn-muted    fawn.3
--color-brand-fawn-subtle   fawn.1      compact seal, START medallion, placeholder ground
--color-brand-bark          bark.5      antler crest, placeholder initial
--color-brand-bark-muted    bark.3
--color-brand-outline       ink.outline
--color-stamp-ink           forest.8
--color-stamp-emblem        mustard.5
```

Rock theme (`[data-theme="rock"]`, the map region and its controls):

```
--color-surface-canvas      rock.0
--color-surface-default     paper.0    floating cards over the map stay paper
--color-surface-subtle      rock.1
--color-surface-raised      rock.2
--color-text-primary        rock.9
--color-text-secondary      rock.7
--color-text-muted          rock.6
--color-border-subtle       rock.3
--color-border-strong       rock.9
```

Climb types (never re-used for any UI meaning):

```
--color-type-boulder        ember.5    --color-type-boulder-subtle ember.3
--color-type-toprope        lake.5     --color-type-toprope-subtle lake.3
--color-type-lead           plum.5     --color-type-lead-subtle    plum.3
--color-type-board          rock.6     --color-type-board-subtle   paper.4   (board room: training boards only, 2026-12-25)
```

Provenance (quiet by design; text-only roles, no fills):

```
--color-provenance-community    ink.7     "community-added"
--color-provenance-verified     forest.6  "community-verified", "verified"
--color-provenance-pending      mustard.7 moderator-only surfaces
```

Map:

```
--map-canvas                rock.0
--map-pin-outline           ink.12
--map-pin-selected-ring     forest.5
--map-pin-saved-ring        mustard.5
--map-pin-climbed-ring      forest.6
--map-pin-checkedin-fill    forest.7      inner dot
--map-cluster-fill          paper.0
--map-cluster-text          ink.12
--map-cluster-border        ink.12
--map-label-text            rock.8
--map-label-text-secondary  rock.7        state tier (light map: ink.9)
--map-control-surface       paper.0
--map-control-border        ink.alpha.20
--map-star                  rock.8 (light map: bark.3)   star field behind the globe
--map-paper-land/-line/-road/-water/-label/-tint   paper mini maps on document pages (paper.1, paper.5, paper.0, forest.2, ink.9, fawn.3)
--placeholder-ground/-boulder/-line/-hold-a/-hold-b/-letter   the boulder placeholder (fawn.1, paper.0, fawn.3, forest.3, mustard.3, bark.5)
```

Interaction states, expressed as modifiers rather than separate colours: `hover` uses `surface.raised` on rows and `accent.hover` on filled buttons; `pressed` uses `accent.pressed` and a 0.98 scale; `disabled` uses 40% opacity, never a grey; `focus-visible` uses a 2px `focus-ring` outline offset 2px.

### 2.4 Semantic roles — typography

```
--font-display   "Fraunces", Georgia, "Times New Roman", serif
--font-display-soft   "SOFT" 50     (all Fraunces; set once on body, Inter ignores it)
--font-wordmark-soft  "SOFT" 100    (the wordmark and seal lettering)
--font-text      "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif
--font-features-numeric  "tnum" 1, "lnum" 1

--type-display-xl   40px / 44px / 600 / -0.01em   (desktop gym & region titles)
--type-display-lg   28px / 32px / 600 / -0.005em  (mobile page titles, desktop section heroes)
--type-display-md   22px / 28px / 600            (card-group headings, sheet titles)
--type-display-sm   18px / 24px / 600            (smallest serif; gym name on photo card)
--type-text-lg      16px / 24px / 400            (page body)
--type-text-md      14px / 20px / 400            (interface default)
--type-text-sm      13px / 18px / 400            (meta, secondary)
--type-caption      12px / 16px / 500            (labels, timestamps)
--type-micro        11px / 14px / 600            (type tags, count badges only)
--type-label        12px / 16px / 600 / +0.02em  (section labels, sentence case)
```

Weights available: Fraunces 500, 600 (never 700 in product); Inter 400, 500, 600 (never 700 in product). Text weights 500/600 are for emphasis and controls; body is always 400.

### 2.5 Spacing, radii, shadows, motion, sizes

```
--space-1 4px  --space-2 8px  --space-3 12px  --space-4 16px
--space-5 24px --space-6 32px --space-7 48px  --space-8 64px

--radius-sm 6px   inputs, tags, thumbnails
--radius-md 10px  buttons, dense-row thumbnails, small cards
--radius-lg 14px  cards, popovers, peek card
--radius-xl 20px  sheets, dialogs
--radius-pill 999px  filter chips, primary button, START only

--shadow-raised   0 2px 8px rgba(27,25,22,0.14), 0 1px 0 rgba(27,25,22,0.06)
--shadow-overlay  0 20px 48px -16px rgba(27,25,22,0.32), 0 4px 12px rgba(27,25,22,0.10)

--motion-fast 120ms   hover, pressed
--motion-base 180ms   state changes, chip toggles
--motion-slow 240ms   sheet snap, popover open
--motion-reveal 320ms stamp landing, milestone sheet (the only two "expressive" motions)
--ease-standard cubic-bezier(0.2, 0, 0, 1)
--ease-out      cubic-bezier(0, 0, 0.2, 1)
--ease-stamp    cubic-bezier(0.34, 1.4, 0.64, 1)   overshoot, stamp landing only

--size-touch-min 44px
--size-row-dense 56px
--size-thumb-dense 40px
--size-tabbar 84px (56px + safe-area)
--size-topbar-desktop 64px
--size-start-button 60px
--size-mascot-spot 96px  (max in-product character size except milestone sheet)
--size-mascot-milestone 160px
--size-mark-lockup 28px    --size-seal 88px
--border-width 1px (hairline)    --border-width-object 1.5px (the object line, §4.2)
```

Component tokens (the short list that earns them):

```
--pin-size-city 16px      --pin-size-dot 6px      --pin-zoom-dot-max 11
--cluster-size 32px       --cluster-max-zoom 15   (force individual pins above)
--sheet-snap-peek count line     --sheet-snap-half 52%   --sheet-snap-full 92%
--card-photo-ratio 4 / 3  --hero-photo-ratio 16 / 9
```

### 2.6 Native-app consumption

`tokens.json` uses `$type` and `$value` per the W3C format with `paper` and `rock` as theme sets; iOS reads it into a `Color`/`Font` extension, Android into a `MaterialTheme` override. Nothing in the role layer is web-specific: no `rem`, no `vw`, no CSS shorthand. Shadows are expressed as `{offsetY, blur, spread, color}` objects in JSON and compiled to CSS strings.

---

## 3. Typography

**Fraunces** is the display voice and appears only at `display-sm` (18px) and above, in weight 500 or 600, for: the wordmark, page titles (gym, region, city, profile, log), section heroes ("84 gyms in view · Sydney"), the gym name on photo cards, sheet titles, the stamp text and share card, and the number on stat tiles. Optical size axis left at auto. Never in buttons, chips, labels, table cells, inputs, or any text below 18px. Never italic in product.

**Inter** carries everything else: navigation links, buttons, chips, body, meta, captions, tables, forms, the dense row (name at `text-md` 600, meta at `text-sm` 400). `font-feature-settings: "tnum", "lnum"` is set on any element that shows a number that can change (counts, distances, prices, grades, dates, times, stats). Letter-spacing is 0 except `type-label` (+0.02em) and `display-xl` (−0.01em).

**Scale** is the ten steps in §2.4. Line-heights are fixed pixels, not unitless, so rows and rhythm stay predictable. No sizes outside the scale; if one seems needed, the layout is wrong.

**Weights:** body 400; emphasis and controls 500/600; display 600, 500 for large hero numbers. 700 does not exist in the product.

**SOFT axis:** Fraunces is loaded with its `SOFT` axis (50–100); display text uses SOFT 50 and the wordmark and seal lettering SOFT 100, so the serif's terminals round off to sit with the deer's shapes. The seal and stamp lettering (arched caps, sized in SVG units inside a mark of at least 88px) is the only serif below 18px.

**Fallbacks:** Fraunces → Georgia → serif; Inter → system-ui stack. Fonts are self-hosted (`css/fonts.css`, copied from Google Fonts `css2`) with `display=swap` and only the weights listed (Fraunces 500–600 with the `opsz` and `SOFT` axes: `Fraunces:opsz,wght,SOFT@9..144,500..600,50..100`; Inter 400/500/600). `font-synthesis: none`. For the native app the same two families are bundled.

**Retired:** Space Grotesk (all uses become Inter 600 or Fraunces per the rules above), Space Mono (all uses become Inter with tabular figures). `--font-mono` is deleted from the tokens.

---

## 4. Shape, surface and depth

### 4.1 Radius

Four values from one factor, applied by element class:

| Radius | Elements |
|---|---|
| 6px `sm` | inputs, textareas, selects, type tags, dense-row thumbnails, static map thumbnails, provenance marks |
| 10px `md` | secondary and tertiary buttons, icon buttons, small cards (stat tiles), popovers ≤ 240px wide |
| 14px `lg` | photo cards, peek card, region cards, panels, popovers > 240px |
| 20px `xl` | bottom sheet (top corners), dialogs, side sheets |
| pill | filter chips, applied-filter chips, the primary button, the START button, avatars (circular) |

Nested radii step down one level (a 14px card contains 10px buttons and 6px inputs). Nothing is fully rounded except the pill list and circular avatars. Checkboxes are 4px (outside the scale, platform convention); switches are pill by platform convention.

### 4.2 Hairlines

Default border is 1px `color.border.subtle` (ink at 20%) on rows, tables, inputs, chips and panels. **The object line** is 1.5px full ink (`--border-width-object` + `color.border.strong`) on things you pick up or collect: the primary button, START, photo cards, carousel cards, the peek card, place tiles, the seal and stamps. Hover on an object changes its surface (`surface.subtle`); selection adds a 1.5px ink outline offset 1px. The Brand Pass restored this Concept B line (v1.0 had normalised it to 1px): it is the deer's outline translated into UI. Dividers inside grouped lists use `border.divider` (8%). Borders are never coloured with the accent except on the selected map pin ring.

### 4.3 Shadows

Exactly two:

- `shadow.raised` — floating objects over the **map only**: the peek card, the map control stack, the "Search as I move" toggle, the mobile search field over the map. Not on anything on paper.
- `shadow.overlay` — sheets (bottom and side), dialogs, popovers/menus.

Forbidden: shadows on cards, rows, tiles, buttons, chips, inputs, the top bar, the tab bar (it uses a top hairline), section panels, or any element on a paper surface. Hover states change surface colour or border, never elevation.

### 4.4 Surfaces

Paper surfaces are flat. No gradients, no noise, no grain, no texture. The contour-line texture is a component (the placeholder and the passport background), not a surface treatment. Rock surfaces are flat too; the map style provides all texture.

---

## 5. Colour

### 5.1 Hierarchy

1. **Cream** — `surface.canvas` `#F4F1EA` and `surface.default` `#FFFDF8`. Every document.
2. **Rock-black** — `map.canvas` `#1B1916`. The map region and the controls physically inside it. Also `surface.inverse` for tooltips.
3. **Forest green** — the single UI accent. Primary button fill, active tab underline, selected chip fill, selected pin ring, focus ring (lighter step), links.
4. **Mustard** — collecting: START, calendar session days, the stamp emblem and passport stamp field, the celebration sheet's title colour, the saved-pin ring. Nowhere else.
4a. **Fawn and bark** — the deer's colours: marks, the seal, placeholders, brand eyebrows (fawn.8 text), the antler crest. Never on controls, never as large fills, never as status.
5. **Climb types** — ember orange (boulder), lake blue (top rope), plum (lead). On pins and type tags only. Never on buttons, headings, backgrounds or status.
6. **Ink** — `#22312A`. All text on paper, all hairlines (via alpha), the pin outline, the cluster count.

### 5.2 Rules

- Components use roles, never primitives. A grep for `#` in component CSS should return zero hits outside `tokens.css`.
- One filled-accent action per surface. If a second primary button appears on one screen, one of them is wrong.
- Status colours appear only in status components (inline validation, toasts, the open/closed dot, provenance text). Success is not the accent; it happens to share a hue family and that is acceptable because it never fills a button.
- The region palette (`--au-nsw`, `--de-bayern`, all 60+ `--xx-yyy` variables and the `--chip` custom property mechanism) is deleted. Region is text.
- Dark mode for paper surfaces is out of scope for this redesign; the rock theme exists only for the map. A future full dark theme derives from the same ramps read in reverse.

### 5.3 Contrast targets

Text ≥ 4.5:1 (APCA Lc 60 preferred) at all sizes; large display ≥ 3:1. `text.muted` on `surface.canvas` passes only at 12px 500 or larger; below that use `text.secondary`. Type-colour tags carry a text colour of the type's step 7 on step 3 background, which passes; never white text on step 5.

---

## 6. Navigation and information architecture

### 6.1 Areas

| Area | Desktop | Mobile | Auth |
|---|---|---|---|
| **Explore** `/` | split map + list | full-bleed map + sheet | public |
| **Regions** `/in/…` | index of countries → regions → cities, each a page | same pages, single column | public |
| **Gym** `/gym/{slug}` | page | page | public |
| **Log** `/log` | page (calendar + sessions) | page | signed in |
| **Me** `/me` | page with sections: Saved · Climbed · Passport · Settings | page | signed in |
| **START** | not a nav item (action available on gym pages and Log) | raised centre button → log/check-in sheet | signed in |
| **Add a gym** `/add` | page on desktop | full-screen sheet | signed in |
| **Moderation** `/mod` | page, dense rows, desktop-first | works but not optimised | moderators |
| About / Privacy / Terms | pages, footer links | pages | public |

Passport is a section of Me at `/me/passport` at launch, not a top-level area; it graduates to a tab only if usage justifies it. Public profiles (`/u/{handle}`) are deferred pending the open decision on handles; `/me` is private.

### 6.2 URL scheme

```
/                              explore (map+list); state in query: ?q=&c=lng,lat,z&t=boulder,toprope&open=1&saved=1
/gym/{slug}                    slug = kebab(name)-kebab(suburb), unique; stored in spots.slug
/in/{country}                  country code lowercase, e.g. /in/au
/in/{country}/{region}         region code lowercase, e.g. /in/au/nsw
/in/{country}/{region}/{city}  city slug, e.g. /in/au/nsw/sydney
/log                           /log/{session-id} for a session detail
/me  /me/saved  /me/climbed  /me/passport  /me/settings
/add                           /gym/{slug}/edit  /gym/{slug}/report
/mod
/about  /privacy  /terms
```

Routing is History API (`pushState`) with a hash fallback (`/#/gym/slug`) when the host cannot rewrite unknown paths to `index.html`. Every page sets `document.title` and `<link rel="canonical">`; gym and region pages render their content into the same shell. Back from a gym page returns to the explore state that was left (query preserved).

### 6.3 What is a page, sheet, dialog, inline or overlay

- **Page:** gym, region, city, log, me and its sections, add-gym (desktop), moderation, legal, about.
- **Sheet:** the mobile list/peek (bottom, persistent, three snaps); All filters (bottom on mobile, side on desktop); log a session / check in (bottom on mobile, dialog on desktop); add-gym on mobile (full-height sheet); sign-in prompt when an action needs it.
- **Dialog:** confirmations (delete a session, reject a submission), sign-in on desktop, share card preview. Never stacked.
- **Inline:** save/climbed toggles, chip toggles, sort, expanding hours, "Know the hours? Add them" prompt, report a problem (expands a small form on the page, does not navigate).
- **Map overlay:** peek card, control stack, "Search as I move" toggle, mobile search field, cluster/pin labels. Nothing else floats on the map.

### 6.4 Desktop navigation

A 64px cream top bar with a bottom hairline: wordmark left (the deer head lockup 28px + "Bouldeer" in Fraunces 600 SOFT 100, 22px), four text links (Explore · Regions · Log · Me) in Inter 500 14px with a 2px forest underline on the active one, a search field (pill, 1px hairline, placeholder "Search gyms, cities, regions", max-width 480px, expands to a results panel — see §9), and on the right a secondary "Add a gym" button and a 32px circular avatar (the user's photo; the compact seal if none: the head in a fawn-cream disc with the ink ring). No count badge, no kebab, no character in the bar besides the icon in the wordmark. Signed-out: the avatar becomes a text link "Sign in". The tagline is gone.

### 6.5 Mobile navigation

An 84px tab bar (56px content + safe-area) on cream with a top hairline: Explore (map icon) · Regions (grid icon) · **START** · Log (book icon) · Me (person icon). Labels always visible, 11px 500, active item in forest with a 600 label. START is a 60px mustard disc with the 1.5px ink object line, raised 26px above the bar, carrying the deer head at 44px in a cream medallion (fawn on mustard alone measures 1.02:1); its label reads "Check in" (2026-10-03; it read "Log", the same word as the Log tab beside it). Tapping START opens a sheet with two actions: "Check in here" (if a gym is selected or nearby) and "Log a session". The tab bar hides while the bottom sheet is at the full snap.

### 6.6 Removed navigation

Header count badge, kebab/"more" menu, Legend panel, hint banner, Saved and Logbook modals, the Pending-review header button (moves to `/mod`, reachable from Me for moderators), About/Privacy/Terms in the header (move to the footer of pages and the Me screen).

---

## 7. Explore, map and list

### 7.1 Desktop layout (≥ 1024px)

Top bar; below it a two-pane layout: list pane 460px on the left (paper theme), map filling the rest (rock theme). At ≥ 1440px the list pane may grow to 520px. No sidebar drawer, no hamburger.

List pane, top to bottom: chip row (horizontal scroll, no wrap), a status line, then the list. The status line reads `**84** gyms in view · Sydney` (count in 600, tabular) with a sort control on the right (Distance · Name · Recently added). When location is unknown, sort defaults to Name and the status line omits the city.

### 7.2 Viewport scoping

The list shows only gyms whose coordinates are inside the current map bounds (padding 0). It re-filters on `moveend`, debounced 150ms. The "Search as I move the map" toggle (top-centre of the map, paper chip with `shadow.raised`) defaults on; when off, a "Search this area" button appears after a pan. The count is always the scoped count. When the viewport contains more than 400 gyms the list shows the first 400 by the active sort with a final row "Zoom in to see all 1,204" — never an infinite alphabetical dump.

### 7.3 Synchronisation

Hover a row → its pin gets the selected ring and scales to 20px; hover a pin → its row gets `surface.raised`. Click a pin → peek card opens over the map, the row scrolls into view and gets the selected border. Click a row → map flies to the gym at max(current, 13), pin selected, peek card opens. Selection persists through zoom until dismissed (Esc, close, click on empty map). Keyboard: rows are focusable buttons; Enter opens the peek card; arrow keys move between rows; Esc closes the peek.

### 7.4 Row and card modes

**Dense row** (default, `--size-row-dense` 56px): 40px thumbnail (photo or placeholder, radius 6) · name (text-md 600, single line, ellipsis) · meta line (text-sm secondary: `Suburb · Region` on one line; type tags as 6px dots before the suburb, not text, when space is tight) · right column: distance (tabular) and the save toggle (28px icon button, 44px hit area). Provenance mark: a 6px ring-dot after the name for community-added (grey) or community-verified (forest); verified shows nothing. Rows are separated by `border.divider`; no card chrome.

**Photo card** (opt-in): 4:3 photo or boulder placeholder with radius 14 on top; below: name (display-sm Fraunces), `Suburb, City · distance`, type tags, and a footer line with the open/closed dot and hours or price when present. Cards sit in a single column in the 460px pane, two columns at ≥ 1440px.

**Toggle:** a segmented control at the end of the chip row (list icon · grid icon), remembered in `localStorage`. Default is rows. The photo-card mode is intended for a first look at a new city, not for working through 300 results; the count line stays visible in both modes.

### 7.5 Search (summary; full spec in §9)

The top-bar field on desktop and the map-top field on mobile. Selecting a city/region/country result recentres the map to that area's fly target and sets a region pill in the chip row ("Sydney ×"). Selecting a gym opens its peek card and centres on it.

### 7.6 Filter chips and the All Filters sheet

Chip row order: Boulder · Top rope · Lead · Open now (only once hours data exists — until then omitted, not disabled) · Saved · Climbed · Checked in · Has photos · **All filters**. Type chips are multi-select and default to all three on (rendered unselected until the user narrows; the "all on" state shows no selected chips). Chips: pill, 32px tall, text-sm 500, 1px hairline; selected = forest fill, paper text. Applied filters that live in the sheet appear as removable pills after the fixed chips.

All filters sheet (side sheet 400px on desktop, bottom sheet on mobile): sections Type, Marks, Photos, and later Facilities; a footer with "Reset" (tertiary) and the primary "Show 84 gyms" whose count updates live. "Clear filters" also appears in the list's filtered-empty state.

### 7.7 Pins

Pin shape: a teardrop 16 × 21px (viewBox 24 × 32) filled with the climb-type colour (first type in the gym's array; multi-type gyms use boulder if present, else top rope), 1px ink outline, a 4px paper dot at the centre. Below zoom `--pin-zoom-dot-max` (11) pins render as 6px filled circles with a 1px ink outline and no drop. At zoom ≥ 14, pins carry a paper label pill with the gym name (Inter 500 12px) if it does not collide (MapLibre symbol collision handles this when pins move to a symbol layer; until then, labels only on selected/hovered).

States, applied as rings outside the outline: **selected** 2px forest ring + scale to 20px + label; **saved** 2px mustard ring; **climbed** 2px forest.6 ring; **checked-in** the centre dot becomes forest.7. Combined states stack in the order selected > saved > climbed. Hover = selected ring without the label.

### 7.7a Stars behind the globe

A quiet star field fills the space around the globe (owner request 2026-12-25): small `--map-star` specks and some four-point stars, at most 6px from centre to tip, at 50-95% opacity. They turn with the globe and hold still otherwise (no twinkle), sit under the map, take no clicks, and are gone once the globe covers the view. Explore only, not the mini maps.

### 7.8 Clusters

supercluster with radius 48, `maxZoom` 15 so individual pins are guaranteed above it. Cluster disc 32px (40px above 99 items) paper fill, 1px ink border, ink count in Inter 600 tabular. No colour by content. Click zooms to the cluster's expansion zoom. The 41 groups of identical coordinates in the data become a spread cluster at `maxZoom` via a 2m deterministic jitter applied at paint time, not in the database.

### 7.9 Mobile layout (< 1024px)

Full-bleed map behind everything. Over the map: the search field (paper pill, `shadow.raised`, 48px tall, 16px from the top safe-area) with a locate icon on its right; below it the chip row (horizontal scroll, padding 16px). The control stack (locate, style) sits right, above the sheet's peek edge.

The **bottom sheet** is paper, radius 20 top corners, 1px top hairline, a 36 × 4px grabber, and it never dismisses. Snap points: **peek** (grabber and the "N gyms in view" line only, so the map is free), **half** 52% (default after a search or region selection), **full** 92% (tab bar hides; a close-chevron appears top-right). Dragging down collapses only when the inner list is scrolled to top. Panning or pinching the map puts the sheet down to peek, and tapping the grabber goes peek → half → peek (full → half) (owner request 2026-10-06: the sheet blocked the map on phones). Tapping a pin sets the sheet to peek and shows a horizontal carousel of photo cards for the tapped cluster or the single tapped gym; swiping the carousel changes the selected pin; tapping the card opens the gym page. The list inside the sheet is dense rows, also right after a search (owner 2026-12-03: four photo cards first filled the half sheet with one gym, mostly placeholders); photo cards stay opt-in via the list-view toggle.

A "Map / List" pill toggle is not used; the sheet's snap points do that job.

### 7.10 Loading, empty and no-photo

Loading: six skeleton rows (or three skeleton cards in card mode) mirroring the row layout; pins fade in at 60% opacity until data arrives; the count shows "…". No spinner, no character.

Empty in viewport: "No gyms in this area yet" + two secondary buttons, "Zoom out" and "Add a gym". Empty from filters: "No gyms match" + "Clear filters". Empty from search: "Nothing for 'xyz'" + "Search a city instead". Each carries its deer (§12.2 tier 4b, 2026-12-24), left out while the first-run backpacker or the offline banner shows. First-ever visit with no home area (no camera in the URL or on this device, and the browser locale's country has no gyms): the character (backpacker pose, 96px) with "Where are you climbing?" and a "Search a city" button above "Worth traveling for", at world/continent zoom only; on desktop the search field is focused (on phones the button opens search, since focusing would cover the map). It ends for good once the person zooms past continent level, picks a place or searches; the camera saved on the first move means the next visit is not a first run. The other first-run empties: Log with no sessions (chalking-up) and /me Saved when nothing is saved or climbed (field-notes); the one-time welcome sheet after a new account's first sign-in (wave-badge, `welcome.js`, 2026-11-23); see §12.2.

First visit on a device (2026-12-24): a card in the list pane, in the sheet on phones, above the rows: the waving deer (72px), "Find a climbing gym wherever you travel", two sentences with the About link (what the map has, hours and prices "where we know them", search in the local language; no stamps), the primary "Search a city" (left out on phones under 700px tall, where it would push the gyms off screen) and a close button. Rendered before the data (no layout shift), shown once, never over the map. The deer and button step aside for the first-run backpacker, the deer for the offline banner; while the card is open the list empties carry no deer.

No photo: the boulder placeholder (§13).

---

## 8. Gym detail page

### 8.1 Data reality

`spots`: name, suburb, state, country, lat, lng, types[], notes? (the import pipeline's research remark: never shown, never edited by users), photo?, address?, slug, community, edited, status, timestamps, and the gym information of migration 20261004000100: description? (public About text), website?, hours? (jsonb, keys mon..sun, short text each), day_pass? (free text as the gym states it), facilities[] (fixed list). Not built: instagram, grades/new-set day (routes). Everything below that references a field which does not yet exist, or is empty for a gym, renders nothing.

### 8.2 Hierarchy

**Header (always):** breadcrumb `Country › Region › City` (text-sm, links to region/city pages) · name (display-xl desktop / display-lg mobile) · one meta line: type tags, `Suburb, City`, distance if known, open/closed dot + hours summary if hours exist · provenance line (text-sm, quiet: "Community-verified · added by mika.sends · edited 3 days ago") · action row: **Save** (secondary) · **Climbed** (secondary) · **Check in** (primary) · **Directions** (secondary). On mobile the action row is sticky at the bottom above the safe area; on desktop it sits right of the title.

**Hero (conditional):** one photo at 16:9, radius 14, max-height 360px, only if a photo exists. No placeholder hero — with no photo the header simply sits on the canvas and the page is shorter. No mosaic.

**Essentials (conditional per row):** a two-column desktop layout with a 320px right column holding a single "Essentials" panel (paper.0, hairline, radius 14) whose rows appear only when data exists: day pass, grades on the wall (from routes), new-set day, hours (collapsible weekly table, today emphasised), address (text + a small paper-toned mini map: CARTO Positron recoloured to the paper tokens, always present since coordinates always exist), website / Instagram. If only the address row exists, the panel is just the address and map thumbnail — still intentional. Below the panel: "Your history here" (sessions, best send, last visit, check-ins) for signed-in users with any data at this gym; hidden otherwise.

**Body sections (each conditional):** Facilities (icon + label chips, hairline, radius 10); About (notes, prose at text-lg, 64ch max); On the wall (grade distribution bar + count + "Log a climb here", only when routes exist); Nearby (a horizontal strip of up to 4 photo cards from the same city, always present when the city has ≥ 2 gyms); Community (contributor attribution, edit count, and the three actions: Suggest an edit · Add a photo · Report a problem).

**The one contribution prompt:** when the page has no hours, no price and no photo, a single inline prompt appears directly under the header meta line: "Been here? Add the hours, a photo or the day-pass price." → opens the edit sheet pre-scrolled to those fields. It appears once per page, never as a section, and never on a page that already has all three.

**Minimum page (name, location, types only):** breadcrumb, name, meta line with type tags and suburb, provenance line, action row, the single prompt, an Essentials panel containing only the address/map thumbnail, Nearby, Community. That page is complete, not empty.

### 8.3 Responsive behaviour

≥ 1024px: 1120px max content width, two columns (main 1fr, aside 320px), 48px gutters. 768–1023px: single column, aside panel moves under the header, action row inline. < 768px: single column, 16px gutters, sticky bottom action row (four 44px buttons; labels shrink to icons + label under 360px), hours collapsed by default, Nearby becomes a horizontal scroll.

---

## 9. Search

### 9.1 Scope and matching

One index over four entity types: gyms (name, suburb, address), cities (from `suburb` grouped by city where a city field exists; until then suburbs act as cities), regions (`STATES_BY_COUNTRY` labels), countries (`COUNTRY_LABELS`). Matching is case- and diacritic-insensitive, prefix on word starts, and runs over both the English label and the local name where the data has one (e.g. "Tokyo" and "東京", "Munich" and "München"; the region tables gain an optional `local_name`). Codes are searchable too ("NSW", "JP").

### 9.2 Results

Grouped sections in fixed order with a maximum per group: **Cities** (5) · **Regions** (3) · **Countries** (2) · **Gyms** (8). Each row: an icon by type, primary label, secondary label (`Region · Country` for places; `Suburb · City` for gyms) and a count for places ("42 gyms"). A region is left out beside a city that covers it (all of its gyms, or the same name and at least 85% of them, `SAME_PLACE_SHARE`), so "Chengdu" is one result; typed by its own name it still shows. Keyboard: arrow keys move, Enter selects, Esc closes. When the field is focused and empty: recent searches (up to 5, local), "Try a city" (six well-covered cities, `SUGGESTED_CITIES` in search.js, with the name in its own script: "東京 · Japan"), then "Worth traveling for" countries. No results: "Nothing for 'xyz' — try a city or country."

### 9.3 Behaviour

Selecting a place flies the map to that place's bounds (countries use `COUNTRY_FLY_TARGETS`; regions and cities compute bounds from their gyms) and adds a removable region pill to the chip row; the URL gains `?q=`. Selecting a gym centres and opens its peek card on Explore, or navigates to `/gym/{slug}` when searching from any other page. Desktop: results in a popover under the field (radius 14, `shadow.overlay`, max-height 60vh). Mobile: the field expands to a full-height sheet with the keyboard up; results fill it; the sheet closes on select.

Debounce 120ms; the index is built once after `loadSpots()` and rebuilt when spots change.

---

## 10. Community and provenance

### 10.1 States

- **community-added**: submitted by a user, approved by a moderator, not yet corroborated. Mark: grey ring-dot (`provenance.community`), page text "Community-added".
- **community-verified**: two or more distinct contributors have edited or confirmed it, or a moderator has explicitly confirmed. Mark: forest ring-dot, page text "Community-verified".
- **verified**: confirmed by the gym itself or by a moderator with a source. Mark: none on the card (verified is the quiet default), page text "Verified".
- **pending** (moderator-only): shown only in `/mod` and to the submitter on their own submission, mustard text.

Seed-imported and researched gyms (spots.community = false) show **"Listed by Bouldeer"** with the same grey ring-dot (owner decision 2026-10-03: "Community-added" misled people about imported gyms); user submissions stay community-added. The state is derived from `spots.community`, `spots.edited`, a new `spots.verified_at`, and a contributor count from `pending_edits` history; no new enum is needed initially.

### 10.2 Card and page indicators

Card: the 6px ring-dot after the name, with a `title`/`aria-label` naming the state. Nothing else; no badge, no colour fill. Page: one text-sm line under the meta line: `{state} · added by {name or "a climber"} · last edited {relative time} · {n} contributors`. Contributor attribution uses the user's display name if they have set one, otherwise "a climber"; never an email.

### 10.3 Add a gym

Two steps. **Step 1 (30 seconds):** drop or confirm the pin (map with a centre crosshair; "Use my location"), name, climb types. Submit → "Thanks — it's in review. We'll show it once a moderator has checked it." **Step 2 (optional, same flow):** suburb/city (pre-filled by reverse geocode when available), address, website, photo link, notes. The "Still needed" hint from the current form is kept but only for step 1's three fields. Sign-in is required and requested at the moment of submitting, not on opening. The character does not appear.

### 10.4 Edit a gym

Opens as a sheet from the gym page with the current values, an optional one-line "Anything we should know?" note (max 200 chars), and an optional "Please double-check this" toggle. Low-risk fields (hours, price, links, photo) publish immediately and are flagged for review; identity fields (name, location, types) and deletions go to the pending queue. The gym page keeps showing current data for queued edits, with "an edit is awaiting review" visible only to the editor.

### 10.5 Moderation (`/mod`)

Dense rows, paper theme, desktop-first. One unified queue: kind (new gym / edit / report) · gym · contributor and their level · age · actions. Edits open a side panel with a field-by-field diff (old → new), the contributor's note, and Approve / Reject / Edit-and-approve. Keyboard: A approve, R reject, J/K move. Escape closes the panel and nothing else — the current Escape-triggers-reject bug must be fixed before this surface is restyled. Rejection asks for a one-line reason that is stored and shown to the submitter. No character anywhere on `/mod`.

### 10.6 Trust levels (light, first release)

Contribution points are counted (new gym 15, photo 5, edit 5, confirm 1) and a level is shown on the profile and in the moderation queue; nothing is gated by level yet. A "Contributor" word (no badge art) appears on the profile from level 3. Points are removed if content is rejected or taken down.

---

## 11. Check-in, passport and stamp

### 11.1 Flow

**Gym page → Check in** (primary action; requires sign-in; owner decision 2026-09-27: phones ask for location on tap and check in within 500 m, farther is refused with the distance; desktop, or location denied/unavailable, confirms "I'm here") → a bottom sheet (dialog on desktop) with the gym name, today's date, an optional note (140 chars; no photo: owner decision, photos are links and could not go on the share card), and one primary button **Stamp it**. → **Stamp landing:** the sheet's header area shows the stamp animating in (scale 1.3 → 1 with `ease-stamp`, 320ms, a 6° rotation settled from 12°), reduced-motion shows it static. → **Passport line:** under the stamp, one sentence generated from data: "Your 11th visit here" / "Your first gym in Tokyo" / "3rd city this year". → two actions: **Log this session** (opens the session form pre-filled with this gym) and **Share** (opens the share-card preview). → Done returns to the gym page, where the action button now reads "Checked in today".

### 11.2 Data

New table `checkins (id uuid pk, user_id uuid fk, spot_id text fk, checked_at timestamptz default now(), note text check (length ≤ 140), photo text, created_at)` (migration `20260927090000_checkins.sql`: user and time pinned by trigger, approved gyms only, one per gym per 12 hours, 30 a day, no updates, photo null or https), RLS owner-only read/write like `marks`, index on `(user_id, checked_at desc)` and `(spot_id)`. Not overloaded onto `marks` because check-ins are repeatable and timestamped. A check-in also inserts a `climbed` mark if absent. Milestones are computed client-side from the user's check-ins at stamp time (counts per gym, distinct cities, distinct countries, first-in-city, first-abroad relative to the user's home country); no achievements table is required for the first release.

### 11.3 Passport (`/me/passport`)

A paper page with a subtle contour background (the one permitted surface texture, because this page *is* the passport). The passport itself is drawn as in the source art: a forest cover with the mustard antler crest. Header: "Passport" (display-lg), a stat line "11 gyms · 4 cities · 2 countries". Body: **Stamps** — a grid of city stamps (one per distinct city, most recent first), each a circular ink stamp with the city name arched, the gym count and the first date (illustrated in thirteen cities, §11.4); **Recent check-ins** — dense rows (gym, city, date, note snippet). Tapping a city stamp filters the rows. Between them, **Badges** (owner decision 2027-01-01): "5 of 8 earned" and a grid (`--size-badge-cell`, 96px) of eight badges, in colour once earned, as a tan outline on cream until then, each with its name and either "Earned", the progress ("7 of 25") or one line on how to get it. Plain list items, not buttons. First stamp; first stamp abroad (2 countries); 3 countries; 5, 25 and 50 gyms; new top grade (from the log); first contribution (an approved gym or edit). Worked out from the check-ins, the log and the contribution counts each time (`passport.js badges`), nothing stored; a badge whose data could not be read is left out, never shown as not earned. Also under the empty passport. The traveller pose (96px) appears only when there are zero check-ins, with "Your first stamp is one check-in away."

### 11.4 Stamp visual

An SVG component, single ink (`stamp.ink`, forest, on cream; the mustard `stamp.emblem` only for the antler crest): two dashed concentric rings, the gym or city name arched at the top in Fraunces 600 SOFT 100 caps with 3px tracking, the date in Inter 600 caps at the bottom, and the stamp head (`assets/mascot/stamp-head.svg`) in the centre. It shares its geometry with the mono BOULDEER seal. Rendered slightly rotated (−8° to +8°, seeded by the gym id so it is stable). The stamp is the only component allowed to use uppercase display text.

**Illustrated city stamps (2026-12-24):** in the passport grid, a city inside the Beijing, Berlin, Chengdu, Guangzhou, London, New York, Paris, Seoul, Shanghai, Shenzhen, Sydney or Tokyo metro (`metros.js`), or anywhere in Hong Kong (`passport.js`), uses that city's art, with the gym's own suburb name and first date set into its blank band (`brand.js cityStamp`, `stamp-html.js cityStampSvg`; same tilt and label). Every other city, the check-in landing and the share card keep the ink stamp. To add a city: trace the art, add one row to `CITY_STAMPS`.

### 11.5 Share card

A 1080 × 1350 image generated on a canvas element: cream background, the stamp large, the gym name in Fraunces, the city and date, the head lockup bottom-right at 5% width (or the static seal, `assets/brand/seal.svg`, when rendered off-browser). Optional user photo above the stamp at 4:3 if one was attached. Shared via the Web Share API when available, otherwise downloaded. No feed, no likes, no follower graph — the card leaves the product.

---

## 12. Mascot

The deer is the brand's character (§1A). **Source of truth:** the owner's renders in `design/mascot/deer/`. Every product asset is a flat-vector derivative of those files, traced (not redrawn), so the character never drifts.

### 12.0 Character sheet (what stays constant in every derivative)

- **Construction:** oversized round head (about half the body height); two rounded chocolate antlers with two to three tines; large leaf ears with cream insides; a crown of three to five cream forehead spots (one tall centre spot); big round black eyes with one white highlight; small rounded black nose; cream muzzle rising to a point under the nose, cream belly and tail tip; chocolate hooves and mitten hands.
- **Line and fill:** one even dark outline (`ink.outline` #171B16, about 0.7% of the figure's height; slightly heavier in marks under 48px so it holds); flat fills with at most one shade step on the fur (`#BD823E`); no gradients, gloss, highlights beyond the eye catchlight, or textures. The source renders' soft AI shading is removed by snapping to the palette below.
- **Palette:** fawn #DD9F53, fur shade #BD823E, cream #FAE9C7, bark #754D33, outline #171B16; wardrobe and props in forest #40634B and mustard #DDA23A; orange #E37832 only for travel/place props (the map pin, the suitcase); granite #83817F; slate #2E3230 for pad bases. Never red, blue or purple on the character.
- **Expressions:** default open smile; effort = level brows, closed mouth; celebration = open mouth, arms up; failure = dizzy (marketing only, §12.2); calm = closed eyes. Never hurt, sad or scared in product.
- **Open inconsistencies in the source set, fixed in derivatives:** two antler tines per side (the head art) rather than three; mitten hands in bark; cream eye patches only where the source shows them per pose.
- **Derivatives are generated, not hand-drawn:** the marks were traced against `head-on-boulder.png` (overlay-checked); full-body poses are traced by palette-snapping the source to the colours above and vectorising each colour region (the Brand Pass tracer), then compared side by side with the source at 380px and 96px.

### 12.1 Assets (status)

| Asset | File | Role | Status |
|---|---|---|---|
| Head (colour) | `assets/mascot/head.svg` | START, lockup, compact seal/avatar, seal centre | done |
| Stamp head (single ink) | `assets/mascot/stamp-head.svg` | stamps, mono seal, passport grid | done |
| Seal | `js/modules/brand.js`, `assets/brand/seal.svg`, `seal-mono.svg` | owned and collected things | done |
| Antler crest | `assets/brand/antlers.svg` | passport emblem, badges | done |
| App icon, favicon | `icons/` | platform | done |
| Chalking-up | `assets/mascot/chalking-up.svg` | first-run Log; long loads | done |
| Backpacker | `assets/mascot/backpacker.svg` | first-run Explore (sec. 7.10); new city/country | done |
| Field notes | `assets/mascot/field-notes.svg` | first-run /me Saved (nothing saved or climbed yet) | done (2026-10-03) |
| Traveller with passport | `assets/mascot/traveller-passport.svg` | empty passport (not the check-in sheet: the stamp head arrives with the stamp, one character per screen) | done |
| Milestone badges (8) | `assets/mascot/badge-*.svg` | milestone sheet (§12.3); passport badges (§11.3); `badge-first-contribution` on the /me high-five card | done (2026-12-24) |
| Badge outlines (8) | `assets/mascot/badge-locked-*.svg` | passport badges not earned yet (§11.3) | done (2027-01-01) |
| City stamps (13) | `assets/mascot/stamp-<city>.svg` | passport grid (§11.4) | done (7 on 2026-12-24, 6 on 2026-12-31) |
| Empty screens (4) | `assets/mascot/empty-*.svg` | no results, no gyms in view, offline banner, not found (§12.2 tier 4b) | done (2026-12-24) |
| Topped-out (flag) | `assets/mascot/topped-out-flag.svg` | was the first-stamp milestone until 2026-12-24 | not in use |
| Fresh stamp | `assets/mascot/fresh-stamp.svg` | was the travel milestones until 2026-12-24 | not in use |
| Pin drop | `assets/mascot/pin-drop.svg` | /add confirmation after a gym is sent for review (3b) | done (2026-11-28) |
| Calendar today | `assets/mascot/calendar-today.svg` | Log calendar title, current month (3b) | done (2026-11-22) |
| City map | `assets/mascot/city-map.svg` | Regions index map tile (3b) | done (2026-11-22) |
| Medal | `assets/mascot/medal.svg` | /me points and level (3b) | done (2026-11-22) |
| Wave badge | `assets/mascot/wave-badge.svg` | START sheet header (3b) | done (2026-11-22) |
| Dyno | `assets/mascot/dyno.svg` | was the new-top-grade milestone until 2026-12-24 | not in use |
| High five | `assets/mascot/high-five.svg` | was the /me first-contribution card until 2026-12-24 | not in use |
| Rest day | `assets/mascot/rest-day.svg` | /log calendar after a quiet week, replaces calendar-today (3b) | done (2026-11-28) |
| On the wall, fell off | — | marketing and stickers only | not in product |

### 12.2 Placement (enforced by tests/design-system.test.js)

1. **Brand marks** (identity, always): app icon; favicon; the wordmark lockup (desktop top bar and static pages); START (phones); the default avatar (compact seal); the lettered seal on owned/collected surfaces (/me now; stamps, passport and share cards in Phase 5).
2. **Interaction anchor:** START; in Phase 5 the check-in stamp landing.
3. **Collecting and progression** (Phase 5): passport cover and stamps, milestone sheet (topped-out, dyno), empty passport (traveller).
3b. **Companion placements** (owner decision 2026-11-22, inspired by the 攀搭攀岩 mini program; `brand.js` `companionArt`, 96px max, each the only character on its screen): the calendar deer beside the Log month title while the current month is shown and the log has sessions (`--size-mascot-companion`); the city-map deer in the map tile at the top of the Regions index; the medal deer beside points and level on /me (not with first-run art; the seal steps aside); the waving badge heading the START sheet (`--size-mascot-badge`; not the sign-in dialog). Added 2026-11-28: the high-five card on /me once, after the first approved contribution (approved gyms + edits >= 1, per-device flag `bouldeer_highfive_<userId>`; it is the screen's character, so the medal, the seal and first-run art step aside); the rest-day deer takes the calendar deer's place after a quiet week (sessions exist, none in the last 7 days) with one line; the pin-drop deer above the /add "sent for review" confirmation.
3c. **Passport badges** (owner decision 2027-01-01; `brand.js` `badgeArt`, 96px): the eight badges on /me/passport. Like the city stamps they are collected objects, not the screen's character, so the one-character rule does not count them. Nowhere else.
4. **First run only, 96px max** (`--size-mascot-spot`): first-ever Explore visit with no home area (backpacker, sec. 7.10); the first-visit card (waving badge, 72px, sec. 7.10); Log with no sessions (chalking-up); /me Saved when nothing is saved or climbed (field-notes); native onboarding (high-five); optionally rest-day for a quiet log week. All character markup comes from `js/modules/brand.js` (`firstRunArt`, `sealSvg`).
4b. **Empty and error screens** (owner decision 2026-12-24; `brand.js` `emptyArt`): list with no search or filter match (magnifier), no gyms in the visible map (binoculars), the offline banner (56px), page / gym / place not found and `404.html` (tangled rope). 96px max, decorative; the sentence and the button still do the work. Skipped in the list while the first-run backpacker or the offline banner is on screen.
5. **Never:** forms and inputs; filters; sign-in; moderation; validation errors and toasts (the fell-off pose stays marketing); the map canvas, pins, clusters, labels; gym, country, region and city page bodies (the Regions index map tile aside, 3b); dense rows; points and level displays other than the /me medal (3b); /me and Log empties after the person has had content there; hover or tap reactions.

**One character per screen** besides START (persistent chrome): where first-run art shows, the seal steps aside (/me). The lockup (top bar, >= 600px) and START (tab bar, < 600px) never share a screen.

Scale: 96px maximum in product, except the milestone sheet at 160px; always narrower than the primary action row beneath it. Motion: the stamp landing and the milestone reveal only (320ms, `ease-stamp` / `ease-out`, instant under `prefers-reduced-motion`). The START face does not animate on tap; the button uses the standard pressed scale.

### 12.3 Milestone sheet (the Companion contribution)

A bottom sheet (dialog on desktop) over a dimmed page: the milestone's badge breaking the top edge of the sheet at 160px (first check-in; first stamp abroad, also the second country when the home country is unknown or not yet checked in; new country from the third; 5+ gyms bronze, 25+ silver, 50+ gold; new top grade; 2026-12-24), a title in Fraunces 600 26px in `collect.text` ("First V6" / "10 gyms" / "First stamp abroad"), one sentence of data, up to three milestone marks as 44px ink-outline glyphs, and two actions (Share card · Done). Triggers: first check-in; every 5th distinct gym; first gym in a new country; a new highest grade in the log. Never more than one per session; if several trigger, show the highest and list the others in one line.

---

## 13. Photography and placeholder system

- **Crops are fixed.** Cards 4:3, hero 16:9, dense-row thumbnail 1:1, avatar 1:1. `object-fit: cover`, never stretched, never letterboxed.
- **No full-bleed hero cards.** Photos sit inside the card's radius with the card's own padding rules (the concept boards' 8px inset is not used; the photo meets the card edge at the top with the card radius, then content below).
- **No-photo placeholder** for any gym without a photo (owner's choice 2026-12-31, replaces the boulder motif): a pale climbing wall corner, `assets/art/no-photo.webp` (640 x 480, the background of `.thumb`; fawn line, sage and mustard holds, lower-left kept clear), and the gym's initial in Fraunces 600 bark at the bottom-left (18px in rows, 28px in cards, absent in the hero). It is generated art and must never pass for a photo of the gym. Forty of these in a grid must read as a system, so nothing varies between them except the letter. The contour symbol (`assets/contour.svg`) is kept for the passport and travel moments. SVG assets must be well-formed XML (no "--" inside comments), or `<use>` renders nothing: v1.0's contour placeholder never showed for that reason.
- **Gym-first imagery.** Where a photo is chosen for a region page or marketing, it shows walls, holds, chalk, people climbing indoors. No landscapes as identity imagery; no stock climbing photography anywhere.
- **No grain or texture on ordinary surfaces** (the side wall, sec. 13C, sits beside the page column, never under text). Contours appear only on the passport page and travel moments; the wall picture only in placeholders.
- **Community photos** are validated as `https://` URLs, lazy-loaded, and shown at fixed crops; a broken URL falls back to the placeholder.

### 13A. Page header art (2026-10-03)

Three flat-vector scenes give the sparse non-map pages a large, warm opening image (the reference apps open each tab with an illustrated header band; only that idea is borrowed, nothing of their art, characters or compositions):

| Page | File | Scene | Shown |
|---|---|---|---|
| Regions `/in` | `assets/art/regions-wall.svg` | a bouldering wall whose holds form a world map, four orange pins, crash pad | always |
| Log `/log` | `assets/art/log-still-life.svg` | logbook, session calendar, shoes, chalk bag, brush and tape on a crash pad | signed out |
| Me `/me` | `assets/art/me-shelf.svg` | pegboard and shelf: pinned map, postcards of walls, hanging shoes, stamped passport | signed out |

- **Same drawing rules as the deer (sec. 12.0):** one ink outline, flat fills, character palette, no gradients or texture; generated by `design/tools/page_art.py` (seeded, byte for byte), not hand-edited.
- **No character in them:** the deer stays at spot size where sec. 12.2 allows it (one character per screen; never in region page bodies). Signed-in Log and Me keep their content and first-run art instead.
- **Crop:** 1260 x 540 artboard, subject inside the central 960 x 420; shown at 3:1 from tablet up and 16:9 on phones (`.page-art`, `object-fit: cover`), radius lg (md on phones), on `--page-art-ground` while loading. Decorative (`aria-hidden`, empty alt): the page title carries the meaning.

### 13C. Side wall (2026-12-31)

Regions (and its country, region and city pages), Log and Me (and Passport, Review) show a climbing wall on both sides of their column from 1280px up; below that the column fills the screen. `assets/art/side-wall.svg` is one seamless 900 x 900 tile from `design/tools/page_art.py`: plywood, bolt holes and holds in the palette's light steps with a fawn line, no ink outline, so it stays behind the header scenes and the text. The column itself stays plain paper with a hairline edge; the wall does not move while the page scrolls. Not on Explore, gym pages, the add form or the static pages.

### 13D. Link preview (2026-12-31)

`assets/brand/link-preview.jpg` (1200 x 630, forest, the deer on its boulder) is the share image of the shell and the static pages; a gym with an https photo uses that photo instead (`api/seo.mjs`). Source and the cream alternative: `design/variations-2026-12-31/2-link-preview/`.

### 13B. Promo video (2026-12-24)

About only (all languages), under the title: `assets/video/bouldeer-hero-720.mp4` (25 s, 3.2 MB) with its poster and a one-line caption (`about.videoLabel`). `preload="none"`, native controls; `js/about-video.js` starts it once, muted, when in view, and never under reduced motion or data saving. The service worker never intercepts video. Sources and licences: the owner's `design/store/promo-video/` (not in git).

---

## 14. Responsive system

Breakpoints: `sm` < 600, `md` 600–1023, `lg` ≥ 1024, `xl` ≥ 1440.

| Surface | ≥ 1024 | 600–1023 | < 600 |
|---|---|---|---|
| Navigation | top bar with links | top bar with links (search collapses to an icon) | tab bar + START; top bar removed |
| Explore | 460px list + map | full map + bottom sheet (sheet max width 560px, centred) | full map + bottom sheet |
| Filters | chip row in list pane; side sheet | chip row over map; bottom sheet | same |
| Gym page | two columns, inline actions | single column, inline actions | single column, sticky bottom actions |
| Region page | 3-col card grid + map | 2-col + map below | 1-col; map as a 200px thumbnail linking to Explore |
| Log | calendar + list side by side | stacked | stacked |
| Moderation | table rows + side panel | rows; panel becomes a sheet | rows; panel becomes a sheet |

Touch targets are 44 × 44px minimum on every interactive element at < 1024px, including the 28px visual icon buttons (padding supplies the rest) and pins (their hit area is a 44px circle regardless of drawn size). Safe areas: `100dvh` layouts, `env(safe-area-inset-bottom)` on the tab bar and sticky action rows, `env(safe-area-inset-top)` on the mobile search field.

Map on small screens: the control stack collapses to locate only; the style toggle moves into the All filters sheet. The sheet's peek height accounts for the tab bar. Gestures: one-finger pan and pinch on the map; the sheet's drag handle and header are the drag surface; the list inside scrolls independently; a horizontal card carousel at peek height swipes.

---

## 15. Accessibility

- **Semantic HTML:** pages use `<main>`, `<nav>`, `<header>`, `<section>` with headings in order; rows are `<button>` or `<a>`; chips are `<button aria-pressed>`; the tab bar is a `<nav>` with `aria-current="page"`; sheets and dialogs are `role="dialog" aria-modal="true"` with `aria-labelledby`, focus moved in on open, trapped, restored on close; the bottom sheet at peek/half is *not* modal (it is `role="region"` with a label) so the map remains reachable.
- **Keyboard:** every action reachable by Tab; Escape closes the topmost dialog or peek card and nothing else (the current Escape-clicks-first-cancel-button behaviour is removed and replaced by an explicit `data-dismiss` target); arrow keys in lists and search results; the map is skippable via a "Skip map" link, and the list is the accessible equivalent of the map (same data, same filters, same order).
- **Focus:** 2px `focus-ring` outline, 2px offset, `:focus-visible` only; never removed; visible on rock surfaces by using `forest.4` there.
- **Contrast:** per §5.3; verified per token pair, not per screen.
- **Reduced motion:** all transitions collapse to 0ms except opacity fades ≤ 120ms; the stamp and milestone reveals render their end state; map `flyTo` becomes `jumpTo` (the existing `motion()` helper already does this).
- **Touch:** 44px minimum, 8px minimum gap between adjacent targets.
- **Screen readers:** pins carry `aria-label` = "{name}, {types}, {suburb}" and the peek card announces on open (`aria-live="polite"` region); the count line is `aria-live="polite"`; stamps have alt text naming gym and date; the character images have empty `alt` when decorative (all in-product uses) and descriptive `alt` on the share card.
- **Map limitations, stated:** MapLibre's canvas is not accessible; the product's accessibility contract is that everything the map shows is available in the list with equivalent filters and sort, that region and city pages provide a non-map browse path, and that no action is available *only* by interacting with a pin.

---

## 16. Existing codebase mapping

### 16.1 Retain

- `index.html` as the single shell; `about.html`, `privacy.html`, `terms.html` as static pages restyled with the new tokens.
- `css/style.css`'s token layer (Stage B) as the starting point for `css/tokens.css`; the `.btn` tier system; `.skip-link`, `.visually-hidden`, `:focus-visible`, reduced-motion block; modal focus trapping; `.skeleton-row`; `.gym-item` row structure (re-tokened to 56px).
- `js/app.js`: `loadSpots()` paging, `passesFilters()`, `render()` (becomes the scoped list renderer), `rebuildClusterIndex()` / supercluster setup, `paintMarkers()` diffing, `markerEls`, `updateMarkUI()`, `toggleMark()`, `loadMarks()`, `loadSessions()` and the logbook functions, `checkModerator()`/`loadPending()`, `stateLabel()`, `COUNTRY_LABELS`, `STATES_BY_COUNTRY`, `COUNTRY_FLY_TARGETS`, `initialZoom()`, `motion()`, `directionsUrl()`, `resetFilters()`, the CARTO label-layer suppression in `style.load`.
- `js/auth.js`, `js/config.js`, `sw.js` (with the `crossorigin` fix), `manifest.json`.
- `supabase/schema.sql`: `spots`, `moderators`, `pending_edits`, `reports`, `marks`, `routes`, `sessions`, `session_climbs` and their RLS unchanged.

### 16.2 Modify

- `css/style.css` → split into `css/tokens.css`, `css/base.css` (reset, type, focus), `css/components.css` (buttons, chips, cards, rows, inputs, sheet, dialog, stamp), `css/explore.css`, `css/page.css` (gym/region/me/log), `css/mod.css`. Delete all `--xx-yyy` region variables, `.legend*`, `.hint-banner*`, `.popup-*`, `.chip[data-country]` remnants, `.add-btn/.btn-submit/.btn-cancel/.mark-btn` (replaced by `.btn` tiers), `--font-mono`.
- `index.html`: replace the header with the top bar; remove sidebar accordion, legend, hint banner, count badge, kebab; add the tab bar, the sheet container, a `<main id="view">` the router renders into; move footer links.
- `js/app.js`: extract `js/map.js` (MapLibre setup, pins, clusters, sync events), `js/list.js` (scoped rendering, rows/cards, sort), `js/filters.js` (chips, sheet, URL state), `js/search.js` (index and results), `js/router.js` (History API, hash fallback, page templates), `js/gym-page.js`, `js/region-page.js`, `js/sheet.js` (snap-point bottom sheet), `js/checkin.js` (check-in, stamp, passport, share card), `js/mod.js`. `app.js` keeps bootstrapping, data loading, auth wiring and shared state. Replace `escapeHtml` with a real attribute-safe escaper and remove inline `onclick=` handlers (this also closes H1/C2 from the audit). Remove `popupHtml` in favour of the peek card component. Throttle the search input.
- Map style: keep the CARTO dark style; move pins from DOM markers to a GeoJSON source + symbol/circle layers when practical (better collision handling and label placement), otherwise keep DOM markers with the new SVG.
- `supabase/schema.sql` (additive only): `spots.slug text unique` (backfilled by a one-off script from name+suburb, disambiguated with a numeric suffix), `spots.verified_at timestamptz`, `checkins` table, optional `profiles (user_id, display_name, home_country)` for attribution and milestone geography, later `spots.hours jsonb / day_pass_price numeric / currency text / website text / instagram text / facilities text[]`. Fix the `created_at` client-writable loophole with a `before insert` trigger while touching the schema.

### 16.3 Replace

- MapLibre popups → peek card (desktop) / sheet carousel (mobile).
- Sidebar drawer on mobile → bottom sheet.
- Region accordion → search + region pages + viewport scoping.
- Emoji glyphs → one SVG icon sprite (Phosphor or Lucide, single weight; decide in §19) inlined via `<use>`.
- Logbook and Saved modals → `/log` and `/me/saved` pages using the dense row.
- Pending-review modal → `/mod` page.
- Goat icon → deer flat-vector head (icon change is optional per §0.4; the head is required for START/avatar regardless).

No framework, no bundler required. If module count makes a build step desirable, `<script type="module">` with native ES modules is sufficient.

---

## 17. Implementation phases

Each phase is independently shippable and testable. Do not start a phase before its dependencies are merged.

### Phase 0 — Safety fixes (½ day, before any visual work)

Objective: remove the known data-loss and injection bugs the redesign will otherwise paint over.
Scope: Escape handling uses explicit `data-dismiss`; attribute-safe `escapeHtml`; remove inline `onclick`; `crossorigin` on CDN tags; `before insert` trigger forcing `created_at`, `status`, `submitted_by`; PNG icons for iOS.
Files: `js/app.js`, `index.html`, `sw.js`, `supabase/schema.sql`, `manifest.json`.
Acceptance: Escape in the moderation and logbook modals closes without acting; a `<img onerror>` payload in a pending edit's country renders as text; offline reload boots the shell; a backdated `created_at` is overwritten server-side.
Exclusions: no visual change.

### Phase 1 — Foundations

Objective: install the token system and the base component set so every later phase builds on them.
Scope: `css/tokens.css` + `design/tokens.json` (all of §2); fonts swapped to Fraunces + Inter, Space Grotesk/Mono removed; radius, hairline and shadow rules; `.btn` primary/secondary/tertiary × sm/md/lg + icon-only (44px touch), replacing `.add-btn`, `.btn-submit`, `.btn-cancel`, `.mark-btn`; inputs, textarea, select, checkbox, switch; filter chip and applied chip; the icon sprite replacing every emoji; desktop top bar and mobile tab bar with the START disc (face asset required; a temporary vector head is acceptable); page shell with `<main id="view">`; footer links; delete the region palette and the legend/hint banner CSS.
Dependencies: Phase 0.
Files: `css/tokens.css`, `css/base.css`, `css/components.css`, `index.html`, `about.html`, `privacy.html`, `terms.html`, `js/app.js` (auth UI strings, nav toggle), new `assets/icons.svg`, `assets/mascot/head.svg`.
Acceptance: zero raw hex outside `tokens.css`; every button on every surface uses a `.btn` tier; no emoji in the DOM; Fraunces appears only ≥ 18px; tab bar and top bar render at 375/768/1440 with no overflow; all existing functionality still works behind the new chrome (map, filters, marks, logbook, moderation).
Exclusions: no layout changes to Explore, no gym page, no sheet.

### Phase 2 — Discovery

Objective: make Explore the map-and-list product described in §7.
Scope: two-pane desktop layout (460px list + map, no drawer); viewport-scoped list with count line and sort; dense 56px row and photo card with the grid/list toggle; contour placeholder; type-colour teardrop pins with the 6px-dot zoom rule and ink outline; cream count clusters with `maxZoom` 15 and coordinate jitter; saved/climbed/selected rings; row↔pin hover and selection sync; peek card over the map (desktop); "Search as I move" toggle and "Search this area"; chip row and All filters side/bottom sheet with live count; URL query state for filters and camera; skeleton loading; the three empty states; mobile bottom sheet with three snap points, drag rules, pin-tap carousel; mobile search field over the map (§9 basic: gyms + places from the existing label tables). Remove the sidebar accordion and its chips.
Dependencies: Phase 1.
Files: `js/map.js`, `js/list.js`, `js/filters.js`, `js/sheet.js`, `js/search.js`, `css/explore.css`, `index.html`, `js/app.js` (state wiring).
Acceptance: panning Sydney at zoom 12 updates the count and list within 200ms; 300+ gyms in view shows the capped list with the zoom-in row; hovering a row highlights its pin and vice versa; pins render as dots at zoom ≤ 10 and teardrops at ≥ 12; a cluster of identical coordinates expands at zoom 15; the sheet snaps at 18/52/92% and only collapses when the list is scrolled to top; back/forward restores filter and camera state; Lighthouse accessibility ≥ 95 on Explore; no console errors.
Exclusions: no gym page (peek card's "Full page" links to the popup-equivalent state until Phase 3); no check-in; no region pages.

### Phase 3 — Gym, region and city pages

Objective: every place gets a URL and a page.
Scope: `js/router.js` (History API + hash fallback), `spots.slug` migration and backfill, `/gym/{slug}` page per §8 with conditional sections and the single contribution prompt, sticky mobile action row, Nearby strip, static map thumbnail, `document.title`/canonical; `/in/{country}`, `/in/{country}/{region}`, `/in/{country}/{region}/{city}` pages with heading, count, card grid and embedded map; breadcrumbs; search results now navigate to pages from non-Explore contexts; `/log` and `/me` (Saved, Climbed, Settings) as pages replacing the modals; logbook re-skinned to dense rows and the existing calendar data.
Dependencies: Phase 2.
Files: `js/router.js`, `js/gym-page.js`, `js/region-page.js`, `js/log-page.js`, `js/me-page.js`, `css/page.css`, `supabase/schema.sql` (slug, verified_at), a one-off `supabase/backfill-slugs.sql`.
Acceptance: a gym with only name/location/types renders the minimum page with no empty boxes; a gym with a photo shows the 16:9 hero; refresh on `/gym/blochaus-marrickville` loads the page directly; back from a gym returns to the exact Explore state; region pages list the correct counts; all modals for Saved/Logbook are gone; keyboard and screen-reader pass on the gym page.
Exclusions: no hours/price/facilities fields (sections exist in the template but never render); no check-in button behaviour beyond a disabled state with tooltip "Coming in the next update" — or omit the button until Phase 5 (preferred).

### Phase 4 — Community and provenance

Objective: make contribution and trust visible and quiet.
Scope: provenance derivation and the ring-dot on rows/cards; the provenance line on pages; contributor attribution via `profiles.display_name`; two-step add-gym flow at `/add` (page) and as a sheet on mobile; edit sheet with the required "why" and the review toggle; publish-then-review for low-risk fields (requires the additive columns for hours/price/links to exist as nullable — add them now even though the UI for showing them is Phase 6/optional); `/mod` page with unified dense queue, diff panel, keyboard actions, rejection reason; light contribution points on `/me`.
Dependencies: Phase 3.
Files: `js/contribute.js`, `js/mod.js`, `css/mod.css`, `supabase/schema.sql` (profiles, edit_note, review_requested, rejection_reason, the nullable detail columns), RLS for new tables.
Acceptance: a new gym submitted from a phone in under a minute with only step 1; the ring-dot appears on community-added rows and not on verified ones; moderator approves an edit with the keyboard and the gym page reflects it; rejected submitter sees the reason; the character appears nowhere in these flows.
Exclusions: no photo upload storage (photo remains a URL); no public profiles; no gating by level.

### Phase 5 — Passport

Objective: ship the check-in → stamp → passport → share card loop and the milestone sheet.
Scope: `checkins` table and RLS; Check in as the primary action on gym pages with the proximity/confirm rule; the check-in sheet; the stamp SVG component and landing animation; `/me/passport` with city stamps and recent check-ins; passport line generation and milestone rules; the milestone sheet with the topped-out asset; share card canvas + Web Share; START sheet on mobile (Check in here / Log a session); the three first-run empty states with the chalking-up and traveller assets; retro app icon swap if approved (§0.4).
Dependencies: Phase 3 (pages), Phase 4 (profiles for home country; optional — falls back to "abroad" undefined).
Files: `js/checkin.js`, `js/passport.js`, `js/milestones.js`, `assets/mascot/*.svg`, `css/components.css` (stamp, milestone sheet), `supabase/schema.sql`.
Acceptance: check-in creates a row and a `climbed` mark; the stamp lands in 320ms and is static under reduced motion; the passport shows one stamp per city with correct counts; the milestone sheet fires once for the first check-in and never twice in a session; the share card exports at 1080 × 1350 with correct text; mascot appears only in the allowed places (audit against §12.2).
Exclusions: no feed, no kudos, no follower graph, no achievements table, no animation beyond the two permitted.

### Phase 6 — Optional enhancements (only on request)

Warm custom basemap; hours/price/facilities display and their contribution UI; grade normalisation; achievements beyond passport milestones; public profiles. Each becomes its own small phase when approved.

---

## 18. Visual QA checklist

Run after every phase. Each line is pass/fail.

**Typography** — Fraunces appears only at ≥ 18px and only in wordmark, page/section titles, card names, stamps, stat numbers. No Space Grotesk, Space Mono or Fredoka loaded. Inter body is 400; no 700 anywhere. Every changing number has tabular figures (check counts, distances, prices, dates). Sizes match the ten-step scale exactly.

**Spacing** — All gaps and paddings are multiples of 4; page gutters 48/24/16 by breakpoint; dense rows are exactly 56px; cards 16px internal padding; section spacing 32px on pages.

**Density** — Explore shows ≥ 9 rows per 900px viewport in row mode; the list caps at 400 with the zoom-in row; moderation shows ≥ 12 queue rows per screen.

**Colour hierarchy** — Exactly one forest-filled action per screen; mustard only on START, stamps, celebration and the saved ring; type colours only on pins and type tags; zero raw hex outside `tokens.css`; region colours absent from CSS and DOM.

**Radius** — Inputs/tags 6, buttons 10, cards/popovers 14, sheets/dialogs 20; pills only on chips, primary button, START, avatars; nested elements step down.

**Shadows** — `shadow.raised` only on objects over the map; `shadow.overlay` only on sheets/dialogs/popovers; no shadow on any card, row, button, chip, input, tab bar or top bar.

**Map/list sync** — Hover row → pin ring; hover pin → row raised; click either → peek + scroll; count updates on moveend; "Search as I move" toggle works both ways; selection persists through zoom; Escape clears selection.

**Pins and clusters** — Dots ≤ zoom 10, teardrops ≥ 12; ink outline present; type colour correct for first type; clusters are paper discs with ink counts; identical-coordinate groups spread at zoom 15; state rings render in the documented priority.

**Responsive** — 320, 375, 430, 768, 1024, 1440 checked; no horizontal scroll; sheet snaps correct; tab bar hidden at full snap; sticky actions respect safe areas; top bar ≥ 1024 only.

**Touch targets** — Every interactive element ≥ 44px hit area below 1024px (measure icon buttons and pins specifically); ≥ 8px between adjacent targets.

**Empty data** — A gym with only name/location/types renders the minimum page with no empty panels or "—" values; exactly one contribution prompt on such a page; no placeholder hero; loading uses skeletons; filtered empty shows "Clear filters"; first-run empties show the character, repeat empties do not.

**Provenance** — Ring-dot on community rows, absent on verified; page line reads state · attribution · edit time · contributors; no badges, no fills; no email addresses visible anywhere.

**Mascot** — Present only on: icon, START, default avatar, first-run empties (Explore-no-location, Log, Passport), milestone sheet, stamp, share card. Absent from: forms, filters, sign-in, errors, toasts, moderation, map canvas, gym/region/city pages, desktop top bar, repeat-visit empties. Never larger than the primary action; max 96px except the milestone sheet at 160px; no animation except stamp landing and milestone reveal.

**Loading and errors** — Skeletons mirror layout; long operations (> 2s) may show the chalking-up asset, nothing else does; errors are text + one action in `status.danger`, no character; offline shows an offline message, not the Supabase-config message.

**Accessibility** — Keyboard path through Explore, a gym page, add-gym, check-in; focus ring visible on paper and rock; Escape closes only the top layer; dialogs trap and restore focus; the bottom sheet at peek/half is non-modal; Lighthouse accessibility ≥ 95 on Explore, gym page, log; reduced motion honoured (including `flyTo` → `jumpTo`).

**Visual consistency** — Components look identical across Explore, pages, sheets and `/mod`; no one-off styles; the desktop top bar and mobile tab bar share the active-state language; the peek card, photo card and dense row share thumbnail/placeholder rendering.

---

## 19. Open decisions requiring the owner's input

1. **Top-rope and lead colours.** Resolved 2026-10-03: lake `#3F7FA6` and plum `#8A4E7A` are final (in use since the redesign; measurements in the decision log). Ember for boulder is fixed; its tag text (ember.7) was darkened to pass AA.
2. **Icon set.** Phosphor (friendlier, multiple weights available) or Lucide (sharper, single weight). Recommendation: Phosphor Regular at 1.5px stroke for a guidebook tone; either is acceptable.
3. **Hosting rewrite.** Does the host (Vercel assumed) allow rewriting unknown paths to `index.html`? If yes, clean URLs; if no, hash routing ships first and clean URLs follow.
4. **Slug policy.** `name-suburb` with numeric disambiguation is proposed. Renaming a gym should not change its slug (store it, don't derive it live). Confirm.
5. **Landing when geolocation is denied or unavailable.** Options: last city (local storage) → home country's largest city by gym count → world view at zoom 2. Recommendation: that order, with Sydney only as the *home-country* fallback for AU users, not globally.
6. **Public profiles and handles.** Requires a `profiles.handle` with uniqueness and moderation of names. Recommendation: defer; ship `/me` private with a display name only.
7. **App icon.** Resolved 2026-09-26 (Brand Pass): the cream head-on-boulder, installed now (§1A); the earlier sunset choice is superseded.
8. **Check-in proximity rule.** Resolved 2026-09-27: 500 m on phones (location asked on tap; farther is refused), "I'm here" confirmation on desktop or when location is denied/unavailable.
9. **Publish-then-review scope.** Which fields publish immediately with review flagged (proposed: hours, price, links, photo) versus queue (name, location, types, deletion). Confirm.
10. **Data columns.** Resolved 2026-10-04: nullable `description`, `website`, `hours` (weekly jsonb), `day_pass` (free text instead of price + currency) and `facilities` (fixed list) on spots and edit proposals (migration 20261004000100); `instagram` not added.

---

*End of specification. Changes to this document go in a dated decision log appended below this line once it lives in the repository.*

## Decision log

**2026-09-26: Phase 0 + Phase 1 (branch `feature/bouldeer-design-foundations`).**
- *Icon set (sec. 19 decision 2):* **Phosphor Regular**, hand-built as one sprite `assets/icons.svg` (path data unmodified, MIT licence embedded); no npm or CDN dependency. `js/modules/icons.js` `icon(name)` accepts only sprite names.
- *Brand:* the visible product name is **Bouldeer** (wordmark, titles, About, manifest). The domain, the contact address and internal cache/storage keys (`climbatlas-*`, `climbatlas_*`) are identifiers and stay. The Privacy/Terms dialogs still name "Climb Atlas" as the party: renaming a party in legal text is a legal decision, left to the owner (docs/TASKS.md).
- *Navigation:* top bar (>= 600px) and mobile tab bar with START (< 600px) are built now, wired to what exists: Explore = map, Regions = the region list (drawer on narrow screens), Log = logbook dialog, Me = a menu (Saved, Add a gym, Pending review, About, account). START opens "Log a session" and has an empty mascot slot; no check-in until Phase 5.
- *Legend and first-visit hint:* kept and restyled until Phase 2 replaces the pins they explain (the spec deletes them in Phase 1; the owner chose to keep working UI until its replacement exists).
- *Type colours (sec. 19 decision 1):* the proposed lake `#3F7FA6` and plum `#8A4E7A` are in place as provisional values.
- *Phase 0:* Escape/`data-dismiss`, attribute-safe escaping and inline-handler removal were already done (security merge); the `before insert` trigger already exists in the baseline migration. Fixed now: `crossorigin="anonymous"` on every CDN script/stylesheet (without it the service worker could never cache MapLibre, supercluster, supabase-js or the font CSS, so an offline reload could not boot). Not done: PNG/iOS icons (tied to the app-icon decision 7).
- *Tokens:* `design/tokens.json` is generated from `css/tokens.css` by `scripts/build-tokens-json.js` (two-level paths `category.name`, e.g. `color.text-primary`); `tests/design-system.test.js` fails on drift. Additions beyond sec. 2.5, all component-level: `--z-*` layers, `--color-surface-scrim`, `--color-status-warning-text`, `--map-sky/-horizon/-fog/-road-label/-label-halo`, `--pin-size-hold` (current round pin), `--cluster-size-large`, a few layout sizes (`--size-list-pane`, `--size-dialog`, ...).
- *Codebase mapping:* sec. 16 describes the pre-refactor `js/app.js`; the equivalents now live in `js/main.js` + `js/modules/*`. The CSS split follows sec. 16.2 (`tokens.css`, `base.css`, `components.css`); `style.css` remains the app layer until Phase 2 splits it into `explore.css` / `page.css` / `mod.css`.

**2026-09-26: Phase 2 (branch `feature/bouldeer-phase-2-explore`, stacked on the Phase 1 branch; owner chose to continue before merging).**
- *Landing when location is unknown (sec. 19 decision 5): approved as recommended.* Order: camera in the URL → last camera (local storage) → the home country's largest gym area → world view (the globe framed to the screen). The data has no city field, so "largest city" = the biggest supercluster cluster of that country's gyms at metro scale (radius 60px at zoom 7, about 45 km; at city zoom London split into boroughs and Leeds won). Home country comes from the browser locale. Location is never requested on load; the locate control asks, and distance sort appears once it answers.
- *Kept at the owner's request (not in the spec):* the "Worth traveling for" destinations, shown as a suggestions row at world/continent zoom and in the empty search panel. The region accordion is removed as specified; every region (including the Korea regions added in Sep 2026) stays reachable through place search and the region pill.
- *Legend and first-visit hint:* removed with the old pins (Phase 1 decision).
- *Tablet (600-1023):* the search field sits over the map as on mobile instead of collapsing to an icon in the top bar.
- *Deviations and gap-fills in the build:* (1) the rows/cards toggle sits in the status line next to sort, not at the end of the chip row, because below 1024px the chip row floats over the map, away from the list it controls. (2) Identical coordinates are spread by fixed pixel offsets at paint time (12px circle, ordered by id) instead of a 2m jitter: 2m is under one pixel at zoom 16, so the pins would still overlap. (3) Placeholder initials use the type scale (display-sm 18px in rows, display-lg 28px in cards) instead of 16px/34px, keeping Fraunces at 18px and above. (4) "Search as I move" is a paper chip with a checkbox look, so its default "on" state is not a second forest-filled action. (5) A selected place is a filter (the region pill) and is kept in the URL as `?place=AU:NSW` (country, region or `country:region:suburb`); `?q=` holds a free-text filter applied with Enter. (6) The status line names a region only when at least 60% of the gyms in view share it and the zoom is 8 or more; it names the pill's place when one is set. (7) Regions (tab and top-bar link) opens the search panel in browse mode (countries by continent with counts) until region pages exist in Phase 3. (8) The mobile peek card is a details panel over the sheet (from a carousel card or a row) until gym pages exist. (9) Region/country/continent label tiers are kept (existing behaviour, not in the removal list).
- *Not verified in Phase 2:* Lighthouse accessibility score (no Lighthouse available without installing it), a real phone (touch drag of the sheet was checked through its code paths and tap-to-snap only), signed-in flows against production data.

**2026-09-26: Field Guide pass (owner review of Phases 0-2: the build read as Concept A black-and-white; B is primary).**
- *Cream surfaces:* the top bar, tab bar and list pane / mobile sheet now sit on `surface.canvas` (cream `#F4F1EA`, sec. 6.4 "cream top bar", 6.5 "on cream"); chips, fields, photo cards, the peek card, menus and dialogs stay `surface.default` on top of it. Browser `theme-color` is cream everywhere.
- *Field Guide voice:* the status line is the Fraunces section hero ("84 gyms in view · Sydney", sec. 3), on its own line below 600px. The peek card carries the ink hairline (sec. 4.2).
- *Deer as host (decision A):* `assets/mascot/head.svg`, the established character (round head, forehead spots, hooves on a cream holds boulder) redrawn as flat vector from the owner's reference set `OneDrive/Pictures/PANDABOULDERING/mascot/` (the head render; the set also holds topped-out, chalking-up, traveller, passport and the marketing poses of sec. 12.1). A first attempt drawn from a new Higgsfield render was off-model and was replaced before merge. Placed on START (44px) and the default avatar (32px) only. The wordmark's 28px *retro icon* waits with the app icon (decision D: keep the current icon and favicon until Phase 5), which also keeps the head from appearing twice in the desktop top bar next to the avatar (sec. 12.2).
- *Warm dark basemap (decision B2, the sec. 0.4 optional enhancement):* at style load every CARTO fill/line/background colour keeps its lightness and alpha but takes the hue/saturation of `--map-tint` (rock.4), floored at `--map-canvas`. The map stays rock-dark (DNA #1); labels are unchanged.
- *2026-10-31 light map (owner request: the dark map was hard to read on phones; supersedes the dark-basemap lines above, 1A rock-for-finding, and the "light basemap" rejection):* one light map for all maps (Explore, mini maps, /add): CARTO Positron through `paperBasemap`, no light/dark toggle and no `prefers-color-scheme` branch. `#main` is `data-theme="paper"`. Clusters are `ink.12` discs with `paper.0` count (13.3:1) and a cream ring; map dots 10px (`--pin-size-dot-map`); selected/saved rings forest.9/mustard.7; controls get an `ink.9` edge (5.3:1); labels `ink.12` on a `paper.1` halo. Pin fills keep the climb-type hues (ember 2.7:1, lake 4.0:1, plum 5.6:1 on land) and the 12.5:1 ink outline carries the 3:1 edge.
- *2026-11-28 dark map option (owner request):* the light map stays the default; Me page > Map offers Dark, the pre-2026-10-31 warm Dark Matter map with its original token values (`:root[data-map-style="dark"]` in tokens.css: map tokens only). Stored on the device; no `prefers-color-scheme` branch. Anything drawn straight on the map (region labels) takes its colour from `--map-*` tokens, never from `--color-text-*` roles, which stay paper under the dark map.
- *Mobile first open (decision C):* the sheet opens at half (52%); pin taps still drop it to peek.
- *Contour placeholder:* redrawn as one small hill (three nested rings around a summit plus two slope lines), same five paths, paper.5 at 1.4px; still the only contour use until the passport (Phase 5).

**2026-09-26: Phase 3 (branch `feature/bouldeer-phase-3-pages`, stacked on Phase 2; owner: "All of Phase 3 here").**
- *Hosting rewrite (sec. 19 decision 3):* Vercel supports rewrites, so clean URLs ship (`vercel.json` rewrites the app routes to `index.html`; `<base href="/">` keeps relative assets working). The router still reads `/#/...` for hosts without rewrites.
- *Slug policy (decision 4, owner: name-suburb, stored):* `spots.slug` via migration `20260926072124_add_spot_slugs.sql`: name words plus the suburb words the name lacks, accents folded, id fallback for non-Latin names, `-2`/`-3` on clashes (oldest keeps the plain slug), set on insert by trigger (client value ignored), never changed. Tested on the local stack; not applied to production (owner runs `supabase db push --linked`). The client mirrors the rule for rows without a slug. `verified_at` (listed for Phase 3) is left to Phase 4, where provenance uses it.
- *Gym page:* per sec. 8 with the data that exists (no hours/price/facilities: those rows never render); Check in omitted until Phase 5 (preferred option). The static map thumbnail is a small non-interactive MapLibre map of the same warmed basemap, because CARTO's raster tiles now require an API key; it carries a visible OpenStreetMap/CARTO credit.
- *Mobile peek:* retired. On phones a row or a carousel card opens the gym page (sec. 7.9); the desktop peek card gains "Open gym page".
- *Region pages:* `/in` (countries by continent), `/in/{cc}` (region tiles; countries with at most 60 gyms also list them), `/in/{cc}/{region}` (city tiles only when a city has more than one gym, then the gyms), `/in/{cc}/{region}/{city}`. "Cities" are suburbs until a city field exists (sec. 9.1). The embedded map is a mini map of the place's gyms with "Browse on the map" (Explore with the place pill), not a second full map.
- *Place page lists (2026-12-30):* gyms on country, region and city pages say open or closed, the climbing types as text tags and the day pass in the gym's own words (two lines at most), so these rows grow past 56px. Gyms open now come first, the rest A to Z; closed and unknown are not separated, because unknown hours do not mean closed. "Open now first" appears only when that changes the order. The text refreshes every minute; the order only when the page is opened again. Prices stored with broken characters are left out. Saved, climbed and nearby lists keep the plain row.
- *Log and Me:* `/log` (month calendar of session days + the re-skinned session list; "Log a session" keeps its dialog) and `/me` (Saved / Climbed tabs, Add a gym, Pending review for moderators, Sign out, About / Privacy / Terms) replace the Logbook dialog and the Me menu. `/me` shows no email address (closes the Phase 1 open item). Passport and Settings sections arrive with Phases 5/4.
- *Higgsfield assets (owner request):* reference-image models need a paid Higgsfield plan, so the five images (app-icon options sunset and badge, single-ink head, stamp concept, share banner) were generated text-only with z_image from a written description of the character; they are references for Phase 5 redraws (owner picked the sunset app icon, to install in Phase 5).

**2026-09-26: Phase 4 (branch `feature/bouldeer-phase-4-community`, stacked on Phase 3; owner: "Nothing live yet", "Minimal for Phase 4").**
- *Schema (sec. 19 decisions 6, 9, 10):* migration `20260926084510_community_provenance.sql`, minimal as chosen: `profiles(user_id, display_name)` (public read, own write, 2-40 characters, no `@<>`, no handles, so decision 6 = display name only); `spots.verified_at`, `spots.rejection_reason`, spot status `rejected`; `pending_edits.submitted_by/edit_note/review_requested/status/decided_at/rejection_reason`. No hours/price/links/facilities columns (decision 10 deferred), so nothing publishes before review (decision 9: everything queues). Tested on the local stack (`scripts/test-rls-local.js`); not applied to production (owner runs `supabase db push --linked`).
- *Decisions are kept, not deleted:* rejected gyms stay as `status 'rejected'` with the reason, and proposals stay as approved/rejected rows. This is what contributor counts, points and "Not accepted: {reason}" on `/me` read. Moderators can still hard-delete.
- *Provenance (sec. 10.1-10.2):* "verified" = `verified_at` set by a moderator (the gym-page "Mark verified" control; there is no gym-owner flow yet). Community-verified = two or more distinct contributors (submitter plus approved editors). Gyms Bouldeer added itself (seed data and researched imports, community = false) read "Listed by Bouldeer"; user submissions read "Community-added"; both carry the grey ring-dot (2026-10-03).
- *Levels (sec. 10.6):* points are 15 per approved gym and 5 per approved edit, computed from kept decisions; photo and confirm points wait for those flows. Level thresholds are 0 / 15 / 50 / 150 / 400; "Contributor" appears from level 3. Levels are shown on `/me` and in the `/mod` queue, and nothing is gated.
- *Edits (sec. 10.4):* the optional "Anything we should know?" note (≤ 200 characters) and the "Please double-check this" toggle are on the existing edit dialog; it stays a dialog rather than a sheet. Anonymous edit proposals remain allowed (the existing policy); they are attributed only when signed in. The editor sees "Your edit is awaiting review" or the rejection reason on the gym page.
- *`/mod` (sec. 10.5):* the Pending-review dialog is gone. "Approve" applies whatever the moderator corrected in the panel (name, suburb, address, notes), so Edit-and-approve is one action. Reject requires a reason. R opens the reason field and never rejects by itself; Escape only closes the panel.
- *`/add` (sec. 10.3):* a page at every width (no separate mobile sheet). Submitters cannot update their pending row (RLS), so step 2 comes before the single insert rather than after it: step 1 already has "Submit for review", and "Add details" is optional. There is no reverse geocoder, so the area is copied from the nearest gym within 25 km (editable in step 2); with no gym nearby, step 2 asks for it. The website field is omitted (no column). A gym within 150 m of the crosshair is flagged as a likely duplicate with a link to its page.

**2026-09-26: Brand Pass (branch `feature/bouldeer-brand-pass`, stacked on Phase 4; owner: "cute character + mature Field Guide interface").**
- *Sources:* the owner's deer renders are now in the repo (`design/mascot/deer/`, renamed by pose, README). The panda-app screenshots that informed the START/seal/collecting ideas stay local (`design/references/panda/`, git-excluded: third-party captures, public repo).
- *Locked by the owner:* app icon = cream head-on-boulder; paper-toned mini maps on gym/region pages; START disc mustard; boulder-with-holds photo placeholder; seal wording BOULDEER only.
- *Palette:* fawn and bark added as brand roles (identity and warmth, never controls or large fills); forest retuned to the art's spruce (#3B5E47), mustard to its gold (#DDA23A); paper nudged toward the art's cream; `stamp.red` removed (stamps are forest + mustard emblem); highlight roles renamed collect. Measured: white on forest 7.3:1, fawn.8 labels 5.2:1, collect text 4.7:1, focus ring 3.3:1 (v1.0's was 2.6:1, below the 3:1 non-text minimum).
- *Line:* the 1.5px ink object line returns on the primary button, START, cards, carousel cards, place tiles, the seal (sec. 4.2); rows and panels keep 1px hairlines.
- *Type:* Fraunces loads its SOFT axis; display SOFT 50, wordmark and seal lettering SOFT 100.
- *Marks:* head.svg re-measured against the source (head outline, spots, muzzle; source colours); new antler crest, stamp head, seal (inline + static outlined via fonttools, a dev-time tool, not a project dependency), app icon (any + maskable, PNG exports rendered in the browser), favicon; top-bar lockup; START medallion (fawn on mustard is 1.02:1); compact-seal avatar; manifest and theme colours cream.
- *First-run art:* chalking-up and backpacker traced from the source by palette-snapping (flat, one fur shade step); one character per screen besides START.
- *Bug found:* `assets/contour.svg` contained "--" inside an XML comment, so it never parsed standalone and the contour placeholder never rendered. Fixed; a test now checks every SVG asset.
- *Not done in this pass:* the Phase 5 poses (traveller-passport, topped-out, dyno, high-five), the stamp component, and the passport page.

**2026-09-27: Phase 5 (on `feature/bouldeer-brand-pass`, as the owner asked; owner decisions: 500 m + confirm fallback, local migration, note only).**
- *Poses:* all ten source renders reviewed; Phase 5 needs three new traces (traveller-passport: empty passport; topped-out: milestone sheet; dyno: new highest grade), made with the committed `design/tools/trace_mascot.py` (topped-out adds an opt-in "granite" sample group). high-five, rest-day, on-the-wall and fell-off are not traced (not used in Phase 5).
- *Schema:* `checkins` per sec. 11.2 (migration `20260927090000_checkins.sql`, local stack only, `test-rls-local.js` 85/85). A check-in adds the `climbed` mark in the database, with the person's own rights. Not applied to production; until it is, check-in says "Check-ins are not switched on yet".
- *Flow:* Check in is the gym page's primary action ("Checked in today" for 12 hours after). The stamp lands in 320 ms (`ease-stamp`, instant under reduced motion). One passport sentence follows, then Log this session (gym pre-filled) · Share · Done. The milestone sheet appears when the check-in sheet closes, never more than once per session (sessionStorage plus an in-memory flag).
- *Passport:* `/me/passport` (a Passport tab on /me): stat line, one stamp per city (suburb until a city field exists), tap to filter the recent check-ins. The traveller appears only when there are no check-ins. The contour page texture is not used yet.
- *Milestones:* first stamp; every 5th distinct gym; first stamp abroad, then "First gym in <country>" (home = the browser locale's region; the home country never counts); a new highest sent grade within V-scale, Font, YDS or French (read from what was typed; not the first ever grade). Highest shows; others are listed.
- *Share card:* 1080 x 1350 canvas; the stamp is redrawn natively because SVG-as-image cannot use web fonts. Web Share with the file where supported, else a PNG download.
- *START (phones):* a sheet with "Check in at <gym>" (the gym page or selected gym) or "Check in nearby" (nearest gym within 500 m), and Log a session.
- *Layout:* the mobile gym action row shows four 44px buttons with the icon over a short label (sec. 8.3); content-sized columns overflowed with the fourth button.
- *Not built:* the Explore first-run empty state (sec. 7.10) never triggers while the dataset always has gyms in view.


**2026-09-27: pre-merge audit fixes (owner-approved; on `feature/bouldeer-brand-pass`).**
- *Service worker:* a duplicate precache entry (`icons/icon.svg`, Brand Pass B) made every install fail, so there was no offline shell; fixed, and the test worker now rejects duplicates like the real Cache API.
- *Check-in limits:* the 12-hour and 30-a-day rules are enforced in the insert trigger under a per-person transaction lock, so simultaneous requests cannot exceed them (the audit got 4 of 8 through at one gym, and 33 in a day). The server names the refusal: not open for check-ins / already checked in here today / daily check-in limit reached, and the app shows the matching message (an ineligible gym is never reported as the limit).
- *Check-in sheet:* closing it while the stamp saves keeps the check-in, confirms it with a toast and still shows an earned milestone (it used to throw). After stamping, focus moves to Done.
- *Phones:* the check-in, milestone and START sheets are bottom sheets below 768px (sec. 6.3, 6.5, 11.1, 12.3): full width up to 560px, top corners, top hairline, slide up, actions padded clear of the home indicator; one position, no grabber (modal, like All filters). Tablet and desktop keep the centred dialog.
- *START:* its accessible name is "Start: check in at a gym or log a session" (the visible label stays "Log").

**2026-09-28: real-phone test fixes (owner-reported on an iPhone; on `feature/bouldeer-brand-pass`).**
- *Toasts were invisible on every page:* the toast lived inside `#explore`, which is hidden while a page shows, so "Check in" looked like it did nothing (signed in, production has no `checkins` table: the only feedback was "Check-ins are not switched on yet"; the 500 m refusal was invisible too). The toast now lives in the app shell, fixed below the top bar (below the status bar on phones), wraps, and sits above dialogs (`--z-status`). Phones also say "Checking your location…" while GPS works. The 500 m rule is unchanged.
- *Log a session:* the climb row overflowed the dialog at every width (the shared `.field input` rule outranked the row's widths); it now wraps onto two lines. The 2,000-option gym `<select>` is a picker: search by gym, city, region or country (50 results at most), or browse continents and countries, collapsed; a country's gyms render only when opened.
- *Regions (`/in`):* a search field over countries, regions, cities and gyms (the Explore search index); continents start collapsed.
- *Display name:* production has no `profiles` table until migration `20260926084510` is applied, so every save failed with "try again". No new migration: /me now says display names are not switched on yet and disables the form; other failures get accurate messages.
- *Me tabs:* "Saved1" / "Climbed2": the flex tab dropped the space before the count; a token gap restores it.
- *Sign-in redirect on Netlify:* Supabase Auth configuration, not app code (the app asks to return to the current page; the Auth server falls back to the Site URL for any URL not on the Redirect URLs allow-list). Owner action: add the Netlify domain.

**2026-09-29: second real-phone pass.**
- *Deer eyes were see-through:* the tracer dropped every near-white pixel as background, so eye whites, highlights, chalk and socks were holes (visible where the milestone deer breaks the sheet edge over the dimmed page). Background is now only what touches the image edge; enclosed white is traced as white, and real gaps between limbs are listed per pose (`design/tools/README.md`). All five traced poses were regenerated; colours, outlines and proportions are otherwise unchanged.
- *Log a session, Date vs Mood:* iOS Safari sizes date inputs natively, so the Date box did not match the Mood select. Single-line pickers share one fixed height; on iOS the date input drops its native box.

**2026-10-03: two new traced poses; Explore first run built.**
- *New poses:* `field-notes` (seated, writing in a notebook) and `fresh-stamp` (arms up, open passport with a fresh stamp) were generated from the owner's renders as references (same character sheet, sec. 12.0) and traced with the Brand Pass tracer (opt-in `ground` extra: the source's soft ground shadow is background). Reviewed at 48, 96 and 160px beside the existing poses.
- *Roles:* field-notes replaces the backpacker on the first-run /me Saved tab (saving and marking is note-keeping; the backpacker is travel). fresh-stamp carries the travel milestones (first gym in a country, first stamp abroad, every 5th gym); topped-out keeps the first stamp, dyno a new highest grade. The third new source, `pin-drop`, is not traced and has no product surface yet.
- *Explore first run (sec. 7.10):* built as specified with the backpacker; the "location denied" wording is read as "no home area", since Explore never asks for location on landing.

**2026-10-03: page header art (sec. 13A).**
- Regions, signed-out Log and signed-out Me open with a flat-vector scene (wall-as-world-map, session still life, climber's shelf). The pages were a title, one line and a button; Panda Bouldering screenshots were the mood reference for the warm illustrated header, nothing was copied.
- Drawn as SVG by a seeded generator rather than AI raster renders: crisp at every width, about 10-40 KB each, and the brand palette exactly (the image-generation workspace was also out of credits). No character, so sec. 12.2 holds.

**2026-10-03: START label, final type colours, two contrast fixes (Lighthouse).**
- *START label:* "Check in". START opens the check-in / log-a-session sheet, and mustard is the collect colour (stamps), so check-in is its headline; "Log" duplicated the Log tab next to it (the diary). The visible text stays inside the accessible name ("Start: check in at a gym or log a session"), WCAG 2.5.3.
- *Lake and plum are final:* type-tag text lake.7 on lake.3 4.82:1 and plum.7 on plum.3 5.87:1 (AA); pins on the rock map lake 4.01:1, plum 2.88:1 (the ink outline and the paper dot carry the edge); simulated protan/deutan/tritan keep both clearly apart from ember; lake vs plum is the closest pair under red-green deficiency, which is why the type is always also named (tags, filters). Decision 19.1 resolved.
- *Boulder tag text:* ember.7 `#B85A28` measured 2.95:1 on ember.3; now `#8A3F17` (4.77:1; 7.3:1 on paper).
- *Map attribution:* Lighthouse (production, mobile, 2026-10-03) scored accessibility 96 on `/` with one failure: the attribution used the rock theme's secondary text on its paper chip (2.66:1). New token `--map-control-text` (ink.9, 5.26:1). `/in` and `/log` scored 100.

**2026-10-04: gym information (Phase 4 data, sec. 8.1-8.2).**
- *Fields:* description (the public About text), website, weekly hours (one short text per weekday, so the Essentials panel can show a week with today emphasised), day pass (free text, because prices come with conditions and currencies the gym states in its own words) and facilities (a fixed list of eight chips). Photos stay one link.
- *Research notes are separate:* `notes` stays the import pipeline's research remark (part of its content hash, so it is not rewritten); visitors see `description`, falling back to the few genuine legacy lines `publicNotes()` keeps. The edit form edits `description`; approving an edit never overwrites `notes`.
- *Progressive pages:* each Essentials row and the Facilities section appear only with data; the single contribution prompt now names exactly what the edit form accepts ("Add the hours, website, day-pass price or a photo") and opens the dialog at the hours. `/add` step 2 asks for website, day pass and description; hours and facilities come with a later edit.
- *Deploy order:* the migration must be applied before this code ships (edit proposals and new gyms send the new columns).

**2026-10-04: final-stage UX follow-ups (audit 2026-10-03).**
- *Nearest first:* the list sorts by distance by default: to the visitor once located ("Nearest to you"), otherwise to the centre of the area in view ("Nearest to centre"). Alphabetical stays one tap away.
- *Orientation:* a first-time visitor gets one line above the list, "Bouldeer maps thousands of climbing gyms in 80+ countries, researched gym by gym and kept current by climbers. About", once per device, dismissable. It renders at start-up with fixed wording: inserting it with live counts when the data arrived pushed the list down (layout shift 0.075 vs 0.026 measured). No character (the first-run Explore art stays as built).
- *Filters only the data can answer:* "Has photos" (chip and All filters section) appears only once 5% of gyms have a photo; kept visible while it is on.
- *Nearby:* dense rows (name, area, distance) while none of the nearby gyms has a photo; the photo-card strip returns automatically when one does (DNA #2).
- *START signed out:* the sheet says what check-in and the log are and offers "Sign in to start" instead of check-in buttons that only end in a sign-in prompt. The sign-in dialog names gyms and check-ins.

**2026-10-04: metros across regions, sitemap scope, link previews.**
- *Cross-region metros:* a region page lists a metro whose core is elsewhere once 2+ of the metro's gyms are in that region (Tokyo on Kanagawa, Seoul on Gyeonggi), counted by those gyms; the core region counts the whole metro. Gym breadcrumbs name the metro whenever their region page lists it.
- *Sitemap:* suburb/area pages only with 2+ gyms (a single-gym area page repeats its gym page); metro pages always.
- *Link previews:* chats and crawlers get each gym's and place's own title, description and link (photo when it has one) from a small function; people still load the static app. Day pass stays free text and photos one link for v1 (owner).

**2026-10-04: Open now, today's hours in discovery, the update prompt.**
- *Open now (sec. 7.4, 7.6):* rows, cards, the carousel, the peek card and the gym page's Essentials say "Open · until 10pm" (text-success) or "Closed · opens 6am" (text-secondary) when the gym's hours can be read, and nothing when they cannot (DNA #3). Parsed by `hours.js`, which returns null for any day string that is not a plain shape (wrong is worse than unknown); the "Open now" chip (`open=1`, no sign-in) keeps only gyms that are open, never unknown ones. A row stays 56px: the text is one non-wrapping span at the right of the second line and the place name ellipsises first.
- *Time zone rule:* a gym is judged in its own zone, never the visitor's. The zone comes from a small table by country, with state tables only where a country spans zones among the gyms we list (US, CA, AU, RU, BR, MX, ID; all of China is Asia/Shanghai); a few split states (TN, FL, KY, IN, TX and others) are decided by position, and a state that is not in a table is unknown. A gym with no zone uses the browser's zone only when it lies within 300 km of the visitor's located position; otherwise its status is unknown. Yesterday's past-midnight tail counts, a day with no entry is unknown, and the small hours need yesterday to be readable.
- *Chip threshold (sec. 7.6):* "Open now" is offered only when at least 10% of the gyms in the area being viewed have readable hours (the searched place, else the metro that holds 60% of the view, else the country that holds 60%, else the gyms in view when they span several countries); it stays visible while on. Today that is most of the US, Germany, Japan, France, the UK, Switzerland and Australia, and almost none of China (7 of 377) or South Korea (0 of 121), where the chip stays hidden.
- *Cost:* the Explore list read now includes `hours` (about +186 KB raw, +19.5 KB gzip on 2,272 gyms). The open/closed text is worked out only for rendered rows and refreshed in place once a minute while Explore shows.
- *Update prompt:* when a newer service worker has installed behind an open page, a toast offers "Bouldeer has finished a climb, please refresh the page" with Refresh (copy changed 2026-10-05; was "A newer Bouldeer is ready"); the page never reloads on its own. A hidden control stays hidden everywhere (`[hidden]` in base.css beats a component's own display; this is what kept the "Has photos" chip showing).

**2026-11-28: three more poses (owner-approved), branch `feature/poses-highfive-restday-pindrop`.**
- *High five, rest day, pin drop:* traced like the 2026-11-22 poses (README), placed per sec. 12.2 tier 3b: high-five as a one-time /me card after the first approved contribution (flag `bouldeer_highfive_<userId>`), rest-day in the Log calendar slot after a quiet week, pin-drop on the /add confirmation. One character per screen holds: the high-five card outranks the medal, the seal and first-run art. Service worker cache v65.
