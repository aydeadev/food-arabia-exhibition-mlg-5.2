// Single source of truth for sector media + the sector-page routing rule.
// Used by both the sectors grid and the sector quick-look modal so they never drift.

// Context-correct demo photography (external). Each tile falls back to a local
// image automatically if the external photo fails to load (see the components).
const sectorImages: Record<string, string> = {
  "food-grocery":
    "https://image.qwenlm.ai/public_source/235e88be-498d-4925-819d-c8c737391855/2c04fac71-ab5d-4ad5-9195-bc1fa198adf79038.png",
  beverages:
    "https://image.qwenlm.ai/public_source/235e88be-498d-4925-819d-c8c737391855/3c04fac71-ab5d-4ad5-9195-bc1fa198adf76934.png",
  dairy:
    "https://image.qwenlm.ai/public_source/235e88be-498d-4925-819d-c8c737391855/3c04fac71-ab5d-4ad5-9195-bc1fa198adf76895.png",
  "meat-halal":
    "https://image.qwenlm.ai/public_source/235e88be-498d-4925-819d-c8c737391855/0c04fac71-ab5d-4ad5-9195-bc1fa198adf74580.png",
  "bakery-confectionery":
    "https://image.qwenlm.ai/public_source/235e88be-498d-4925-819d-c8c737391855/4c04fac71-ab5d-4ad5-9195-bc1fa198adf78809.png",
  "fresh-organic":
    "https://image.qwenlm.ai/public_source/235e88be-498d-4925-819d-c8c737391855/5c04fac71-ab5d-4ad5-9195-bc1fa198adf76902.png",
  ingredients:
    "https://image.qwenlm.ai/public_source/235e88be-498d-4925-819d-c8c737391855/3c04fac71-ab5d-4ad5-9195-bc1fa198adf75957.png",
  "processing-packaging":
    "https://image.qwenlm.ai/public_source/235e88be-498d-4925-819d-c8c737391855/3c04fac71-ab5d-4ad5-9195-bc1fa198adf76346.png",
};

const sectorFallbacks: Record<string, string> = {
  "food-grocery": "/images/experiences/launches.png",
  beverages: "/images/experiences/demonstrations.png",
  dairy: "/images/experiences/innovation.png",
  "meat-halal": "/images/experiences/matchmaking.png",
  "bakery-confectionery": "/images/experiences/demonstrations.png",
  "fresh-organic": "/images/experiences/innovation.png",
  ingredients: "/images/experiences/launches.png",
  "processing-packaging": "/images/experiences/conference.png",
};

const sectorParticipants: Record<string, number> = {
  "food-grocery": 120,
  beverages: 80,
  dairy: 60,
  "meat-halal": 55,
  "bakery-confectionery": 50,
  "fresh-organic": 45,
  ingredients: 40,
  "processing-packaging": 50,
};

// Slugs that have a dedicated /sectors/[slug] page.
// EMPTY for now — no deep pages are built yet, so every CTA falls back to /sectors.
// When you build a sector page, add its id here and the modal + grid will route to it.
const SECTOR_PAGES_READY: string[] = [];

/** Primary CTA target: the dedicated page if it exists, otherwise the overview. */
export function sectorHref(id: string): string {
  return SECTOR_PAGES_READY.includes(id) ? `/sectors/${id}` : "/sectors";
}

export function sectorImageSrc(id: string): string {
  return sectorImages[id] ?? sectorFallbacks[id] ?? "/images/experiences/launches.png";
}

export function sectorFallbackSrc(id: string): string {
  return sectorFallbacks[id] ?? "/images/experiences/launches.png";
}

export function sectorParticipantCount(id: string): number {
  return sectorParticipants[id] ?? 40;
}