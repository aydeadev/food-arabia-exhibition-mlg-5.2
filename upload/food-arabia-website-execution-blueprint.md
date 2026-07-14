# Food Arabia Exhibition Website Execution Blueprint

## Document Role

This document turns the strategic recommendations in `food-arabia-website-design-guide.md` into a concrete website design blueprint.

It defines:

- the approved design direction
- the exact proposed sitemap
- the global navigation and mega-menu contents
- the homepage desktop and mobile wireframe
- the purpose, content order, and CTA logic of every main page
- reusable content modules and their behavior
- required empty, pending, and pre-launch states
- the content and asset collection plan
- the recommended design sequence

This is still a design and content-planning document. It deliberately does not prescribe a technology stack, content management system, hosting solution, or implementation architecture.

---

# 1. Decision Status System

Every recommendation in this blueprint uses one of the following statuses.

## Locked Direction

A decision that should be treated as the default design direction unless new business information creates a genuine conflict.

## Conditional Direction

A recommended design that depends on confirmed content, assets, or an actual event service.

## Business Input Required

A factual item that the organizer must confirm before publication.

## Editorial Draft

Suggested wording or content structure that must be reviewed against real event facts before publication.

This status system prevents subjective design discussions from reopening structural decisions while keeping factual claims appropriately controlled.

---

# 2. Approved Creative Direction

**Status: Locked Direction**

The website will use a balanced hybrid direction:

- premium international visual tone
- direct B2B commercial structure
- cinematic first impression
- clean editorial layouts
- restrained, meaningful motion
- clear exhibition logistics
- strong dual conversion paths for visitors and exhibitors

The result should not feel luxurious for its own sake. It should feel polished because the hierarchy, media, content, and interactions are deliberate.

## 2.1 Experience statement

The intended impression is:

> Food Arabia is a credible, organized international trade exhibition where food-industry companies, buyers, suppliers, and decision-makers can discover opportunities and participate with confidence.

## 2.2 Primary design qualities

- authoritative
- clear
- international
- commercially useful
- energetic through real event media
- warm enough for the food sector
- quiet enough for business credibility

## 2.3 Explicit exclusions

Do not use:

- restaurant-like visual language
- food-delivery interface patterns
- generic corporate hero banners
- oversized decorative cards
- abstract gradient artwork as primary imagery
- heavy glass effects
- multiple autoplay video backgrounds
- exaggerated scroll effects
- unverified credibility claims

---

# 3. Conversion Priority

**Status: Locked Direction**

The website has two primary actions:

1. Register to Visit
2. Book a Stand

These actions should remain persistent throughout the experience, but not always at equal visual strength.

## 3.1 Default CTA hierarchy

### Homepage and general pages

- Primary: Register to Visit
- Secondary: Book a Stand
- Tertiary: Download Brochure

### Exhibit page

- Primary: Book a Stand
- Secondary: Download Exhibitor Brochure
- Tertiary: Contact the Exhibition Team

### Visit page

- Primary: Register to Visit
- Secondary: Plan Your Visit
- Tertiary: View Exhibitors

### Programme page

- Primary: Register to Visit
- Secondary: Add or Save Sessions, if that service exists

## 3.2 CTA naming rules

Use consistent labels across the site.

Preferred:

- Register to Visit
- Book a Stand
- Download Brochure
- View Programme
- Explore Exhibitors
- Plan Your Journey
- Contact the Team

Avoid vague labels such as:

- Learn More
- Join Now
- Discover More
- Get Started

A generic label may be used only when the destination is unambiguous from the surrounding content.

---

# 4. Final Proposed Sitemap

**Status: Locked Direction**

## 4.1 Main pages

1. Home
2. Visit
3. Exhibit
4. Programme
5. Exhibitors
6. Sectors
7. Partners & Sponsors
8. Venue & Travel
9. News & Insights
10. About
11. Contact

## 4.2 Supporting pages

- Visitor FAQ
- Exhibitor FAQ
- Speaker Directory
- Media Gallery
- Press & Media
- Post-Show Report
- Privacy Policy
- Terms of Use
- Cookie Preferences
- Accessibility Statement

## 4.3 Conditional pages

These pages should exist only if the underlying event service is confirmed.

- Business Matchmaking
- Country Pavilions
- Awards
- Live Demonstrations
- Floor Plan
- Stand Options
- Hotel Partners
- Visa Support
- Exhibitor Profile
- Speaker Profile

## 4.4 Pages that should not be created prematurely

Do not publish empty or weak pages merely to fill navigation.

Examples:

- a speaker page before speakers are confirmed
- a gallery containing unrelated stock images
- an exhibitor directory with fake companies
- a news archive with generic AI articles
- an awards page before an awards program exists

If content is not ready, integrate a concise preview into a stronger parent page or keep the route unpublished.

---

# 5. Proposed URL Structure

**Status: Locked Direction**

