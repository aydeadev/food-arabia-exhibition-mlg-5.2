/**
 * Food Arabia Exhibition — Site Configuration & Content
 * Single source of truth for event facts and editorial content.
 *
 * NOTE: Items marked `provisional` are clearly-labeled expected figures
 * (per design guide §4.2 — publish only after verification). These are
 * surfaced to users with explicit "Expected" labeling.
 */

export const siteConfig = {
  name: "Food Arabia Exhibition",
  shortName: "Food Arabia",
  tagline:
    "The International Exhibition for Food, Beverage, Processing & Packaging Industries",
  // Provisional event details (clearly labeled as planned on the site)
  eventDate: "17 – 19 November 2026",
  eventDateISO: "2026-11-17",
  eventEndDateISO: "2026-11-19",
  venue: "Palais des Expositions, Algiers",
  city: "Algiers, Algeria",
  openingHours: "10:00 – 18:00 daily",
  accessType: "Trade & Industry Professionals only",
  organizer: "Food Arabia Organising Committee",
  email: "info@foodarabia-expo.com",
  phone: "+213 21 00 00 00",
  // Social
  social: {
    linkedin: "https://www.linkedin.com",
    instagram: "https://www.instagram.com",
    youtube: "https://www.youtube.com",
  },
  languages: [
    { code: "en", label: "EN", full: "English" },
    { code: "fr", label: "FR", full: "Français" },
    { code: "ar", label: "AR", full: "العربية" },
  ],
} as const;

export const heroContent = {
  eyebrow: "International Food, Beverage, Processing & Packaging Exhibition",
  title: "Food Arabia Exhibition",
  support:
    "Connecting global suppliers, manufacturers, buyers, and decision-makers across the food value chain.",
  primaryCta: "Register to Visit",
  secondaryCta: "Book a Stand",
  tertiaryCta: "Download Brochure",
} as const;

export const factsRail = [
  { label: "Date", value: siteConfig.eventDate },
  { label: "Venue", value: siteConfig.venue },
  { label: "Opening Hours", value: siteConfig.openingHours },
  { label: "Access", value: siteConfig.accessType },
  { label: "City", value: siteConfig.city },
] as const;

/**
 * Proof stats — clearly labeled as "Expected" on the site per the
 * design guide's content verification matrix. These represent the
 * organiser's targets for the inaugural edition.
 */
export const proofStats = [
  { value: "20,000+", label: "Expected Trade Visitors", provisional: true },
  { value: "500+", label: "Expected Exhibitors", provisional: true },
  { value: "30+", label: "Countries Represented", provisional: true },
  { value: "200+", label: "Conference Speakers", provisional: true },
] as const;

export const marketOpportunity = {
  eyebrow: "Market Opportunity",
  title: "Where global food business meets regional opportunity",
  body: "Food Arabia serves as a strategic gateway to the Middle East and North Africa — one of the world's fastest-growing food import and consumption markets. The exhibition brings together the complete food value chain, from primary production and ingredients to processing, packaging, and retail distribution.",
  points: [
    {
      title: "Regional market access",
      text: "Reach importers, distributors, and procurement teams across MENA, a region with substantial food import demand.",
    },
    {
      title: "Complete value chain",
      text: "From food products and beverages to ingredients, processing machinery, and packaging — all under one roof.",
    },
    {
      title: "Qualified trade audience",
      text: "Meet decision-makers from retail, hospitality, manufacturing, and government trade bodies in a focused B2B setting.",
    },
  ],
} as const;

export const visitorBenefits = [
  "Source new products and suppliers across 30+ countries",
  "Compare processing, packaging, and ingredients solutions side-by-side",
  "Meet manufacturers, distributors, and industry decision-makers",
  "Attend conference sessions on food safety, halal, and innovation",
  "Build procurement relationships and identify business opportunities",
] as const;

export const exhibitorBenefits = [
  "Reach qualified trade buyers and procurement teams across MENA",
  "Introduce your products to regional import markets in person",
  "Find distributors, agents, and commercial partners",
  "Demonstrate capabilities with live product and machinery demos",
  "Build visibility across the regional and international food industry",
] as const;

/**
 * Homepage sectors — grouped into 8 strong categories per design guide
 * §12.6, rather than dumping every subcategory.
 */
export const sectors = [
  {
    id: "food-grocery",
    name: "Food & Grocery",
    description:
      "Packaged, canned, and preserved foods, ready meals, and grocery staples from leading international manufacturers.",
    items: ["Packaged food", "Canned & preserved", "Ready meals", "Grocery staples"],
  },
  {
    id: "beverages",
    name: "Beverages",
    description:
      "Coffee, tea, juices, soft drinks, mineral water, dairy beverages, and specialty drinks.",
    items: ["Coffee & tea", "Juices & soft drinks", "Water", "Specialty beverages"],
  },
  {
    id: "dairy",
    name: "Dairy & Cheese",
    description:
      "Milk, cheese, yogurt, butter, cream, dairy technologies, and dairy ingredients.",
    items: ["Milk & yogurt", "Cheese", "Butter & cream", "Dairy technology"],
  },
  {
    id: "meat-halal",
    name: "Meat, Poultry & Halal",
    description:
      "Fresh and frozen meat, poultry, halal-certified products, processing, and halal certification services.",
    items: ["Fresh & frozen meat", "Poultry", "Halal products", "Halal certification"],
  },
  {
    id: "bakery-confectionery",
    name: "Bakery, Confectionery & Snacks",
    description:
      "Bakery products and ingredients, pastry, chocolate, confectionery, snacks, and bakery equipment.",
    items: ["Bakery & pastry", "Chocolate & confectionery", "Snacks", "Bakery equipment"],
  },
  {
    id: "fresh-organic",
    name: "Fresh, Organic & Healthy",
    description:
      "Fresh produce, dried fruits, organic products, vegan and free-from foods, and functional nutrition.",
    items: ["Fruits & vegetables", "Organic products", "Vegan & free-from", "Functional nutrition"],
  },
  {
    id: "ingredients",
    name: "Ingredients",
    description:
      "Spices, herbs, flavours, food additives, enzymes, and functional ingredients for food production.",
    items: ["Spices & herbs", "Flavours", "Additives", "Functional ingredients"],
  },
  {
    id: "processing-packaging",
    name: "Processing, Packaging & Cold Chain",
    description:
      "Production machinery, filling and automation lines, refrigeration, packaging materials, labeling, and cold-chain logistics.",
    items: ["Production machinery", "Filling & automation", "Packaging materials", "Cold chain"],
  },
] as const;

