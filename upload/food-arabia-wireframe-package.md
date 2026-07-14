# Food Arabia Exhibition Wireframe Package

## Document Role

This document is the first visual-phase wireframe package for the Food Arabia Exhibition website.

It translates the strategic direction from:

- `food-arabia-website-design-guide.md`
- `food-arabia-website-execution-blueprint.md`

into concrete layout structures that can be reviewed before high-fidelity visual design begins.

This is not a technical document and not a final copywriting document. It is a practical grayscale design reference showing:

- what appears where
- how the layout is grouped
- how the navigation behaves
- how the homepage is structured on desktop and mobile
- how the footer and partner rail are composed
- how incomplete business content should be handled gracefully

The goal is to remove structural ambiguity before any full visual mockups are produced.

---

# 1. Global Design Frame

## 1.1 Visual intent

The website should feel like a modern international trade exhibition platform.

It should communicate:

- credibility
- commercial value
- event scale
- practical usefulness
- premium cleanliness
- controlled motion

It should not feel like:

- a consumer food brand
- a restaurant site
- a festival microsite
- a corporate brochure template
- a decorative concept page

## 1.2 Wireframe interpretation rules

These wireframes are grayscale by intention.

They define:

- hierarchy
- spacing logic
- content rhythm
- media placement
- CTA priority
- relative emphasis

They do not yet define:

- final colors
- final typeface
- final image selection
- final microcopy
- final animation durations

## 1.3 Layout behavior principles

### Open section architecture
Sections should mostly live as clean horizontal bands with strong internal content constraints.

Avoid turning each section into a floating isolated card.

### Controlled content width
Text and content should align to a clear central content frame. Full-width media can exist, but reading zones should remain disciplined.

### Strong first-screen hierarchy
The first screen should always answer:

- what is this event?
- where and when is it?
- what can I do now?

### Equal treatment for the two primary journeys
The visitor and exhibitor paths should feel intentionally balanced on the homepage, even if one CTA is more prominent in selected locations.

### Practicality over novelty
Every module must support understanding, conversion, or planning.

## 1.4 CTA hierarchy framework

### Global default hierarchy
- Primary: Register to Visit
- Secondary: Book a Stand
- Tertiary: Download Brochure

### Wireframe conventions
In these wireframes:

- `[PRIMARY CTA]` indicates strongest action
- `[SECONDARY CTA]` indicates second-level action
- `text link` indicates tertiary action

## 1.5 Whitespace and rhythm

The site should breathe.

General rhythm principles:

- hero = largest, most cinematic zone
- event facts rail = compact structural band
- editorial sections = medium to generous vertical spacing
- practical modules = tighter but still comfortable spacing
- footer = calm, spacious, not compressed

## 1.6 Media usage logic

### Hero
One full-scale cinematic background video or poster image.

### Main body
Primarily static photography and structured media blocks.

### Secondary motion moment
One intentional event film module later on the homepage.

### Do not
- autoplay video in multiple sections
- overload sections with decorative motion
- use tiny decorative thumbnails for no reason

---

# 2. Wireframe Legend

Use this legend when reading the ASCII wireframes.

- `====` structural band / separation
- `[ ... ]` interactive item or content block
- `( ... )` annotation or optional notes
- `|` vertical grouping or columns
- `>` direction or progression
- `CTA` call to action
- `MEDIA` image / video / poster area
- `COPY` text block
- `META` practical info block

All content names are structural placeholders unless marked as factual.

---

# 3. Header System Wireframes

The header is a three-layer exhibition system on desktop and a condensed action-first system on mobile.

---

## 3.1 Desktop Homepage Header - Top State

```text
====================================================================================
| DATE / EVENT WINDOW | VENUE / CITY                           COUNTDOWN | LANG     |
====================================================================================
| LOGO / BRAND LOCKUP                     EVENT DESCRIPTOR      [Book a Stand] [Register] |
====================================================================================
| Visit | Exhibit | Programme | Exhibitors | Partners | News | About                  |
====================================================================================
(transparent or lightly treated over hero)
```

### Structural notes

- Layer 1 is a slim utility strip.
- Layer 2 is the primary identity and conversion row.
- Layer 3 is the navigation row.
- All three together should still feel lighter than the hero content, not heavier.
- The logo should not be crowded by small adjacent text.
- The CTA area must stay stable in width to avoid layout shifts.

### Alignment logic