The following structure keeps routes understandable across languages and supports clear navigation.

```text
/
/visit
/visit/faq
/exhibit
/exhibit/stand-options
/exhibit/faq
/programme
/programme/speakers
/exhibitors
/exhibitors/[company]
/sectors
/partners
/venue-travel
/news
/news/[article]
/media
/about
/contact
```

Conditional routes:

```text
/programme/matchmaking
/programme/live-demonstrations
/country-pavilions
/floor-plan
/post-show-report
/press
```

Language handling will be determined later, but navigation and layout must be planned for English, French, and Arabic from the start.

---

# 6. Global Header Blueprint

**Status: Locked Direction**

The header is a three-layer exhibition navigation system on large screens. On smaller screens, it condenses while preserving the same information hierarchy.

## 6.1 Desktop state A: homepage at top

### Layer 1: event utility bar

Left:

- `[CONFIRM: event date]`
- `[CONFIRM: venue / city]`

Right:

- countdown, conditional
- language switcher

Design behavior:

- approximately 28-34 px visual height
- quiet typography
- light text over the hero or dark text on a lightly frosted neutral strip
- no unrelated utility links

### Layer 2: brand and conversion row

Left:

- Food Arabia logo
- event descriptor or date/venue lockup

Right:

- Book a Stand
- Register to Visit

Design behavior:

- logo receives enough width to remain legible
- CTA buttons use fixed, stable dimensions
- row feels confident and spacious
- background remains transparent or minimally treated over the hero

### Layer 3: main navigation row

Links:

- Visit
- Exhibit
- Programme
- Exhibitors
- Partners
- News
- About

Additional behavior:

- active or open menu state is unmistakable
- each item has a subtle dropdown indicator where applicable
- no direct `Contact` link in the main row; Contact remains in About, footer, and utility destinations

## 6.2 Desktop state B: scrolled

After the hero threshold:

- header becomes solid warm white
- logo reduces slightly
- navigation text becomes charcoal
- primary CTAs remain visible
- utility bar may remain slim or collapse based on final height testing
- transition duration should feel immediate and refined, approximately 180-250 ms

The scrolled header must not occupy excessive vertical space.

## 6.3 Inner-page header

Inner pages should use the solid version immediately.

Recommended behavior:

- utility bar remains visible on desktop
- brand row and nav are stable
- current section receives a clear active state
- page content begins below the header without overlap

## 6.4 Mega-menu blueprint

### Visit mega menu

Primary links:

- Why Visit
- Visitor Registration
- Who You Will Meet
- Sectors
- Programme Highlights
- Venue & Travel
- Visitor FAQ

Feature panel:

- concise visitor value statement
- optional event-floor image
- CTA: Register to Visit

### Exhibit mega menu

Primary links:

- Why Exhibit
- Audience & Market Opportunity
- Stand Options
- Exhibitor Guide
- Floor Plan, conditional
- Logistics & Services
- Exhibitor FAQ

Feature panel:

- concise exhibitor value statement
- CTA: Book a Stand
- secondary text link: Download Brochure

### Programme mega menu

Primary links:

- Programme Overview
- Full Schedule
- Speakers
- Conference Themes
- Live Demonstrations, conditional
- Business Matchmaking, conditional

Feature panel:

- next featured session or program announcement, once real
- CTA: View Programme

### Exhibitors mega menu

Primary links:

- Exhibitor Directory
- Browse by Sector
- Browse by Country
- Country Pavilions, conditional
- Floor Plan, conditional

Feature panel:

- exhibitor search field or featured exhibitor, once data exists
- CTA: Explore Exhibitors

### Partners mega menu

Primary links:

- Sponsors
- Strategic Partners
- Official Support
- Media Partners
- Become a Sponsor, if applicable

Feature panel:

- principal partner or sponsorship prospectus CTA

### News mega menu

Primary links:

- Latest News
- Industry Insights
- Media Gallery
- Press & Media
- Post-Show Report, conditional

Feature panel:

- one current featured announcement

### About mega menu

Primary links:

- About Food Arabia
- Event Positioning
- Organizers
- Venue & Travel
- Contact

Feature panel:

- confirmed event date and venue
- CTA: Contact the Team

## 6.5 Mega-menu visual behavior

- panel spans a meaningful portion of the header width
- maximum of two main content zones
- warm-white background
- restrained shadow and border treatment
- links have generous vertical spacing
- descriptions remain concise
- no nested fly-out menus
- keyboard focus and pointer interactions receive equal attention

## 6.6 Mobile header

At the top of the homepage:

- logo
- one primary action, normally Register
- menu icon

Inside the menu drawer:

- event date and venue
- two primary CTAs
- expandable grouped navigation
- language switcher
- contact route

Mobile menu groups should mirror the desktop mega-menu architecture, but without promotional images or complex multi-column compositions.

---

# 7. First-Visit Brand Sequence