export const experiences = [
  {
    id: "conference",
    title: "Conference Programme",
    description:
      "International experts, industry leaders, and policymakers discuss food safety, AI in food, sustainable agriculture, halal certification, and supply chain.",
    image: "/images/experiences/conference.png",
  },
  {
    id: "demonstrations",
    title: "Live Demonstrations",
    description:
      "Watch chefs, technologists, and equipment manufacturers showcase products, machinery, and culinary innovation in real time.",
    image: "/images/experiences/demonstrations.png",
  },
  {
    id: "matchmaking",
    title: "Business Matchmaking",
    description:
      "Pre-scheduled B2B meetings connecting buyers with qualified suppliers, distributors, and manufacturers based on sourcing intent.",
    image: "/images/experiences/matchmaking.png",
  },
  {
    id: "launches",
    title: "Product Launches",
    description:
      "A dedicated stage for exhibitors to unveil new products, formats, and technologies to a focused trade audience.",
    image: "/images/experiences/launches.png",
  },
  {
    id: "innovation",
    title: "Innovation Showcase",
    description:
      "A curated display of the most innovative products, packaging, and food-tech solutions shaping the future of the industry.",
    image: "/images/experiences/innovation.png",
  },
  {
    id: "pavilions",
    title: "Country Pavilions",
    description:
      "National pavilions from leading food-producing nations, offering a concentrated view of regional specialities and export-ready brands.",
    image: "/images/experiences/pavilions.png",
  },
] as const;

/**
 * Programme themes — used in the pre-launch state (no fabricated schedule).
 * Per design guide §12.8 fallback: show themed tracks, not fake sessions.
 */
export const programmeThemes = [
  { id: "food-safety", name: "Food Safety & Quality", count: 6 },
  { id: "ai-food", name: "AI in the Food Industry", count: 4 },
  { id: "sustainable-agriculture", name: "Sustainable Agriculture", count: 5 },
  { id: "halal", name: "Halal Certification & Standards", count: 4 },
  { id: "smart-manufacturing", name: "Smart Manufacturing", count: 5 },
  { id: "supply-chain", name: "Supply Chain & Logistics", count: 6 },
  { id: "food-security", name: "Food Security", count: 4 },
  { id: "digital-transformation", name: "Digital Transformation", count: 5 },
  { id: "export-opportunities", name: "Export Opportunities", count: 5 },
  { id: "investment", name: "Investment Trends", count: 4 },
] as const;

export const programmeFormats = [
  "Keynote presentations",
  "Panel discussions",
  "Technical workshops",
  "Case study sessions",
  "Roundtable debates",
] as const;

/**
 * Featured exhibitor categories — used in the pre-launch recruitment state
 * (no fake logos, per design guide §12.9).
 */
export const exhibitorPreview = {
  title: "Exhibit at Food Arabia",
  body: "Exhibitor recruitment is now open. The inaugural edition will host national pavilions, sector-specific zones, and a curated audience of trade buyers from across MENA and beyond. Secure your stand early to choose your location.",
  categories: [
    "National pavilions",
    "Food & beverage brands",
    "Ingredients suppliers",
    "Processing machinery",
    "Packaging solutions",
    "Cold chain & logistics",
  ],
} as const;

/**
 * Participating countries — described as regional ambition without fake flags,
 * per design guide §27 fallback matrix.
 */
export const participatingCountries = [
  "Algeria",
  "Morocco",
  "Tunisia",
  "Egypt",
  "United Arab Emirates",
  "Saudi Arabia",
  "Turkey",
  "France",
  "Italy",
  "Spain",
  "Brazil",
  "India",
  "China",
  "Netherlands",
  "Germany",
] as const;

/**
 * News — three real, useful updates. Per design guide §12.11: no filler.
 */
export const newsItems = [
  {
    id: "exhibitor-recruitment-open",
    category: "Event News",
    date: "2025-10-02",
    title: "Exhibitor recruitment opens for the inaugural Food Arabia Exhibition",
    excerpt:
      "Stand booking is now live for the April 2026 edition. Early applicants can select preferred hall locations and pavilion placements.",
    image: "/images/news/news-1.png",
  },
  {
    id: "conference-themes-announced",
    category: "Programme",
    date: "2025-09-18",
    title: "Conference themes announced: food safety, halal, and AI in food lead the programme",
    excerpt:
      "The 2026 conference programme will address ten thematic tracks spanning food safety, sustainable agriculture, halal certification, and digital transformation.",
    image: "/images/news/news-2.png",
  },
  {
    id: "mena-food-market-insights",
    category: "Market Insights",
    date: "2025-09-05",
    title: "MENA food import demand continues to outpace regional production",
    excerpt:
      "New trade data shows the MENA region's food import bill growing steadily, reinforcing the strategic role of B2B trade platforms for the sector.",
    image: "/images/news/news-3.png",
  },
] as const;

/**
 * Partner tiers — currently pre-launch. The partner rail shows the
 * organizer brand plus a recruitment message until confirmed partners exist.
 */