- Left side anchors the identity of the event.
- Right side anchors action.
- Navigation row spans beneath in a clean straight line.
- Content edges of all rows should align vertically.

### Content behavior

Layer 1 should include only truly useful utility information.

Layer 2 should contain:
- logo
- possibly one short metadata line or event descriptor
- two main actions

Layer 3 should not include every page link. Deep links belong in dropdown panels.

---

## 3.2 Desktop Homepage Header - Scrolled State

```text
====================================================================================
| LOGO              Visit | Exhibit | Programme | Exhibitors | Partners | News | About |
|                                              [Book a Stand] [Register]             |
====================================================================================
(solid light background, compact height)
```

### Structural notes

- The utility bar may collapse completely or reduce into a minimal summary line depending on height testing.
- The scrolled state must feel compact and efficient.
- It should remain clearly premium, not utilitarian.

### Behavior rules

- Logo becomes slightly smaller.
- Nav text becomes darker and more practical.
- CTA visibility remains strong.
- Transition should feel fast and quiet.
- The scrolled header should not consume too much vertical space on laptop screens.

---

## 3.3 Inner-Page Desktop Header

```text
====================================================================================
| DATE / VENUE                                              LANG                    |
====================================================================================
| LOGO / BRAND                            [Book a Stand] [Register to Visit]        |
====================================================================================
| Visit | Exhibit | Programme | Exhibitors | Partners | News | About                |
====================================================================================
```

### Structural notes

- Inner pages start in the solid header state.
- The utility bar remains acceptable on desktop if it stays quiet.
- The active top-level nav section must be visually distinct.

### Use case

This state is used for:
- Visit
- Exhibit
- Programme
- Exhibitors
- Sectors
- Partners
- Venue & Travel
- News
- About
- Contact

---

## 3.4 Mobile Header - Closed State

```text
======================================================
| LOGO                      [Register]        [Menu]  |
======================================================
```

### Structural notes

- Mobile should not try to preserve all three desktop layers visibly.
- The mobile header must expose one strong action without overwhelming the top area.
- Register is the default visible action because it is the broadest primary journey.

### Optional variation

On the Exhibit page or targeted exhibitor campaign pages, the visible button may switch to `[Book a Stand]`.

### Content rules

- Keep the logo readable.
- Keep tap targets comfortable.
- Do not squeeze date, venue, countdown, and both CTAs into the closed state.

---

## 3.5 Mobile Navigation Drawer - Open State

```text
======================================================
| LOGO                                          [X]   |
======================================================
| DATE / EVENT WINDOW                                   |
| VENUE / CITY                                          |
| LANG                                                  |
------------------------------------------------------
| [Register to Visit]                                   |
| [Book a Stand]                                        |
| Download Brochure                                     |
------------------------------------------------------
| VISIT        >                                        |
| EXHIBIT      >                                        |
| PROGRAMME    >                                        |
| EXHIBITORS   >                                        |
| PARTNERS     >                                        |
| NEWS         >                                        |
| ABOUT        >                                        |
------------------------------------------------------
| Contact                                               |
| Privacy / Terms / Accessibility                       |
======================================================
```

### Structural notes

- Primary actions appear near the top, before deep navigation.
- Main categories can expand accordion-style to reveal secondary links.
- The drawer should feel like a focused mobile route map, not a dumping ground.

### Accordion behavior

When opened, a section reveals only useful grouped links, for example:

```text
VISIT
- Why Visit
- Register
- Sectors
- Venue & Travel
- Visitor FAQ
```

### Design caution

Do not insert promotional imagery in the mobile drawer.

---

# 4. Mega Menu Wireframes

Each desktop mega menu should behave like a curated panel, not a default dropdown list.

Recommended composition:
- left = grouped links
- right = one feature block
- overall = breathable, clean, warm-light panel

---

## 4.1 Visit Mega Menu

```text
====================================================================================
| VISIT                                                                      [X]     |
------------------------------------------------------------------------------------
| Why Visit                  | FEATURE PANEL                                         |
| Visitor Registration       | Short value statement                                 |
| Who You Will Meet          | Supporting line                                       |
| Sectors                    | [Register to Visit]                                   |
| Programme Highlights       | (optional small event-floor image)                    |
| Venue & Travel             |                                                       |
| Visitor FAQ                |                                                       |
====================================================================================
```

### Notes

- The feature panel should reinforce visitor value, not repeat the link list.
- If event photography is weak or unconfirmed, omit the image and keep the panel text-based.