**Status: Locked Direction with production validation required**

## 7.1 Sequence

```text
0 ms       Warm-white screen
100 ms     Wheat symbol begins to resolve
350 ms     Wordmark begins to appear
650 ms     Complete logo is visible
850 ms     Homepage becomes visible beneath the mark
1100 ms    Logo eases into the live page transition
1300 ms    Page is fully interactive
```

These timings are directional and should be tuned by feel.

## 7.2 Session behavior

- show once per browsing session
- do not replay between pages
- skip for reduced motion
- allow the page to become usable without waiting for the hero video
- do not display loading percentages or spinners

## 7.3 Asset dependency

The logo needs a clean production asset with transparent background and adequate resolution. Vector artwork is strongly preferred before final visual design.

---

# 8. Homepage Desktop Wireframe

**Status: Locked Direction**

```text
+------------------------------------------------------------------+
| UTILITY: date | venue                          countdown | language|
+------------------------------------------------------------------+
| LOGO + metadata                         Book a Stand | Register    |
+------------------------------------------------------------------+
| Visit | Exhibit | Programme | Exhibitors | Partners | News | About|
+------------------------------------------------------------------+
|                                                                  |
|  CINEMATIC HERO VIDEO                                            |
|                                                                  |
|  International Food, Beverage, Processing & Packaging Exhibition |
|  FOOD ARABIA EXHIBITION                                          |
|  Concise commercial positioning statement                        |
|                                                                  |
|  [Register to Visit] [Book a Stand]  Download Brochure            |
|                                                                  |
|                                              controlled media area|
|                                                    scroll cue     |
+------------------------------------------------------------------+
| DATE | VENUE | OPENING HOURS | TRADE ACCESS | DIRECTIONS          |
+------------------------------------------------------------------+
| VERIFIED PROOF / SCALE                                           |
| metric 1       metric 2       metric 3       metric 4             |
+------------------------------------------------------------------+
| MARKET OPPORTUNITY                                               |
| editorial copy                             large real event image |
+------------------------------------------------------------------+
| CHOOSE YOUR PATH                                                 |
| VISIT experience                         EXHIBIT experience       |
| benefits + CTA                           benefits + CTA           |
+------------------------------------------------------------------+
| SECTORS                                                          |
| image-led structured category grid                              > |
+------------------------------------------------------------------+
| EXPERIENCE FOOD ARABIA                                           |
| large changing media             selectable program pillars      |
+------------------------------------------------------------------+
| PROGRAMME PREVIEW                                                 |
| day / track controls | session list | View Full Programme         |
+------------------------------------------------------------------+
| EXHIBITORS / GLOBAL PARTICIPATION                                 |
| featured exhibitors or pre-launch participation message          |
+------------------------------------------------------------------+
| OPTIONAL BUSINESS MATCHMAKING                                     |
| only if this service is real and sufficiently defined            |
+------------------------------------------------------------------+
| EVENT FILM                                                       |
| large poster frame + play | concise supporting copy               |
+------------------------------------------------------------------+
| VENUE & TRAVEL                                                    |
| venue media | map / practical details | Plan Your Journey         |
+------------------------------------------------------------------+
| LATEST NEWS                                                       |
| article 1             article 2             article 3             |
+------------------------------------------------------------------+
| FINAL CTA: Take your place at Food Arabia                         |
| Register to Visit | Book a Stand | Download Brochure              |
+------------------------------------------------------------------+
| PRINCIPAL PARTNERS                                                |
+------------------------------------------------------------------+
| CONTINUOUS PARTNER / MEDIA RAIL                                   |
+------------------------------------------------------------------+
| GLOBAL FOOTER                                                     |
+------------------------------------------------------------------+
```

---

# 9. Homepage Mobile Wireframe

**Status: Locked Direction**

```text
+----------------------------------+
| Logo       Register       Menu   |
+----------------------------------+
| HERO VIDEO / POSTER              |
|                                  |
| Event category                   |
| FOOD ARABIA                      |
| EXHIBITION                       |
| concise supporting line          |
| date + venue                     |
| [Register to Visit]              |
| [Book a Stand]                   |
| Download Brochure                |
+----------------------------------+
| DATE | VENUE                     |
| HOURS | DIRECTIONS               |
+----------------------------------+
| VERIFIED PROOF, 2-column grid    |
+----------------------------------+
| MARKET POSITIONING               |
| image                            |
| concise copy                     |
+----------------------------------+
| FOR VISITORS                     |
| image + benefits + CTA           |
+----------------------------------+
| FOR EXHIBITORS                   |
| image + benefits + CTA           |
+----------------------------------+
| SECTORS, stacked / horizontal    |
+----------------------------------+
| EXPERIENCES, selectable list     |
+----------------------------------+
| PROGRAMME PREVIEW                |
+----------------------------------+
| EXHIBITORS / PARTICIPATION       |
+----------------------------------+
| EVENT FILM                       |
+----------------------------------+
| VENUE & TRAVEL                   |
+----------------------------------+
| NEWS                             |
+----------------------------------+
| FINAL CTA                        |
+----------------------------------+
| PARTNERS                         |
+----------------------------------+
| FOOTER                           |
+----------------------------------+
```

