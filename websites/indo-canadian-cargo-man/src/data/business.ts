// Verified business facts only (source: forge/business-facts.json). Empty string = not verified → the UI hides that slot.
export const BUSINESS = {
  name: "Indo Canadian Cargo Man",
  shortName: "ICCM",
  officialWebsite: "https://www.indocanadiancargoman.com/",
  phone: "",
  phoneDisplay: "",
  whatsapp: "", // digits only, with country code
  email: "",
  socials: [] as { label: string; url: string }[],
  tagline: "One Partner. Every Shipment. Across Every Border.",
};
export const SERVICE_NAV = [
  { slug: "international-relocation", name: "International Relocation", icon: "home", blurb: "Household, corporate and door-to-door moves" },
  { slug: "air-freight", name: "Air Freight", icon: "plane", blurb: "Commercial cargo and personal effects by air" },
  { slug: "ocean-freight", name: "Ocean Freight", icon: "ship", blurb: "FCL, LCL and household-goods containers" },
  { slug: "road-transportation", name: "Road Transportation", icon: "truck", blurb: "Canada ↔ USA FTL, LTL and pallets" },
  { slug: "courier", name: "Courier & Small Packages", icon: "box", blurb: "Documents, parcels and express" },
  { slug: "ecommerce-logistics", name: "E-commerce Logistics", icon: "cart", blurb: "Receiving, consolidation, cross-border" },
  { slug: "commercial-cargo", name: "Commercial Cargo", icon: "container", blurb: "Import, export and project cargo" },
] as const;