---

## 4.2 Exhibit Mega Menu

```text
====================================================================================
| EXHIBIT                                                                    [X]     |
------------------------------------------------------------------------------------
| Why Exhibit                | FEATURE PANEL                                         |
| Market Opportunity         | Short exhibitor value statement                       |
| Stand Options              | [Book a Stand]                                        |
| Exhibitor Guide            | Download Brochure                                     |
| Logistics & Services       | (optional focused business/event image)               |
| Floor Plan (conditional)   |                                                       |
| Exhibitor FAQ              |                                                       |
====================================================================================
```

### Notes

- The CTA should be commercially strong here.
- If stand options or floor plan are not ready, remove those links rather than publish weak placeholders.

---

## 4.3 Programme Mega Menu

```text
====================================================================================
| PROGRAMME                                                                  [X]     |
------------------------------------------------------------------------------------
| Programme Overview         | FEATURE PANEL                                         |
| Full Schedule              | Next highlighted session or theme                     |
| Speakers                   | [View Programme]                                      |
| Conference Themes          | (optional date/time snippet if real)                  |
| Live Demonstrations        |                                                       |
| Matchmaking (conditional)  |                                                       |
====================================================================================
```

### Notes

- If no detailed programme exists yet, the feature panel can display thematic tracks instead of a fake session.
- Only show Live Demonstrations or Matchmaking if they are real, defined offerings.

---

## 4.4 Exhibitors Mega Menu

```text
====================================================================================
| EXHIBITORS                                                                 [X]     |
------------------------------------------------------------------------------------
| Exhibitor Directory       | FEATURE PANEL                                          |
| Browse by Sector          | Search field or featured exhibitor                     |
| Browse by Country         | [Explore Exhibitors]                                   |
| Country Pavilions         | (optional company/pavilion preview)                    |
| Floor Plan (conditional)  |                                                        |
====================================================================================
```

### Notes

- If exhibitor data is not ready, replace the feature area with participation-focused copy and route users toward sectors or exhibitor recruitment.

---

## 4.5 Partners Mega Menu

```text
====================================================================================
| PARTNERS                                                                   [X]     |
------------------------------------------------------------------------------------
| Sponsors                  | FEATURE PANEL                                          |
| Strategic Partners        | Sponsor or partner overview line                       |
| Official Support          | Sponsorship/partnership CTA if applicable              |
| Media Partners            | (optional principal partner preview)                   |
====================================================================================
```

### Notes

- This panel should stay concise.
- It should not become a mini logo wall.

---

## 4.6 News Mega Menu

```text
====================================================================================
| NEWS                                                                       [X]     |
------------------------------------------------------------------------------------
| Latest News               | FEATURE PANEL                                          |
| Industry Insights         | Featured announcement or article                       |
| Media Gallery             | [Read More] or [View News]                             |
| Press & Media             |                                                        |
| Post-Show Report          |                                                        |
====================================================================================
```

### Notes

- If the content archive is not ready, reduce this panel significantly.
- Do not link to a thin article index or placeholder gallery.

---

## 4.7 About Mega Menu

```text
====================================================================================
| ABOUT                                                                      [X]     |
------------------------------------------------------------------------------------
| About Food Arabia         | FEATURE PANEL                                          |
| Event Positioning         | Confirmed date / venue summary                         |
| Organizers                | [Contact the Team]                                     |
| Venue & Travel            |                                                        |
| Contact                   |                                                        |
====================================================================================
```

### Notes

- This panel should help orient trust, not become long or self-promotional.

---

# 5. Homepage Desktop Wireframe

This is the main master layout for the homepage.

---

## 5.1 Full-page desktop wireframe