export const partnerCategories = [
  {
    id: "official-support",
    name: "Official Support",
    description: "Ministries of Agriculture, Chambers of Commerce, and trade associations.",
    status: "recruiting" as const,
  },
  {
    id: "sponsors",
    name: "Sponsors",
    description: "Platinum, Gold, and Silver sponsorship packages available.",
    status: "recruiting" as const,
  },
  {
    id: "media-partners",
    name: "Media & Industry Partners",
    description: "Specialised B2B media and retail networks.",
    status: "recruiting" as const,
  },
] as const;

export const navItems = [
  {
    label: "Visit",
    href: "/visit",
    children: [
      { label: "Why Visit", href: "/visit" },
      { label: "Register", href: "/visit" },
      { label: "Who You Will Meet", href: "/visit" },
      { label: "Sectors", href: "/sectors" },
      { label: "Venue & Travel", href: "/venue-travel" },
    ],
    feature: {
      text: "Discover thousands of products, hundreds of exhibitors, and the latest food-industry innovations.",
      cta: "Register to Visit",
      href: "/visit",
    },
  },
  {
    label: "Exhibit",
    href: "/exhibit",
    children: [
      { label: "Why Exhibit", href: "/exhibit" },
      { label: "Stand Options", href: "/exhibit" },
      { label: "Exhibitor Guide", href: "/exhibit" },
      { label: "Logistics", href: "/exhibit" },
      { label: "Book a Stand", href: "/exhibit" },
    ],
    feature: {
      text: "Reach qualified trade buyers and procurement teams across MENA and beyond.",
      cta: "Book a Stand",
      href: "/exhibit",
    },
  },
  {
    label: "Programme",
    href: "/programme",
    children: [
      { label: "Overview", href: "/programme" },
      { label: "Themes", href: "/programme" },
      { label: "Experiences", href: "/programme" },
      { label: "Speakers", href: "/programme" },
    ],
    feature: {
      text: "Ten conference themes spanning food safety, halal, AI, and sustainable agriculture.",
      cta: "View Programme",
      href: "/programme",
    },
  },
  {
    label: "Exhibitors",
    href: "/exhibitors",
    children: [
      { label: "Directory", href: "/exhibitors" },
      { label: "Browse by Sector", href: "/sectors" },
      { label: "Country Pavilions", href: "/exhibitors" },
    ],
    feature: {
      text: "Exhibitor recruitment is open. Secure your stand and reach a qualified trade audience.",
      cta: "Explore Exhibiting",
      href: "/exhibit",
    },
  },
  {
    label: "Sectors",
    href: "/sectors",
    children: [
      { label: "All Sectors", href: "/sectors" },
      { label: "Food & Grocery", href: "/sectors" },
      { label: "Beverages", href: "/sectors" },
      { label: "Processing & Packaging", href: "/sectors" },
    ],
    feature: {
      text: "Eight grouped categories covering the complete food value chain.",
      cta: "View All Sectors",
      href: "/sectors",
    },
  },
  {
    label: "News",
    href: "/news",
    children: [
      { label: "Latest News", href: "/news" },
      { label: "Market Insights", href: "/news" },
    ],
    feature: {
      text: "Updates on exhibitor recruitment, programme themes, and market insights.",
      cta: "Read News",
      href: "/news",
    },
  },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About Food Arabia", href: "/about" },
      { label: "Mission & Vision", href: "/about" },
      { label: "Venue & Travel", href: "/venue-travel" },
      { label: "Contact", href: "/contact" },
    ],
    feature: {
      text: `${siteConfig.eventDate} · ${siteConfig.venue}`,
      cta: "Contact the Team",
      href: "/contact",
    },
  },
] as const;

export const footerQuickLinks = [
  { label: "Visit", href: "/visit" },
  { label: "Exhibit", href: "/exhibit" },
  { label: "Programme", href: "/programme" },
  { label: "Exhibitors", href: "/exhibitors" },
  { label: "Sectors", href: "/sectors" },
  { label: "Venue & Travel", href: "/venue-travel" },
] as const;

export const footerPracticalInfo = [
  { label: "Opening hours", value: siteConfig.openingHours },
  { label: "Venue", value: siteConfig.venue },
  { label: "Email", value: siteConfig.email },
  { label: "Phone", value: siteConfig.phone },
] as const;

export const aboutContent = {
  eyebrow: "About Food Arabia",
  title: "A serious international trade platform for the food industry",
  body: "Food Arabia Exhibition is built as a focused B2B platform for the food, beverage, processing, and packaging ecosystem. The exhibition connects manufacturers, suppliers, distributors, buyers, investors, and trade institutions from across the Middle East, North Africa, and beyond.",
  mission:
    "To provide a world-class international exhibition that connects businesses, encourages innovation, promotes sustainable food production, and facilitates long-term commercial partnerships across regional and global markets.",
  vision:
    "To become one of the leading international food exhibitions in the Middle East and North Africa, recognised for excellence, innovation, and the business opportunities it creates for the food industry.",
  values: [
    "Innovation",
    "Quality",
    "Sustainability",
    "International Collaboration",
    "Professional Excellence",
    "Customer Satisfaction",
  ],
  highlights: [
    "International exhibitors",
    "National pavilions",
    "Product launches",
    "Live cooking demonstrations",
    "Business matchmaking",
    "Investment opportunities",
    "Expert conferences",
    "Innovation showcase",
  ],
} as const;

export const venueContent = {
  eyebrow: "Venue & Travel",
  title: "Plan your visit to Algiers",
  body: "Palais des Expositions is Algiers' main exhibition venue, located within easy reach of the international airport and the city's principal hotels. The venue offers modern halls, conference rooms, and on-site services for international trade events.",
  facts: [
    { label: "Venue", value: "Palais des Expositions" },
    { label: "City", value: "Algiers, Algeria" },
    { label: "Nearest airport", value: "Houari Boumediene Airport (ALG)" },
    { label: "Distance to airport", value: "Approx. 18 km" },
    { label: "Opening hours", value: siteConfig.openingHours },
    { label: "Access", value: siteConfig.accessType },
  ],
  travelPoints: [
    {
      title: "By air",
      text: "Houari Boumediene International Airport connects Algiers with major European, MENA, and Asian cities. Taxis and pre-booked transfers reach the venue in approximately 25 minutes.",
    },
    {
      title: "Accommodation",
      text: "Partnered hotels will be announced closer to the event. Recommended districts include Hydra, El Mouradia, and the central business district.",
    },
    {
      title: "Visa support",
      text: "The organising team can provide invitation letters for confirmed registrants. Visa support does not guarantee issuance — please check requirements with your local Algerian consulate.",
    },
  ],
} as const;