## 9.1 Mobile content rules

- do not compress desktop two-column layouts into tiny side-by-side blocks
- use full-width media followed by concise copy
- keep button labels intact
- show one primary CTA without scrolling when practical
- use a poster or mobile-optimized hero clip if background video threatens performance or readability
- do not rely on hover-only interactions

---

# 10. Homepage Module Specifications

## 10.1 Hero

**Purpose:** identify, position, and convert.

**Required content:**

- event name
- literal event category
- short positioning sentence
- confirmed date
- confirmed venue
- visitor CTA
- exhibitor CTA
- brochure link, if brochure exists

**Editorial draft:**

> International Food, Beverage, Processing & Packaging Exhibition
>
> FOOD ARABIA EXHIBITION
>
> Connecting global suppliers, manufacturers, buyers, and decision-makers across the food value chain.

**Business input required:**

- exact date
- exact venue and city
- whether `processing and packaging` are equal pillars or supporting categories
- whether the event is trade-only

**Media requirement:**

- real event footage where possible
- otherwise a professionally art-directed temporary film assembled around actual venue, business, food-industry, and trade contexts

**Fallback:**

A strong static image must work without video.

## 10.2 Event facts rail

**Purpose:** reduce uncertainty immediately.

**Recommended items:**

- date
- venue
- opening hours
- trade access type
- directions

**Interaction:**

- Directions opens the dedicated venue route or map action
- no carousel
- mobile can use a 2-column wrapping grid

## 10.3 Proof and scale

**Purpose:** establish credibility.

**Preferred metrics:**

- visitors
- exhibitors
- countries
- sectors or buyers

**Conditional rule:**

If no historic data exists, either:

1. use clearly labeled expected figures approved by the organizer, or
2. remove the metric block and let the market-positioning section follow the facts rail.

The design must not depend on animated counters.

## 10.4 Market opportunity

**Purpose:** explain why this exhibition deserves attention.

**Content framework:**

- one strong headline
- one concise paragraph
- three specific market or participation advantages
- one proof source or supporting fact, if available

**Draft headline options:**

- Where global food business meets regional opportunity
- A meeting point for the complete food value chain
- Built for trade across food, beverage, processing and packaging

The first is the recommended default until market positioning becomes more specific.

## 10.5 Visit / Exhibit paths

**Visitor benefits:**

- source products and suppliers
- compare categories and solutions
- meet manufacturers and distributors
- attend relevant program sessions
- build procurement and business relationships

**Exhibitor benefits:**

- reach trade buyers and procurement teams
- introduce products to regional markets
- find distributors and partners
- demonstrate capabilities in person
- build visibility across the industry

**Design:**

- visually distinct but equally important
- no nested cards
- use real contextual imagery
- CTAs route to dedicated pages

## 10.6 Sectors

**Homepage grouping:**

1. Food & Grocery
2. Beverages
3. Fresh, Organic & Healthy
4. Dairy
5. Meat, Poultry & Halal
6. Bakery, Confectionery & Snacks
7. Ingredients
8. Processing, Packaging & Cold Chain

**Reasoning:**

The client list is useful as detailed taxonomy, but too fragmented for homepage scanning. The grouped model communicates breadth without overload.

**Design:**

- image-led grid with stable geometry
- short label always visible
- description available on focus, selection, or within the layout
- each item routes to the relevant area of the Sectors page or filtered exhibitor list

## 10.7 Exhibition experiences

**Recommended experiences:**

- Conference Programme
- Live Demonstrations
- Business Matchmaking
- Product Launches
- Innovation Showcase
- Country Pavilions

**Conditional rule:**

Only publish services that actually exist.

**Interaction:**

- selectable list controls one media panel
- selected state remains obvious
- no auto-rotating content
- on mobile, use accordion or stacked sequence

## 10.8 Programme preview

**Ready state:**

- day tabs
- program-stream filters
- time
- title
- stage or format
- confirmed speaker
- full programme CTA

**Pre-programme state:**

- conference theme overview
- program-format explanation
- newsletter or registration CTA for updates

**Empty-state copy should not say:** `Coming soon` by itself.

It should explain what users can expect and offer a useful next action.

## 10.9 Exhibitor participation

**Ready state:**

- featured companies
- country representation
- directory search
- sector shortcut

**Pre-launch state:**

- headline aimed at prospective exhibitors
- overview of intended categories and buyer audience
- Book a Stand CTA
- brochure CTA

**Never:**

- populate fake exhibitors
- use irrelevant logos to make the event look established

