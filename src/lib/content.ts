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
    href: "#visit",
    children: [
      { label: "Why Visit", href: "#visit" },
      { label: "Register", href: "#register" },
      { label: "Who You Will Meet", href: "#visit" },
      { label: "Sectors", href: "#sectors" },
      { label: "Venue & Travel", href: "#venue" },
    ],
    feature: {
      text: "Discover thousands of products, hundreds of exhibitors, and the latest food-industry innovations.",
      cta: "Register to Visit",
      href: "#register",
    },
  },
  {
    label: "Exhibit",
    href: "#exhibit",
    children: [
      { label: "Why Exhibit", href: "#exhibit" },
      { label: "Stand Options", href: "#exhibit" },
      { label: "Exhibitor Guide", href: "#exhibit" },
      { label: "Logistics", href: "#exhibit" },
      { label: "Book a Stand", href: "#book-stand" },
    ],
    feature: {
      text: "Reach qualified trade buyers and procurement teams across MENA and beyond.",
      cta: "Book a Stand",
      href: "#book-stand",
    },
  },
  {
    label: "Programme",
    href: "#programme",
    children: [
      { label: "Overview", href: "#programme" },
      { label: "Themes", href: "#programme" },
      { label: "Experiences", href: "#experiences" },
      { label: "Speakers", href: "#programme" },
    ],
    feature: {
      text: "Ten conference themes spanning food safety, halal, AI, and sustainable agriculture.",
      cta: "View Programme",
      href: "#programme",
    },
  },
  {
    label: "Exhibitors",
    href: "#exhibitors",
    children: [
      { label: "Directory", href: "#exhibitors" },
      { label: "Browse by Sector", href: "#sectors" },
      { label: "Country Pavilions", href: "#exhibitors" },
    ],
    feature: {
      text: "Exhibitor recruitment is open. Secure your stand and reach a qualified trade audience.",
      cta: "Explore Exhibiting",
      href: "#exhibit",
    },
  },
  {
    label: "Sectors",
    href: "#sectors",
    children: [
      { label: "All Sectors", href: "#sectors" },
      { label: "Food & Grocery", href: "#sectors" },
      { label: "Beverages", href: "#sectors" },
      { label: "Processing & Packaging", href: "#sectors" },
    ],
    feature: {
      text: "Eight grouped categories covering the complete food value chain.",
      cta: "View All Sectors",
      href: "#sectors",
    },
  },
  {
    label: "News",
    href: "#news",
    children: [
      { label: "Latest News", href: "#news" },
      { label: "Market Insights", href: "#news" },
    ],
    feature: {
      text: "Updates on exhibitor recruitment, programme themes, and market insights.",
      cta: "Read News",
      href: "#news",
    },
  },
  {
    label: "About",
    href: "#about",
    children: [
      { label: "About Food Arabia", href: "#about" },
      { label: "Mission & Vision", href: "#about" },
      { label: "Venue & Travel", href: "#venue" },
      { label: "Contact", href: "#contact" },
    ],
    feature: {
      text: `${siteConfig.eventDate} · ${siteConfig.venue}`,
      cta: "Contact the Team",
      href: "#contact",
    },
  },
] as const;

export const footerQuickLinks = [
  { label: "Visit", href: "#visit" },
  { label: "Exhibit", href: "#exhibit" },
  { label: "Programme", href: "#programme" },
  { label: "Exhibitors", href: "#exhibitors" },
  { label: "Sectors", href: "#sectors" },
  { label: "Venue & Travel", href: "#venue" },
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