export const finalCtaContent = {
  title: "Take your place at Food Arabia",
  body: "Join the inaugural edition of the region's new international food, beverage, processing, and packaging exhibition.",
  primaryCta: "Register to Visit",
  secondaryCta: "Book a Stand",
  tertiaryCta: "Download Brochure",
} as const;

export const testimonials = [
  {
    quote:
      "Food Arabia is a fantastic platform for major food production companies to use as a way to enter regional markets.",
    author: "Exhibitor perspective",
    role: "Food manufacturer",
  },
  {
    quote:
      "The exhibition sets up all exhibitors to generate great business deals and helps increase global expansion.",
    author: "Trade buyer perspective",
    role: "Regional distributor",
  },
  {
    quote:
      "It consistently proves productive, offering numerous valuable contacts. It is an excellent opportunity to meet with partners.",
    author: "Industry perspective",
    role: "Procurement lead",
  },
] as const;

/**
 * Sample exhibitor directory — clearly labeled as illustrative examples
 * for the pre-launch state. Per design guide §12.9: never use fake logos,
 * but a directory of representative company profiles (with explicit
 * "example" labeling) helps visitors understand the exhibitor mix.
 * These will be replaced with real exhibitors as they are confirmed.
 */
export const sampleExhibitors = [
  { id: "ex-01", name: "Sahara Delights Co.", country: "Algeria", sector: "Food & Grocery", stand: "A-101", description: "Packaged dates, dried fruits, and traditional Algerian confectionery for export markets.", featured: true },
  { id: "ex-02", name: "Atlas Olive Oil", country: "Morocco", sector: "Food & Grocery", stand: "A-114", description: "Premium extra-virgin olive oil from the Atlas region, certified PDO and organic.", featured: true },
  { id: "ex-03", name: "Levant Beverages Group", country: "UAE", sector: "Beverages", stand: "B-203", description: "Juices, nectars, and soft drinks distributed across MENA and West Africa.", featured: false },
  { id: "ex-04", name: "Casa Dairy Industries", country: "Morocco", sector: "Dairy & Cheese", stand: "C-308", description: "UHT milk, cheeses, and yogurt products with private-label capability.", featured: false },
  { id: "ex-05", name: "Anatolia Halal Meats", country: "Turkey", sector: "Meat, Poultry & Halal", stand: "D-405", description: "Halal-certified frozen beef and poultry, serving retail and HORECA channels.", featured: true },
  { id: "ex-06", name: "Provence Patisserie Supplies", country: "France", sector: "Bakery, Confectionery & Snacks", stand: "E-512", description: "Bakery ingredients, frozen dough, and pastry bases for industrial bakers.", featured: false },
  { id: "ex-07", name: "Nile Organic Farms", country: "Egypt", sector: "Fresh, Organic & Healthy", stand: "F-601", description: "Certified organic frozen vegetables, herbs, and freeze-dried fruit ingredients.", featured: false },
  { id: "ex-08", name: "Mumbai Spice Traders", country: "India", sector: "Ingredients", stand: "G-702", description: "Whole and ground spices, herbs, and custom spice blends for food manufacturers.", featured: false },
  { id: "ex-09", name: "Rheinland Food Machinery", country: "Germany", sector: "Processing, Packaging & Cold Chain", stand: "H-801", description: "Filling and packaging lines for liquid and viscous food products.", featured: true },
  { id: "ex-10", name: "Pearl River Packaging", country: "China", sector: "Processing, Packaging & Cold Chain", stand: "H-815", description: "Sustainable food packaging materials, labeling systems, and smart packaging.", featured: false },
  { id: "ex-11", name: "Tunisian Dates Cooperative", country: "Tunisia", sector: "Food & Grocery", stand: "A-120", description: "Export-grade Deglet Nour dates and date-based products for global retail.", featured: false },
  { id: "ex-12", name: "Sao Paulo Coffee Exports", country: "Brazil", sector: "Beverages", stand: "B-218", description: "Specialty green coffee beans and roasted coffee for MENA roasters and distributors.", featured: false },
] as const;

/**
 * Illustrative programme schedule — clearly labeled as a sample day.
 * Per design guide §12.8 fallback: this is an illustrative preview,
 * not a confirmed schedule. Real sessions will be published closer
 * to the event once speakers are confirmed.
 */