```text
====================================================================================================
| UTILITY BAR: DATE | VENUE / CITY                                       COUNTDOWN | LANG          |
====================================================================================================
| LOGO / EVENT DESCRIPTOR                                         [Book a Stand] [Register]         |
====================================================================================================
| Visit | Exhibit | Programme | Exhibitors | Partners | News | About                               |
====================================================================================================
|                                                                                            HERO    |
| [Eyebrow: event category]                                                                    VIDEO |
| FOOD ARABIA EXHIBITION                                                                        /   |
| Concise positioning statement                                                                    |
| DATE | VENUE | CITY                                                                              |
| [Register to Visit] [Book a Stand]   Download Brochure                                           |
|                                                                                                  |
|                                                                         visible motion / scale   |
|                                                                                                  |
|                                                                                 scroll cue       |
====================================================================================================
| DATE | VENUE | OPENING HOURS | ACCESS TYPE | DIRECTIONS                                          |
====================================================================================================
| VERIFIED PROOF / SCALE                                                                           |
| [Metric 1]      [Metric 2]      [Metric 3]      [Metric 4]                                       |
====================================================================================================
| MARKET OPPORTUNITY                                                                                |
| COPY BLOCK                                                      LARGE EDITORIAL MEDIA            |
| 1 short intro paragraph                                          (event/business image)          |
| 3 supporting points                                                                            |
====================================================================================================
| CHOOSE YOUR PATH                                                                                 |
| FOR VISITORS                                           FOR EXHIBITORS                            |
| short statement                                        short statement                           |
| - benefit                                              - benefit                                 |
| - benefit                                              - benefit                                 |
| - benefit                                              - benefit                                 |
| [Plan Your Visit]                                      [Explore Exhibiting]                      |
====================================================================================================
| SECTORS                                                                                          |
| [Sector] [Sector] [Sector] [Sector]                                                              |
| [Sector] [Sector] [Sector] [Sector]                                                              |
|                                                              View All Sectors >                  |
====================================================================================================
| EXPERIENCE FOOD ARABIA                                                                           |
| LARGE FEATURE MEDIA                               SELECTABLE EXPERIENCE LIST                     |
|                                                   > Conference Programme                         |
|                                                   > Live Demonstrations                          |
|                                                   > Matchmaking                                  |
|                                                   > Product Launches                             |
|                                                   > Innovation Showcase                          |
|                                                   > Country Pavilions                            |
====================================================================================================
| PROGRAMME PREVIEW                                                                                |
| DAY / TRACK TABS                                                                                 |
| [time] [session title] [format/stage] [speaker]                                                  |
| [time] [session title] [format/stage] [speaker]                                                  |
| [time] [session title] [format/stage] [speaker]                                                  |
|                                                      [View Full Programme]                      |
====================================================================================================
| EXHIBITORS / GLOBAL PARTICIPATION                                                                |
| FEATURED EXHIBITORS OR PRE-LAUNCH PARTICIPATION MESSAGE                                          |
| search / filters / featured logos only if real                                                   |
====================================================================================================
| EVENT FILM                                                                                       |
| LARGE POSTER FRAME + PLAY                            short supporting copy                        |
====================================================================================================
| VENUE & TRAVEL                                                                                   |
| VENUE MEDIA                                PRACTICAL INFO + MAP SNAPSHOT                         |
|                                            [Plan Your Journey]                                   |
====================================================================================================
| LATEST NEWS                                                                                      |
| [Article 1]                      [Article 2]                       [Article 3]                   |
====================================================================================================
| FINAL CTA: Take your place at Food Arabia                                                        |
| [Register to Visit] [Book a Stand] Download Brochure                                             |
====================================================================================================
| PRINCIPAL SUPPORT / FEATURED SPONSORS                                                            |
====================================================================================================
| CONTINUOUS PARTNER / MEDIA RAIL                                                                  |
====================================================================================================
| FOOTER                                                                                           |
====================================================================================================
```

---

## 5.2 Section-by-section layout notes

### Hero

- left-aligned content block
- strong negative space for the video to breathe
- copy width controlled
- CTA group should not wrap awkwardly on common desktop widths
- metadata should remain directly associated with the title, not separated too far below

### Event facts rail

- compact and practical
- feels like a structural bridge between cinematic hero and page body
- no icons required unless they improve scan speed

### Proof block

- equal-width metric items
- use large numerals and short labels
- if omitted, the market opportunity section moves up directly below facts rail

### Market opportunity

- editorial composition
- one dominant media asset, not a mosaic
- copy kept concise and business-focused

### Choose your path

- two substantial side-by-side panels
- each panel must be large enough to feel like a real route, not a teaser tile
- panels may share consistent geometry but use distinct imagery or tonal cues

### Sectors

- grid should be regular and easy to scan
- no chaotic masonry
- labels should stay visible at rest

### Experience module

- large media display on one side
- list-based content selector on the other
- no auto-advancing states

### Programme preview

- schedule rows should look practical, not decorative
- enough room for multi-line titles
- one clear CTA to full programme

### Exhibitors block