## 10.10 Business matchmaking

**Status: Conditional Direction**

Include only if the organizer can define:

- eligibility
- meeting request process
- buyer qualification
- timing
- access conditions
- organizer support

Without those facts, treat matchmaking as a short possible benefit within Visit and Exhibit copy, not as a major homepage module.

## 10.11 Event film

**Purpose:** provide an intentional second media moment.

**Behavior:**

- large still image with play button
- video opens inline or in an accessible modal
- no autoplay audio
- include caption or short context

**Content:**

A 45-90 second event story is preferable to another background loop.

## 10.12 Venue and travel

**Homepage content:**

- venue image
- confirmed venue name
- city and address
- nearest airport or transport cue
- Plan Your Journey CTA

**Do not overload homepage with:**

- long visa conditions
- complete hotel lists
- complex transit details

Those belong on the dedicated page.

## 10.13 News

**Homepage content:**

- no more than three current items
- one can be featured more strongly
- show date and category
- route to complete archive

**Pre-editorial state:**

Omit this section rather than publish generic filler.

## 10.14 Closing CTA

**Editorial draft:**

> Take your place at Food Arabia

Actions:

- Register to Visit
- Book a Stand
- Download Brochure

**Behavior:**

- concise and full-width
- visually strong but not a giant marketing panel
- flows directly into partner visibility

---

# 11. Inner Page Header Pattern

**Status: Locked Direction**

Inner pages should not use a repeated full-screen video hero.

Recommended page header:

- breadcrumb where useful
- page title
- one clear positioning sentence
- primary page-specific CTA
- optional real image or restrained media band

Use hero-scale video only on Home. A featured campaign or major programme page may use video later if it has enough unique content to justify it.

---

# 12. Visit Page Blueprint

**Primary goal:** convert qualified visitors and help registered visitors plan.

**Primary CTA:** Register to Visit

## Section order

1. Visit page header
2. Why Visit
3. What You Can Source
4. Who You Will Meet
5. Exhibition Experiences
6. Programme Preview
7. Featured Exhibitors or participation preview
8. Visitor Planning Timeline
9. Venue & Travel summary
10. Visitor FAQ
11. Final registration CTA

## 12.1 Visit page header

Content:

- `Visit Food Arabia`
- concise value statement
- confirmed date and venue
- Register to Visit

## 12.2 Why Visit

Use five concrete benefits, not generic feature cards.

Recommended structure:

- source new products
- meet regional and international suppliers
- compare processing and packaging solutions
- identify business opportunities
- access relevant industry knowledge

## 12.3 What You Can Source

- grouped sector navigation
- link to full sectors page
- link to exhibitor directory when ready

## 12.4 Who You Will Meet

Potential verified audience categories:

- importers and exporters
- distributors and wholesalers
- retailers and supermarkets
- hospitality and catering buyers
- procurement professionals
- food manufacturers
- government and trade bodies
- investors

This list describes intended professional profiles and should be reviewed for actual event scope.

## 12.5 Visitor planning timeline

A useful practical sequence:

1. Register
2. Receive confirmation
3. Explore sectors and exhibitors
4. Build your programme
5. Plan travel
6. Attend

This can be shown as a simple linear guide, not a decorative timeline.

## 12.6 Visitor FAQ topics

- who can attend
- registration cost
- age or trade-access conditions
- badge collection
- opening hours
- venue access
- visa letters, if provided
- accessibility
- photography and filming policy

---

# 13. Exhibit Page Blueprint

**Primary goal:** turn commercial interest into stand enquiries.

**Primary CTA:** Book a Stand

## Section order

1. Exhibit page header
2. Commercial opportunity
3. Audience quality
4. Why Exhibit
5. Sector relevance
6. Participation and stand options
7. Included services
8. Exhibition preparation
9. Exhibitor proof or testimonials, only if verified
10. Logistics support
11. Exhibitor FAQ
12. Lead form / Book a Stand CTA

## 13.1 Exhibit page header

Content:

- `Exhibit at Food Arabia`
- one commercial value statement
- Book a Stand
- Download Exhibitor Brochure

## 13.2 Commercial opportunity

Must answer:

- which market or region the event provides access to
- who buyers are
- what product categories are relevant
- why face-to-face participation matters here

## 13.3 Audience quality

Use verified profiles and statistics when available.

Preferred evidence:

- buyer functions
- organization types
- decision-making seniority
- represented markets
- purchase interests

Avoid relying only on a large visitor number.

## 13.4 Stand options

Possible options, pending business confirmation:

- space only
- shell scheme
- pavilion participation
- sponsorship or enhanced visibility packages

Each should include:

- what is included
- who it suits
- minimum size if applicable
- CTA to inquire

## 13.5 Exhibitor preparation

Practical modules:

- key deadlines
- stand design approval
- shipping and customs
- visa and accommodation
- badges and staff passes
- marketing toolkit

