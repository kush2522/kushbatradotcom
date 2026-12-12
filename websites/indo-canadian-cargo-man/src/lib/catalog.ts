import type { CountryId, ServiceId } from "./pricing";

export const COUNTRY_NAMES: Record<CountryId, string> = { canada: "Canada", usa: "USA", india: "India", dubai: "Dubai, UAE" };
export const COUNTRY_SHORT: Record<CountryId, string> = { canada: "CA", usa: "US", india: "IN", dubai: "AE" };
export const COUNTRY_ORDER: CountryId[] = ["canada", "usa", "india", "dubai"];
export const HOME_CURRENCY = { canada: "CAD", usa: "USD", india: "INR", dubai: "AED" } as const;

export const SERVICE_LABELS: Record<ServiceId, string> = {
  courier: "Courier (documents and parcels)",
  "small-package": "Small packages (per box)",
  air: "Air freight",
  "ocean-lcl": "Ocean freight: LCL (shared container)",
  "ocean-fcl": "Ocean freight: FCL (full container)",
  relocation: "Household relocation",
  road: "Road freight: Canada ↔ USA",
  ecommerce: "E-commerce consolidation",
};
export const SERVICE_FORMAT: Record<ServiceId, string> = {
  courier: "Per kg, by weight slab",
  "small-package": "Per box",
  air: "Per chargeable kg",
  "ocean-lcl": "Per CBM / CFT",
  "ocean-fcl": "Per 20ft / 40ft container",
  relocation: "Per CBM / CFT, or a survey estimate",
  road: "Per pallet (LTL), or FTL",
  ecommerce: "Per package + consolidated kg",
};
export const SERVICE_ORDER: ServiceId[] = ["courier", "small-package", "air", "ocean-lcl", "ocean-fcl", "relocation", "road", "ecommerce"];

export const routeSlug = (o: CountryId, d: CountryId) => `${o}-to-${d}`;
export const ALL_ROUTES: [CountryId, CountryId][] = COUNTRY_ORDER.flatMap((o) => COUNTRY_ORDER.filter((d) => d !== o).map((d) => [o, d] as [CountryId, CountryId]));
export const isNorthAmerica = (o: CountryId, d: CountryId) => ["canada", "usa"].includes(o) && ["canada", "usa"].includes(d);
export const servicesFor = (o: CountryId, d: CountryId): ServiceId[] =>
  isNorthAmerica(o, d) ? ["courier", "small-package", "air", "road", "relocation", "ecommerce"] : ["courier", "small-package", "air", "ocean-lcl", "ocean-fcl", "relocation", "ecommerce"];

/** Join a path onto the site base (works with trailingSlash: "never"). */
export const url = (path = "") => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const p = path.replace(/^\/+/, "");
  return p ? `${base}/${p}` : base;
};