- should flex between two states:
  - ready directory preview
  - pre-launch exhibitor recruitment state
- layout must support both without redesigning the whole page

### Event film

- should feel like one intentional media invitation, not another hero
- play interaction must be obvious

### Venue & Travel

- practical details grouped clearly
- map or direction preview should not dominate more than venue information itself

### News

- keep to three cards maximum on the homepage
- if no real editorial content exists, remove this section entirely

### Final CTA

- concise
- strong visual closure
- easy transition into sponsorship recognition

---

# 6. Homepage Mobile Wireframe

The mobile homepage should preserve the same story while simplifying module density and compressing interaction patterns.

---

## 6.1 Full-page mobile wireframe

```text
==============================================================
| LOGO                               [Register]      [Menu]   |
==============================================================
| HERO VIDEO / POSTER                                           |
| EVENT CATEGORY                                                |
| FOOD ARABIA                                                   |
| EXHIBITION                                                    |
| concise positioning line                                      |
| DATE / VENUE                                                  |
| [Register to Visit]                                           |
| [Book a Stand]                                                |
| Download Brochure                                             |
==============================================================
| DATE                  | VENUE                                 |
| OPENING HOURS         | DIRECTIONS                            |
==============================================================
| VERIFIED PROOF / SCALE                                       |
| [Metric]   [Metric]                                           |
| [Metric]   [Metric]                                           |
==============================================================
| MARKET OPPORTUNITY                                            |
| MEDIA                                                         |
| short intro                                                   |
| support point                                                 |
| support point                                                 |
| support point                                                 |
==============================================================
| FOR VISITORS                                                  |
| IMAGE                                                         |
| short statement                                               |
| benefit                                                       |
| benefit                                                       |
| benefit                                                       |
| [Plan Your Visit]                                             |
==============================================================
| FOR EXHIBITORS                                                |
| IMAGE                                                         |
| short statement                                               |
| benefit                                                       |
| benefit                                                       |
| benefit                                                       |
| [Explore Exhibiting]                                          |
==============================================================
| SECTORS                                                       |
| [Sector] [Sector]                                             |
| [Sector] [Sector]                                             |
| [Sector] [Sector]                                             |
| [Sector] [Sector]                                             |
| View All Sectors >                                            |
==============================================================
| EXPERIENCE FOOD ARABIA                                        |
| FEATURE MEDIA                                                 |
| > Conference Programme                                        |
| > Live Demonstrations                                         |
| > Matchmaking                                                 |
| > Product Launches                                            |
| > Innovation Showcase                                         |
| > Country Pavilions                                           |
==============================================================
| PROGRAMME PREVIEW                                             |
| tabs / theme selector                                         |
| [session row]                                                 |
| [session row]                                                 |
| [session row]                                                 |
| [View Full Programme]                                         |
==============================================================
| EXHIBITORS / PARTICIPATION                                    |
| preview or pre-launch content                                 |
==============================================================
| EVENT FILM                                                    |
| POSTER FRAME + PLAY                                           |
==============================================================
| VENUE & TRAVEL                                                |
| MEDIA                                                         |
| practical info                                                |
| [Plan Your Journey]                                           |
==============================================================
| LATEST NEWS                                                   |
| [Article 1]                                                   |
| [Article 2]                                                   |
| [Article 3]                                                   |
==============================================================
| FINAL CTA                                                     |
| [Register to Visit]                                           |
| [Book a Stand]                                                |
| Download Brochure                                             |
==============================================================
| PRINCIPAL SUPPORT / FEATURED SPONSORS                         |
==============================================================
| PARTNER / MEDIA RAIL OR WRAPPED LOGO GRID                     |
==============================================================
| FOOTER                                                        |
==============================================================
```

---

## 6.2 Mobile layout notes

### Hero

- hero height should be reduced compared with desktop
- keep the title block compact
- primary CTA must be visible early
- background video may become a lighter mobile clip or poster

### Event facts

- two-column wrapping layout is acceptable
- keep labels short and legible

### Visit / Exhibit

- stack visitor and exhibitor routes
- visitor section may appear first unless there is a business reason to foreground exhibitors

### Sectors

- simple 2-column grid is preferred
- avoid horizontally scrolling the main sector grid unless carefully controlled

### Experience module

- list can work like accordion tabs
- media should update above the selected item or remain fixed at the top of the module

### Programme preview

- keep rows compressed but readable
- allow multiline session titles
- filters should remain simple