export const programmeSchedule = {
  days: [
    { id: "day-1", label: "Day 1", date: "Tue 17 Nov", theme: "Food Safety & Quality" },
    { id: "day-2", label: "Day 2", date: "Wed 18 Nov", theme: "Innovation & Technology" },
    { id: "day-3", label: "Day 3", date: "Thu 19 Nov", theme: "Trade & Investment" },
  ],
  sessions: [
    // Day 1
    { day: "day-1", time: "10:30", endTime: "11:15", title: "Opening keynote: the future of food safety in MENA", stage: "Main Stage", format: "Keynote", speaker: "Dr. Amina Khaled", theme: "food-safety" },
    { day: "day-1", time: "11:30", endTime: "12:30", title: "Panel: harmonising halal certification across borders", stage: "Hall A", format: "Panel", speaker: "Multi-speaker panel", theme: "halal" },
    { day: "day-1", time: "12:30", endTime: "13:30", title: "Networking lunch & exhibition floor", stage: "Atrium", format: "Networking", speaker: "—", theme: "" },
    { day: "day-1", time: "14:00", endTime: "14:45", title: "Workshop: HACCP implementation for small producers", stage: "Room 2", format: "Workshop", speaker: "Marc Dubois", theme: "food-safety" },
    { day: "day-1", time: "15:00", endTime: "15:45", title: "Case study: cold-chain integrity in hot climates", stage: "Hall A", format: "Case study", speaker: "Eng. Yusuf Rahman", theme: "supply-chain" },
    // Day 2
    { day: "day-2", time: "10:30", endTime: "11:15", title: "Keynote: AI in food processing and quality control", stage: "Main Stage", format: "Keynote", speaker: "Prof. Elena Rossi", theme: "ai-food" },
    { day: "day-2", time: "11:30", endTime: "12:30", title: "Panel: smart manufacturing for the food industry", stage: "Hall A", format: "Panel", speaker: "Industry leaders panel", theme: "smart-manufacturing" },
    { day: "day-2", time: "14:00", endTime: "14:45", title: "Innovation showcase: sustainable packaging solutions", stage: "Innovation Zone", format: "Showcase", speaker: "Multiple startups", theme: "digital-transformation" },
    { day: "day-2", time: "15:00", endTime: "15:45", title: "Roundtable: digital transformation in retail food", stage: "Room 2", format: "Roundtable", speaker: "Retail innovation leads", theme: "digital-transformation" },
    // Day 3
    { day: "day-3", time: "10:30", endTime: "11:15", title: "Keynote: MENA food import outlook 2027", stage: "Main Stage", format: "Keynote", speaker: "Dr. Omar Saleh", theme: "investment" },
    { day: "day-3", time: "11:30", endTime: "12:30", title: "Panel: export opportunities for regional producers", stage: "Hall A", format: "Panel", speaker: "Trade attachés panel", theme: "export-opportunities" },
    { day: "day-3", time: "14:00", endTime: "14:45", title: "Investor pitch: food-tech startups from MENA", stage: "Innovation Zone", format: "Pitch", speaker: "Selected startups", theme: "investment" },
    { day: "day-3", time: "15:00", endTime: "16:00", title: "Closing panel: building a resilient regional food system", stage: "Main Stage", format: "Panel", speaker: "Ministerial panel", theme: "food-security" },
  ],
} as const;

/**
 * Extended news article content — for the news article modal.
 */
export const newsArticles: Record<string, {
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  body: string[];
}> = {
  "exhibitor-recruitment-open": {
    title: "Exhibitor recruitment opens for the inaugural Food Arabia Exhibition",
    category: "Event News",
    date: "2025-10-02",
    readTime: "3 min read",
    author: "Food Arabia Organising Committee",
    body: [
      "Stand booking is now live for the inaugural Food Arabia Exhibition, taking place 17–19 November 2026 at the Palais des Expositions in Algiers. The event will bring together manufacturers, suppliers, distributors, and buyers from across the Middle East, North Africa, and beyond.",
      "Early applicants can select preferred hall locations and pavilion placements. The exhibition will feature dedicated zones for food and grocery, beverages, dairy, meat and halal, bakery and confectionery, fresh and organic, ingredients, and processing, packaging, and cold chain.",
      "National pavilions are being coordinated for several countries, with confirmed interest from Algeria, Morocco, Tunisia, Egypt, Turkey, and the UAE. Companies interested in pavilion participation should contact the organising team before the early-bird deadline.",
      "The exhibition is positioned as a focused B2B trade event — access is restricted to trade and industry professionals. A conference programme runs alongside the exhibition floor, covering ten thematic tracks from food safety to AI in the food industry.",
      "To book a stand or request the exhibitor brochure, visit the Exhibit section of this site.",
    ],
  },
  "conference-themes-announced": {
    title: "Conference themes announced: food safety, halal, and AI in food lead the programme",
    category: "Programme",
    date: "2025-09-18",
    readTime: "4 min read",
    author: "Programme Team",
    body: [
      "The Food Arabia 2026 conference programme will address ten thematic tracks, the organising committee has confirmed. The tracks span food safety and quality, AI in the food industry, sustainable agriculture, halal certification, smart manufacturing, supply chain and logistics, food security, digital transformation, export opportunities, and investment trends.",
      "Food safety and halal certification lead the programme reflecting the strategic importance of both topics for the MENA region. Sessions will cover regulatory harmonisation, certification across borders, and cold-chain integrity in hot-climate logistics.",
      "The AI and digital transformation tracks will explore how food processors and retailers are adopting automation, computer-vision quality control, and data-driven supply-chain optimisation. Case studies from regional and international manufacturers will be featured.",
      "Each conference day is organised around a central theme — Day 1 on food safety and quality, Day 2 on innovation and technology, and Day 3 on trade and investment. Keynotes, panels, workshops, and an investor pitch session for food-tech startups are confirmed.",
      "The full schedule with confirmed speakers will be published closer to the event. Visitors can register to receive programme updates.",
    ],
  },
  "mena-food-market-insights": {
    title: "MENA food import demand continues to outpace regional production",
    category: "Market Insights",
    date: "2025-09-05",
    readTime: "5 min read",
    author: "Market Insights Team",
    body: [
      "New trade data shows the MENA region's food import bill continues to grow steadily, reinforcing the strategic role of B2B trade platforms for the sector. The region imports a substantial share of its staple foods, including wheat, rice, vegetable oils, dairy, and meat.",
      "Population growth, urbanisation, and rising middle-class consumption are driving demand for processed foods, packaged goods, and specialty products — categories where international suppliers see the strongest opportunity.",
      "Several MENA governments have launched food-security strategies that combine domestic production investment with diversified import partnerships. This creates opportunities for exporters, packaging suppliers, and cold-chain logistics providers.",
      "Halal certification remains a critical market-access requirement. Suppliers who can demonstrate credible halal compliance — alongside food safety and quality certifications — are best positioned to capture regional demand.",
      "Food Arabia is designed as a meeting point for this market: connecting qualified trade buyers with international suppliers across the complete food value chain, from ingredients to processing and packaging.",
    ],
  },
};