## 13.6 Exhibitor CTA form context

The form should be paired with:

- expected response window
- contact details
- privacy note
- brochure link
- reassurance that submission is an enquiry unless payment/contract behavior is explicitly defined

---

# 14. Programme Page Blueprint

**Primary goal:** prove content value and help attendees plan time.

## Section order

1. Programme header
2. Programme positioning
3. Theme or track filters
4. Day selector
5. Schedule
6. Featured speakers
7. Side experiences
8. Registration CTA

## 14.1 Schedule row content

- start and end time
- title
- track or stage
- format
- language if relevant
- speaker names
- save/share action only if useful

## 14.2 Filters

Potential filters:

- day
- theme
- stage
- format
- language

Do not expose filters that produce tiny or empty results.

## 14.3 Speaker cards

Show:

- professional portrait
- full name
- role
- organization
- session link

Avoid bios directly in listing cards.

## 14.4 Pre-launch programme state

Use:

- confirmed themes
- content formats
- speaker or session announcement signup
- no fake schedule

---

# 15. Exhibitor Directory Blueprint

**Primary goal:** support sourcing and demonstrate participation.

## 15.1 Directory controls

- clear search field
- country filter
- sector filter
- optional pavilion filter
- result count
- clear filters action

## 15.2 Result item content

- logo
- company name
- country
- sector
- stand number, once confirmed
- short description

## 15.3 Listing design

A compact row or disciplined grid should prioritize scanning. Avoid large decorative cards that show very few results per screen.

## 15.4 Exhibitor profile, conditional

Possible content:

- brand identity
- company description
- sectors
- country
- stand location
- product highlights
- website link
- meeting request, only if the platform supports it

## 15.5 No-results state

- explain no match was found
- show Clear Filters
- suggest broader sector or country selection
- never leave an empty white area

---

# 16. Sectors Page Blueprint

**Primary goal:** communicate full exhibition scope and route users into relevant participants.

## Section order

1. Sectors header
2. sector overview statement
3. grouped sector index
4. detailed category bands
5. featured or cross-sector themes
6. exhibitor/visitor CTA

## 16.1 Proposed taxonomy

### Food & Grocery

- packaged food
- canned and preserved products
- ready meals
- grocery staples

### Beverages

- coffee and tea
- juices and soft drinks
- water
- dairy and specialty beverages

### Dairy

- milk and yogurt
- cheese
- butter and cream
- dairy ingredients and technology

### Meat, Poultry & Halal

- fresh and frozen products
- poultry
- processing
- halal certification and services

### Seafood

- fish and shellfish
- frozen seafood
- aquaculture
- seafood processing

### Bakery, Confectionery & Snacks

- bakery products and ingredients
- pastry
- chocolate and confectionery
- snacks
- bakery equipment

### Fresh, Organic & Healthy

- fruits and vegetables
- dried produce
- organic products
- vegan and free-from products
- functional nutrition

### Ingredients

- spices and herbs
- flavors
- additives
- enzymes
- functional ingredients

### Processing, Packaging & Cold Chain

- production machinery
- filling and automation
- refrigeration
- logistics
- packaging materials
- labeling and smart packaging

## 16.2 Featured categories

Dates, olive oil, and halal certification can be featured themes if the event strategy confirms their importance. They should not be elevated merely because they appeared in the raw document.

---

# 17. Partners & Sponsors Page Blueprint

**Primary goal:** establish trust and give agreed partner visibility.

## Section order

1. Partners page header
2. official support
3. principal / title sponsors
4. sponsor tiers
5. strategic partners
6. associations
7. media partners
8. sponsorship enquiry, if applicable

## 17.1 Logo treatment rules

- normalize visual size, not just file dimensions
- preserve required clear space
- never crop logos
- use adequate contrast
- link only when contractually or editorially appropriate
- add accessible names

## 17.2 Global ribbon relationship

The complete page provides hierarchy and context. The footer ribbon provides recurring recognition. They should use the same source of truth and tier logic.

---

# 18. Venue & Travel Page Blueprint

**Primary goal:** remove practical barriers to attendance.

## Section order

1. Venue header with real venue media
2. key location facts
3. map and directions
4. air travel
5. local transport and parking
6. accommodation
7. visa information
8. accessibility
9. local visitor essentials
10. Register CTA

## 18.1 Key facts

- official venue name
- hall or pavilion
- full address
- opening hours
- map link

## 18.2 Visa support

Do not imply visa approval. State clearly what documentation the organizer can or cannot provide.

## 18.3 Accommodation

Only call hotels `official` or `partner` hotels when formally confirmed.

---

# 19. News & Insights Blueprint

**Primary goal:** support announcements, authority, and year-round relevance.

## 19.1 Content categories

- Event News
- Exhibitor News
- Programme Updates
- Market Insights
- Press Releases

## 19.2 Listing page