### Footer and partner area

- use wrapped logos or restrained horizontal movement
- maintain readable contact and event info before secondary links

---

# 7. Footer and Partner Rail Wireframes

The page ending should behave as a unified system composed of multiple horizontal layers.

---

## 7.1 Desktop Footer Ending Structure

```text
====================================================================================================
| PRINCIPAL SUPPORT / FEATURED SPONSORS                                                            |
| [Logo] [Logo] [Logo]                                                                             |
====================================================================================================
| CONTINUOUS PARTNER / MEDIA RAIL                                                                  |
| [logo] [logo] [logo] [logo] [logo] [logo] [logo] [logo] ...                                     |
====================================================================================================
| LOGO / EVENT SUMMARY         QUICK LINKS             PRACTICAL INFO         STAY CONNECTED        |
| short description            Visit                   opening hours          newsletter             |
| date / venue                 Exhibit                 venue address          social links           |
| [Register] [Book a Stand]    Programme               email / phone          language switch        |
|                              Exhibitors              directions                                   |
|                              Venue & Travel                                                       |
====================================================================================================
| ORGANIZER | COPYRIGHT | PRIVACY | TERMS | COOKIES | ACCESSIBILITY                                |
====================================================================================================
```

### Notes

- The principal support band is static and calm.
- The continuous partner rail sits below it and can move slowly if enough logos exist.
- The information footer is spacious, not compressed.
- The bottom legal row is a true closing line.

---

## 7.2 Mobile Footer Ending Structure

```text
==============================================================
| PRINCIPAL SUPPORT / FEATURED SPONSORS                         |
| [Logo] [Logo]                                                 |
==============================================================
| PARTNER / MEDIA RAIL OR WRAPPED GRID                          |
| [logo] [logo] [logo] [logo]                                   |
==============================================================
| LOGO / EVENT SUMMARY                                          |
| short description                                             |
| date / venue                                                  |
| [Register to Visit]                                           |
| [Book a Stand]                                                |
--------------------------------------------------------------
| QUICK LINKS (accordion or list)                               |
--------------------------------------------------------------
| PRACTICAL INFO                                                |
| opening hours / address / email / phone                       |
--------------------------------------------------------------
| STAY CONNECTED                                                |
| newsletter / socials / language                               |
==============================================================
| ORGANIZER / PRIVACY / TERMS / ACCESSIBILITY                   |
==============================================================
```

### Notes

- On mobile, event info and contact should remain visible without digging.
- Accordion behavior is acceptable for lower-priority navigation lists.
- Avoid long auto-scrolling logo loops if they feel difficult to control on touch devices.

---

# 8. Fallback-State Wireframes

The design must remain credible before all business content is ready.

---

## 8.1 No Confirmed Stats Yet

### Replace proof block with:

```text
==============================================================
| MARKET OPPORTUNITY                                            |
| short strategic statement                                     |
| support point                                                 |
| support point                                                 |
| support point                                                 |
==============================================================
```

### Rule

Do not invent numbers. If no approved stats exist, the metrics block disappears entirely.

---

## 8.2 No Programme Schedule Yet

### Programme section becomes:

```text
====================================================================================================
| PROGRAMME THEMES                                                                                 |
| [Theme] [Theme] [Theme] [Theme]                                                                  |
| Conference format summary                                                                         |
| [Register to Visit] [Get Programme Updates]                                                       |
====================================================================================================
```

### Rule

Use themes, formats, or topical tracks rather than fake sessions.

---

## 8.3 No Exhibitors Yet

### Exhibitor block becomes:

```text
====================================================================================================
| EXHIBIT AT FOOD ARABIA                                                                            |
| sector overview / buyer audience statement                                                        |
| participation benefits                                                                            |
| [Book a Stand]   Download Brochure                                                                |
====================================================================================================
```

### Rule

This section changes purpose from proof to recruitment.

---

## 8.4 No Sponsors Yet

### Footer opening becomes:

```text
====================================================================================================
| ORGANIZED BY / EVENT BRAND                                                                        |
====================================================================================================
| FOOTER                                                                                            |
====================================================================================================
```

### Rule

If partner logos are not real, do not display a ribbon at all.

---

## 8.5 No News Yet

### Homepage behavior

The news section is removed entirely.

### Rule

Do not publish generic event filler articles just to preserve layout balance.

---

## 8.6 No Event Film Yet

### Replace event film with:

```text
====================================================================================================
| GALLERY / EVENT EXPERIENCE                                                                        |
| large image                                                                                       |
| short exhibition experience summary                                                               |
====================================================================================================
```

### Rule

One strong still image is better than a weak placeholder video module.

---

# 9. Content Block Inventory by Priority

This section helps determine which modules are essential and which are conditional.

## 9.1 Essential homepage blocks

These should exist in nearly all launch conditions:

- header
- hero
- event facts rail
- market positioning
- visit / exhibit split
- sectors
- venue & travel summary
- final CTA
- footer

## 9.2 High-value but conditional blocks

These should appear only when strong content exists:

- proof / scale metrics
- programme preview
- exhibitors preview
- event film
- partners rail
- news

## 9.3 Optional blocks

These depend on real event features and content maturity:

- business matchmaking
- country pavilions preview
- live demonstrations preview
- post-show report callout
- speaker spotlight band

---

# 10. Page Header Wireframe Pattern for Inner Pages

All inner pages should share a disciplined opening band rather than repeating the homepage hero formula.

## 10.1 Desktop pattern

```text
====================================================================================================
| SOLID HEADER                                                                                     |
====================================================================================================
| PAGE TITLE                                                                                        |
| Short positioning sentence                                                                        |
| [Primary Page CTA]   [Secondary CTA if needed]                                                    |
| (optional media strip or quiet page image)                                                        |
====================================================================================================
```

## 10.2 Mobile pattern

```text
==============================================================
| SOLID HEADER                                                  |
==============================================================
| PAGE TITLE                                                    |
| Short positioning sentence                                    |
| [Primary Page CTA]                                            |
| [Secondary CTA if needed]                                     |
==============================================================
```

### Notes

- Inner pages should be strong and direct.
- Do not over-style page headers with unrelated imagery.
- CTA choice should follow page purpose.

---

# 11. Review Checklist for the Wireframe Phase

Use this checklist before moving into high-fidelity visual design.

## 11.1 First impression

- Does the first screen make the event instantly understandable?
- Is the hero structured clearly enough even before final visuals are added?
- Does the header feel like an exhibition website header rather than a generic corporate header?

## 11.2 Conversion clarity

- Are Register and Book a Stand always easy to find?
- Is the CTA hierarchy consistent across states and devices?
- Are visitor and exhibitor journeys clear without being repetitive?

## 11.3 Navigation quality

- Are top-level nav labels concise and useful?
- Do the mega menus group information logically?
- Is the mobile drawer clean and scannable?
- Are incomplete or conditional items handled correctly?

## 11.4 Homepage flow

- Does the homepage move logically from awareness to trust to action?
- Are practical details visible early enough?
- Do sections feel structurally distinct without becoming disconnected?
- Is the page too long or reasonably paced?

## 11.5 Responsive logic

- Does the mobile version preserve the full narrative without overcrowding?
- Are stacked sections manageable and readable?
- Are there any desktop-only assumptions that break on mobile?

## 11.6 Credibility control

- Are any sections accidentally dependent on fake data?
- Are fallback states strong enough to launch with incomplete business assets?
- Does the design remain convincing without inflated proof elements?

## 11.7 Multilingual readiness

- Can the header handle longer French labels?
- Can layouts mirror properly for Arabic RTL?
- Are button groups flexible enough for translation expansion?
- Are compact rails and metadata bands robust enough for multilingual content?

## 11.8 Footer and page ending

- Does the ending feel complete and useful?
- Is the sponsor treatment controlled rather than noisy?
- Does the footer preserve event information, contact, and action?

---

# 12. Immediate Next Design Deliverables

Once this wireframe package is approved, the next visual design steps should be:

1. Header and mega-menu grayscale mockups
2. Homepage desktop grayscale mockup
3. Homepage mobile grayscale mockup
4. Footer and sponsor rail grayscale mockup
5. Visual direction board
6. High-fidelity hero study
7. High-fidelity homepage concept

This order keeps the project grounded in structure before aesthetics.

---

# 13. Final Note

This wireframe package is the project’s first real layout decision layer.

If high-fidelity design begins before these structures are respected, the project risks becoming visually attractive but strategically weak.

If these wireframes are followed carefully, the resulting website can remain:

- clean
- smooth
- commercially credible
- visually premium
- multilingual-ready
- launchable even when some content is still pending

That is the correct standard for Food Arabia Exhibition.