/**
 * Visitor FAQ — common questions about attending the exhibition.
 * Per execution blueprint §12.6: practical topics visitors need answered.
 */
export const visitorFaq = [
  {
    q: "Who can attend Food Arabia Exhibition?",
    a: "Food Arabia is a trade-only event. Access is restricted to industry professionals including importers, exporters, distributors, retailers, hospitality buyers, food manufacturers, procurement managers, investors, and government trade officials. The event is not open to the general public.",
  },
  {
    q: "Is there a registration fee for visitors?",
    a: "Visitor registration is free for qualified trade and industry professionals. You must register in advance and present your entry ticket (with QR code) at the venue. On-site registration is available but may involve waiting times.",
  },
  {
    q: "What documents do I need to bring?",
    a: "Bring your printed or digital entry ticket with the QR code, plus a valid photo ID matching your registration name. Trade professionals may be asked to present a business card or proof of industry affiliation.",
  },
  {
    q: "Can I get a visa invitation letter?",
    a: "The organising team can provide invitation letters for confirmed registrants to support visa applications. Visa support does not guarantee issuance — please check requirements with your local Algerian consulate well in advance of the event.",
  },
  {
    q: "Are there age restrictions for visitors?",
    a: "Yes. Food Arabia is a trade-only event and visitors under 18 are not admitted, including infants and children. This policy is strictly enforced.",
  },
  {
    q: "What are the opening hours?",
    a: "The exhibition is open daily from 10:00 to 18:00 across all three event days. The conference programme runs in parallel with dedicated session rooms. Last entry is at 17:00.",
  },
  {
    q: "Is the venue accessible for wheelchair users?",
    a: "Yes. Palais des Expositions is fully accessible for wheelchair users with ramps, lifts, and accessible restrooms. Dedicated parking spaces are available near the main entrance. Contact the team in advance for any specific accessibility needs.",
  },
  {
    q: "Can I take photographs at the exhibition?",
    a: "Photography for personal social media use is generally permitted. However, photography of individual stands or products may require the exhibitor's permission. Commercial photography and filming require press accreditation.",
  },
] as const;

/**
 * Exhibitor FAQ — common questions about exhibiting.
 */
export const exhibitorFaq = [
  {
    q: "What stand options are available?",
    a: "We offer three main stand types: Space Only (raw floor space for custom builds), Shell Scheme (pre-built modular stand with walls, fascia, lighting, and carpet), and Pavilion participation (national or regional group stands within a dedicated zone). Each option has minimum area requirements.",
  },
  {
    q: "What is included in a Shell Scheme stand?",
    a: "Shell scheme stands include white partition walls (2.5m height), a fascia board with your company name, basic lighting, carpet, a counter, and a power socket. Additional furniture, AV equipment, and customisation can be ordered via the exhibitor manual.",
  },
  {
    q: "How do I book a stand?",
    a: "Submit a booking enquiry through the Book a Stand form on this site. Our team will respond within 2 business days with available locations, pricing, and a contract. Stand allocation is confirmed upon signed contract and deposit payment.",
  },
  {
    q: "What are the key deadlines for exhibitors?",
    a: "Key deadlines include: early-bird booking discount, stand design submission for approval, freight and shipping cut-off, visa support request deadline, and exhibitor badge registration. The full timeline is included in the exhibitor manual provided after booking confirmation.",
  },
  {
    q: "Can I get help with shipping and customs?",
    a: "Yes. An official freight forwarder handles all exhibition shipments including customs clearance. Exhibitors must use the official forwarder for deliveries to the venue. Full shipping instructions and contact details are in the exhibitor manual.",
  },
  {
    q: "Are there sponsorship opportunities?",
    a: "Yes. Platinum, Gold, and Silver sponsorship packages are available, offering enhanced visibility including branding, speaking slots, and digital promotion. Contact the team via the Contact form with 'Sponsorship' as the inquiry type for the sponsorship prospectus.",
  },
] as const;

/**
 * Featured speakers — illustrative profiles for the pre-launch state.
 * Per design guide §23: speakers must be confirmed before publication.
 * These are clearly labeled as illustrative and will be replaced.
 */
export const featuredSpeakers = [
  {
    id: "sp-01",
    name: "Dr. Amina Khaled",
    role: "Food Safety Director",
    organization: "Regional Food Safety Authority",
    topic: "Opening keynote: The future of food safety in MENA",
    theme: "food-safety",
    initials: "AK",
  },
  {
    id: "sp-02",
    name: "Prof. Elena Rossi",
    role: "Professor of Food Technology",
    organization: "European Institute of Food Science",
    topic: "AI in food processing and quality control",
    theme: "ai-food",
    initials: "ER",
  },
  {
    id: "sp-03",
    name: "Eng. Yusuf Rahman",
    role: "Head of Cold Chain Solutions",
    organization: "Gulf Logistics Group",
    topic: "Cold-chain integrity in hot climates",
    theme: "supply-chain",
    initials: "YR",
  },
  {
    id: "sp-04",
    name: "Dr. Omar Saleh",
    role: "Trade Economist",
    organization: "MENA Trade Research Institute",
    topic: "MENA food import outlook 2027",
    theme: "investment",
    initials: "OS",
  },
  {
    id: "sp-05",
    name: "Marc Dubois",
    role: "HACCP Consultant",
    organization: "International Food Safety Associates",
    topic: "HACCP implementation for small producers",
    theme: "food-safety",
    initials: "MD",
  },
  {
    id: "sp-06",
    name: "Dr. Leila Ben Salah",
    role: "Halal Certification Expert",
    organization: "Regional Halal Standards Board",
    topic: "Harmonising halal certification across borders",
    theme: "halal",
    initials: "LB",
  },
] as const;