- one current feature
- clean article list or grid
- category filter only after sufficient volume exists
- no large hero carousel

## 19.3 Article page

- title
- category and date
- concise lead
- readable body
- supporting media
- related articles
- relevant CTA

## 19.4 Editorial standard

Every article should provide real event information or genuine industry value. Do not publish broad AI summaries simply to fill the page.

---

# 20. About Page Blueprint

**Primary goal:** explain the exhibition without overloading the site with self-description.

## Section order

1. About header
2. event positioning
3. purpose and ambition
4. market and industry scope
5. organizer information
6. values, only if they are specific and evidenced
7. Visit / Exhibit CTA

Mission and vision copy should be rewritten professionally rather than copied directly from the source document.

---

# 21. Contact Page Blueprint

**Primary goal:** make the correct contact route obvious.

## Section order

1. Contact header
2. direct contact details
3. department or inquiry routes
4. contact form
5. venue or organizer location
6. response expectations

## 21.1 Potential inquiry types

- exhibitor enquiry
- visitor support
- sponsorship
- media
- general enquiry

Use a selector only if it improves routing and the organizer can actually direct those inquiries.

---

# 22. Global Footer Blueprint

**Status: Locked Direction**

The footer system is composed of three connected bands.

## Band 1: principal recognition

Conditional, for high-priority official support and principal sponsors.

- static
- spacious
- clearly tiered

## Band 2: continuous partner ribbon

- secondary sponsors, associations, and media partners
- slow loop when enough logos exist
- static centered layout when there are few logos
- pause for hover and focus
- reduced-motion fallback

## Band 3: information footer

### Column 1

- Food Arabia logo
- one short event description
- date and venue
- main CTA pair

### Column 2

- Visit
- Exhibit
- Programme
- Exhibitors
- Sectors

### Column 3

- opening hours
- venue address
- email
- phone
- directions

### Column 4

- newsletter signup
- social links
- language switch

### Bottom row

- organizer
- copyright
- privacy
- terms
- cookie preferences
- accessibility

## Mobile footer

- keep event facts and contact visible
- use restrained accordion groups for secondary links
- do not hide the legal row completely
- partner logos wrap or scroll only when usable

---

# 23. Reusable Design Module Inventory

This inventory keeps the future visual design coherent without forcing every page to look identical.

## Global modules

- layered header
- mega menu
- mobile navigation drawer
- event facts rail
- page header
- CTA pair
- final CTA band
- partner rail
- footer
- language switcher

## Content modules

- editorial image + copy split
- proof metric grid
- Visit / Exhibit split
- sector index
- experience selector
- schedule preview
- full schedule list
- speaker listing
- exhibitor directory
- partner tier group
- venue map module
- FAQ accordion
- news list
- video poster
- form introduction and confirmation state

## Design rule

Modules should share spacing, typography, controls, and transitions, but their composition can adapt to content. Avoid making a rigid card template the answer to every section.

---

# 24. Responsive Design Rules

## Large desktop

- maintain controlled content width
- do not stretch text across wide screens
- allow hero footage and imagery to carry scale
- keep header alignment disciplined

## Standard desktop

- preserve full three-layer header
- keep main navigation concise
- maintain two-column editorial compositions

## Tablet

- collapse mega-menu complexity appropriately
- test whether the mobile drawer becomes more usable than a compressed desktop nav
- keep CTA access obvious

## Mobile

- use one strong visible CTA in the header
- stack editorial modules
- use full-width media
- keep facts in compact grid
- avoid horizontal scroll except intentional, clearly controlled content rails
- preserve sufficient button and touch dimensions

## Content stress tests

Every key layout must be tested with:

- long French labels
- Arabic RTL text
- long company names
- missing images
- missing metrics
- long venue names
- multiple sponsor logo shapes
- schedule titles spanning multiple lines

---

# 25. Multilingual and RTL Execution Rules

**Status: Locked Direction**

## English and French

- allow French copy to expand relative to English
- avoid fixed-width text containers that depend on short labels
- buttons may need responsive width or multiline handling

## Arabic

- mirror page flow thoughtfully
- reverse navigation and content alignment where expected
- keep logo treatment consistent unless a localized mark exists
- do not mirror media content itself unless composition requires another crop
- directional icons must follow RTL behavior
- numerals, dates, and venue data need editorial consistency

## Language parity

A page should not appear complete in one language and skeletal in another. Conditional content must be managed consistently across languages.

---

# 26. Motion Specification

## 26.1 Primary motion

- brand reveal
- hero video

## 26.2 Navigation motion

- short header state transition
- quick, controlled mega-menu reveal
- no slow dropdown animations

## 26.3 Section entrances

- subtle opacity and vertical settling
- small travel distance
- triggered once
- no staggered animation across every small item

## 26.4 Interactive modules

- experience selector media change
- sector focus states
- schedule filter transitions
- partner ribbon

## 26.5 Reduced motion