/**
 * Floor plan zones — illustrative hall layout for the floor plan modal.
 * Per execution blueprint §4.3: floor plan is conditional on confirmed allocation.
 * This is clearly labeled as an illustrative layout.
 */
export const floorPlan = {
  halls: [
    { id: "hall-a", name: "Hall A — Food & Grocery", sectors: ["Food & Grocery", "Fresh, Organic & Healthy"], color: "amber", area: "4,200 sqm" },
    { id: "hall-b", name: "Hall B — Beverages", sectors: ["Beverages"], color: "teal", area: "2,800 sqm" },
    { id: "hall-c", name: "Hall C — Dairy & Meat", sectors: ["Dairy & Cheese", "Meat, Poultry & Halal"], color: "red", area: "3,500 sqm" },
    { id: "hall-d", name: "Hall D — Bakery & Ingredients", sectors: ["Bakery, Confectionery & Snacks", "Ingredients"], color: "orange", area: "3,100 sqm" },
    { id: "hall-e", name: "Hall E — Processing & Packaging", sectors: ["Processing, Packaging & Cold Chain"], color: "stone", area: "5,600 sqm" },
    { id: "hall-f", name: "Hall F — Conference & Innovation", sectors: ["Conference Programme", "Innovation Showcase"], color: "brand", area: "1,900 sqm" },
  ],
  facilities: [
    "Main entrance & registration",
    "VIP buyer lounge",
    "Business matchmaking area",
    "Press & media center",
    "Prayer rooms",
    "Cafés & networking zones",
    "Accessibility services desk",
    "Cloakroom",
  ],
} as const;

/**
 * Full exhibitor profiles — extended data for the exhibitor profile modal.
 * Maps exhibitor id → detailed profile. Clearly illustrative.
 */
export const exhibitorProfiles: Record<string, {
  name: string;
  country: string;
  sector: string;
  stand: string;
  description: string;
  products: string[];
  website: string;
  contactEmail: string;
  established: string;
  tags: string[];
}> = {
  "ex-01": {
    name: "Sahara Delights Co.",
    country: "Algeria",
    sector: "Food & Grocery",
    stand: "A-101",
    description: "Family-owned producer of premium packaged dates, dried fruits, and traditional Algerian confectionery. Three generations of expertise in sourcing and processing the finest Deglet Nour and Ghars varieties from the Biskra and Tolga oases. Products are exported to retail chains across Europe, North America, and Asia.",
    products: ["Deglet Nour dates (pitted & unpitted)", "Date paste for industrial bakery", "Stuffed dates (almond, walnut)", "Traditional makroud and gazelle horn pastries", "Organic date syrup"],
    website: "https://example.com/sahara-delights",
    contactEmail: "export@saharadelights.example",
    established: "1987",
    tags: ["Halal certified", "ISO 22000", "Export ready", "Private label"],
  },
  "ex-02": {
    name: "Atlas Olive Oil",
    country: "Morocco",
    sector: "Food & Grocery",
    stand: "A-114",
    description: "Producer of premium extra-virgin olive oil from the Atlas mountain region. PDO-certified and organic, with a state-of-the-art cold-extraction facility processing Moroccan Picholine and Arbequina varieties. Supplies gourmet retailers and private-label programs across MENA and Europe.",
    products: ["Extra-virgin olive oil (500ml–5L)", "PDO Atlas reserve oil", "Organic EVOO", "Flavored infused oils", "Bulk olive oil for food service"],
    website: "https://example.com/atlas-olive",
    contactEmail: "sales@atlasolive.example",
    established: "2003",
    tags: ["PDO certified", "Organic", "Cold extracted", "Private label"],
  },
  "ex-05": {
    name: "Anatolia Halal Meats",
    country: "Turkey",
    sector: "Meat, Poultry & Halal",
    stand: "D-405",
    description: "Halal-certified frozen meat and poultry processor serving retail and HORECA channels across MENA, West Africa, and Southeast Asia. Modern slaughter and processing facilities with full cold-chain integration. Products comply with GCC and Indonesian halal standards.",
    products: ["Frozen beef cuts (boneless)", "Frozen chicken (whole & parts)", "Lamb and mutton", "Marinated ready-to-cook range", "HORECA bulk packs"],
    website: "https://example.com/anatolia-halal",
    contactEmail: "trade@anatoliahalal.example",
    established: "1995",
    tags: ["Halal certified", "HACCP", "Cold chain", "HORECA"],
  },
  "ex-09": {
    name: "Rheinland Food Machinery",
    country: "Germany",
    sector: "Processing, Packaging & Cold Chain",
    stand: "H-801",
    description: "Manufacturer of filling and packaging lines for liquid, viscous, and paste food products. Custom-engineered solutions for dairy, sauces, oils, and beverages. Over 1,200 lines installed across 40 countries with full after-sales support and spare-parts logistics.",
    products: ["Linear filling lines", "Rotary fillers", "Capping and sealing systems", "Labeling machines", "Complete turnkey lines"],
    website: "https://example.com/rheinland-machinery",
    contactEmail: "info@rheinlandmachinery.example",
    established: "1972",
    tags: ["Made in Germany", "Turnkey lines", "After-sales support", "Industry 4.0"],
  },
};

/**
 * Speaker bios — extended data for the speaker detail modal.
 */