- no brand animation
- static hero poster
- static partner grid
- immediate content state changes
- retain all information and controls

---

# 27. Content Readiness and Fallback Matrix

| Module | Ready Content | Fallback Before Content Is Ready |
| --- | --- | --- |
| Hero | confirmed date, venue, video | poster image and verified general positioning |
| Metrics | verified historic or approved expected data | omit block |
| Programme | real schedule and speakers | themes and content formats |
| Exhibitors | directory data | exhibitor recruitment message |
| Sponsors | confirmed logos and tiers | omit partner rail or show confirmed organizer only |
| Testimonials | attributable quotes with permission | omit section |
| Countries | confirmed representation | describe regional ambition without flags |
| Matchmaking | defined service and eligibility | mention only as conditional benefit or omit |
| News | real announcements | omit homepage news |
| Brochure | approved downloadable document | use enquiry CTA instead |
| Floor plan | official allocation plan | omit route and menu item |

---

# 28. Content and Asset Request List

The following information should be requested from the organizer before high-fidelity design is finalized.

## Critical event facts

- official event name styling
- confirmed event category
- dates
- venue
- hall or pavilion
- opening hours
- trade-only or public access rules
- organizer name

## Brand materials

- vector logo
- all approved logo variants
- existing brand guidelines, if any
- sponsor logo-use agreements, if relevant

## Conversion materials

- registration availability and process
- exhibitor booking process
- approved brochure
- stand options
- contact ownership and response expectations

## Credibility materials

- prior-edition statistics, if any
- approved expected figures, if no prior edition exists
- confirmed sponsors
- official support
- exhibitors
- countries
- permissioned testimonials

## Programme materials

- programme themes
- sessions
- speakers
- stages
- side-event descriptions
- matchmaking details

## Media materials

- original event video
- exhibition photography
- venue media
- product and sector media
- speaker portraits
- approved sponsor logos

## Practical materials

- venue map
- directions
- transport details
- visa policy and organizer support
- hotel information
- accessibility details

---

# 29. Recommended Design Production Sequence

## Stage 1: content truth workshop

Resolve:

- confirmed event facts
- event positioning
- actual services
- available media
- whether the event has previous-edition proof

Output:

- verified content sheet
- missing-content tracker
- approved placeholder policy

## Stage 2: low-fidelity homepage and header

Design:

- desktop header states
- mega-menu structure
- mobile navigation
- homepage section rhythm
- footer and partner rail

Output:

- desktop wireframe
- mobile wireframe
- interaction notes

## Stage 3: visual direction board

Define:

- typography
- color system
- photography treatment
- video grade
- surface and separator style
- motion references

Output:

- one coherent visual direction, not many unrelated moodboards

## Stage 4: homepage high-fidelity design

Design all realistic states:

- hero with video poster
- populated proof state or intentional omission
- programme fallback
- exhibitor fallback
- partner state
- desktop and mobile

## Stage 5: key conversion pages

Priority order:

1. Exhibit
2. Visit
3. Programme
4. Exhibitors
5. Venue & Travel

## Stage 6: supporting pages

- Sectors
- Partners
- News
- About
- Contact
- FAQs

## Stage 7: multilingual and stress-testing pass

- French expansion
- Arabic RTL
- mobile content density
- long data values
- missing-media states

## Stage 8: prototype and design QA

Validate:

- header behavior
- dropdown usability
- CTA hierarchy
- first-visit animation
- hero readability
- mobile flow
- partner ribbon
- reduced-motion states

---

# 30. Immediate Design Deliverables to Produce Next

The next visual design phase should produce these artifacts in order:

1. header state wireframes
2. mega-menu wireframes
3. mobile navigation wireframe
4. homepage desktop low-fidelity wireframe
5. homepage mobile low-fidelity wireframe
6. visual direction board
7. hero visual study
8. homepage high-fidelity concept
9. footer and sponsor rail study
10. Visit and Exhibit page wireframes

Only after these are aligned should the project move into full page production.

---

# 31. Final Locked Recommendations

The following recommendations are now considered the default project direction:

- balanced premium-commercial design direction
- cinematic homepage hero using real exhibition context
- first-session logo signature with reduced-motion fallback
- three-layer desktop header
- grouped mega-menu navigation
- two primary global conversions
- near-full-screen hero with a visible transition to the next section
- immediate practical event facts rail
- no unverified credibility content
- grouped sector taxonomy on the homepage
- one secondary event film rather than multiple background videos
- practical Venue & Travel visibility
- continuous partner rail integrated above the footer
- full multilingual and RTL planning from the beginning
- restrained motion and clean editorial layouts

The only major unresolved items are factual and production-related: confirmed event details, the exact audience strategy, real media, proof data, programme services, exhibitors, partners, and the approved brand assets.

This blueprint should now serve as the concrete basis for wireframing and high-fidelity visual design.