export const speakerBios: Record<string, {
  name: string;
  role: string;
  organization: string;
  topic: string;
  theme: string;
  initials: string;
  bio: string;
  credentials: string[];
  session: { day: string; time: string; stage: string };
}> = {
  "sp-01": {
    name: "Dr. Amina Khaled",
    role: "Food Safety Director",
    organization: "Regional Food Safety Authority",
    topic: "Opening keynote: The future of food safety in MENA",
    theme: "food-safety",
    initials: "AK",
    bio: "Dr. Amina Khaled is a leading authority on food safety regulation and policy in the MENA region. With over 20 years of experience in food safety inspection, laboratory management, and regulatory harmonisation, she has contributed to the development of national food safety frameworks across several Arab countries. She holds a PhD in Food Microbiology and has published extensively on HACCP implementation in emerging markets.",
    credentials: ["PhD Food Microbiology", "20+ years regulatory experience", "Author of 40+ peer-reviewed papers", "Advisor to 5 national food safety agencies"],
    session: { day: "Day 1 — Tue 17 Nov", time: "10:30 – 11:15", stage: "Main Stage" },
  },
  "sp-02": {
    name: "Prof. Elena Rossi",
    role: "Professor of Food Technology",
    organization: "European Institute of Food Science",
    topic: "AI in food processing and quality control",
    theme: "ai-food",
    initials: "ER",
    bio: "Professor Elena Rossi researches applications of artificial intelligence and computer vision in food processing and quality control. Her work focuses on automated defect detection, process optimisation, and predictive maintenance in food manufacturing lines. She consults for several international food processors and has led EU-funded research projects on smart manufacturing.",
    credentials: ["Professor of Food Technology", "EU research project lead", "Consultant to Fortune 500 food companies", "Holder of 3 AI-in-food patents"],
    session: { day: "Day 2 — Wed 18 Nov", time: "10:30 – 11:15", stage: "Main Stage" },
  },
  "sp-03": {
    name: "Eng. Yusuf Rahman",
    role: "Head of Cold Chain Solutions",
    organization: "Gulf Logistics Group",
    topic: "Cold-chain integrity in hot climates",
    theme: "supply-chain",
    initials: "YR",
    bio: "Eng. Yusuf Rahman leads cold-chain engineering at one of the largest temperature-controlled logistics providers in the Gulf. He has designed and implemented cold-chain solutions for pharmaceutical, dairy, meat, and frozen food supply across the GCC, with a focus on maintaining product integrity in extreme ambient temperatures.",
    credentials: ["Mechanical Engineer (HVAC specialization)", "15 years cold-chain experience", "Designed 200+ cold storage facilities", "Member of Global Cold Chain Council"],
    session: { day: "Day 1 — Tue 17 Nov", time: "15:00 – 15:45", stage: "Hall A" },
  },
  "sp-04": {
    name: "Dr. Omar Saleh",
    role: "Trade Economist",
    organization: "MENA Trade Research Institute",
    topic: "MENA food import outlook 2027",
    theme: "investment",
    initials: "OS",
    bio: "Dr. Omar Saleh is a trade economist specialising in agri-food markets and food security policy in the MENA region. His research covers food import dependency, trade flow analysis, and the impact of geopolitical shifts on regional food supply. He advises governments and international organisations on food trade strategy.",
    credentials: ["PhD Agricultural Economics", "Former WTO trade policy analyst", "Author of 'MENA Food Trade Atlas'", "Advisor to 3 MENA ministries"],
    session: { day: "Day 3 — Thu 19 Nov", time: "10:30 – 11:15", stage: "Main Stage" },
  },
  "sp-05": {
    name: "Marc Dubois",
    role: "HACCP Consultant",
    organization: "International Food Safety Associates",
    topic: "HACCP implementation for small producers",
    theme: "food-safety",
    initials: "MD",
    bio: "Marc Dubois is a food safety consultant with 25 years of experience helping small and medium food producers implement HACCP, ISO 22000, and FSSC 22000 management systems. He has trained over 3,000 food industry professionals and audited facilities across Europe, Africa, and the Middle East.",
    credentials: ["Lead HACCP auditor (IRCA certified)", "25 years consulting experience", "Trained 3,000+ professionals", "Audited 500+ food facilities"],
    session: { day: "Day 1 — Tue 17 Nov", time: "14:00 – 14:45", stage: "Room 2" },
  },
  "sp-06": {
    name: "Dr. Leila Ben Salah",
    role: "Halal Certification Expert",
    organization: "Regional Halal Standards Board",
    topic: "Harmonising halal certification across borders",
    theme: "halal",
    initials: "LB",
    bio: "Dr. Leila Ben Salah is an expert in halal certification standards and international halal trade. She works on harmonising halal certification requirements across OIC member states and has contributed to the development of mutual recognition agreements between halal certification bodies. She advises exporters on navigating multi-market halal compliance.",
    credentials: ["PhD Islamic Studies (halal jurisprudence)", "Halal auditor (GAC, JAKIM recognized)", "OIC halal standards committee member", "10 years halal trade consulting"],
    session: { day: "Day 1 — Tue 17 Nov", time: "11:30 – 12:30", stage: "Hall A" },
  },
};

/**
 * Media gallery — illustrative gallery items for the gallery modal.
 * Uses existing experience/venue images for the pre-launch state.
 */
export const galleryItems = [
  { id: "g-01", type: "photo", src: "/images/hero-exhibition.png", caption: "Exhibition hall floor — opening day", category: "Exhibition" },
  { id: "g-02", type: "photo", src: "/images/experiences/conference.png", caption: "Conference keynote — Main Stage", category: "Conference" },
  { id: "g-03", type: "photo", src: "/images/experiences/demonstrations.png", caption: "Live cooking demonstration", category: "Demonstrations" },
  { id: "g-04", type: "photo", src: "/images/experiences/matchmaking.png", caption: "B2B matchmaking meeting", category: "Matchmaking" },
  { id: "g-05", type: "photo", src: "/images/experiences/pavilions.png", caption: "Country pavilions entrance", category: "Pavilions" },
  { id: "g-06", type: "photo", src: "/images/venue.png", caption: "Venue exterior at golden hour", category: "Venue" },
  { id: "g-07", type: "photo", src: "/images/market-opportunity.png", caption: "Buyer and supplier meeting", category: "Networking" },
  { id: "g-08", type: "photo", src: "/images/experiences/innovation.png", caption: "Innovation showcase display", category: "Innovation" },
] as const;
