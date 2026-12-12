// Content contract shared by the content writer and the templates. Every page's copy lives in src/data/*.ts.
import type { CountryId, ServiceId } from "../lib/pricing";

export type Faq = { q: string; a: string };
export type Seo = { title: string; description: string };

export type Service = {
  slug: string; // URL: /services/<slug>
  name: string; // menu label
  vertical: "relocation" | "air" | "ocean" | "road" | "courier" | "ecommerce" | "commercial";
  calculatorServices: ServiceId[]; // which calculator services this page maps to
  seo: Seo;
  h1: string;
  lede: string; // 1–2 sentences, answer-first
  offerings: { name: string; detail: string }[]; // the client's bullet list, expanded
  howItWorks: { step: string; detail: string }[]; // 4–5 steps
  pricingFormat: string; // e.g. "Per chargeable kg"
  pricingExplainer: string; // how the price is worked out
  idealFor: string[];
  faqs: Faq[];
  quoteForm: "relocation" | "courier" | "freight";
};

export type Country = {
  id: CountryId;
  slug: string; // /countries/<slug>
  name: string;
  short: string;
  currency: "CAD" | "USD" | "INR" | "AED";
  timeZone: string; // IANA, primary office
  customsAuthority: { name: string; url: string }; // official site only
  seo: Seo;
  h1: string;
  lede: string;
  highlights: string[];
  faqs: Faq[];
};

export type Route = {
  slug: string; // /routes/<origin>-to-<destination>
  origin: CountryId;
  destination: CountryId;
  seo: Seo;
  h1: string;
  lede: string;
  services: ServiceId[]; // offered on this lane
  shipmentInfo: { title: string; body: string }[]; // what moves well, packing, prohibited/restricted overview
  customs: { title: string; body: string }[]; // general guidance; always link the official authorities
  faqs: Faq[];
};

export type Office = {
  country: CountryId;
  slug: string; // /offices/<slug>
  type: "office" | "partner";
  city: string;
  address: string; // "" when unconfirmed
  phone: string;
  email: string;
  hours: string;
  timeZone: string;
  confirmed: boolean; // false → page states "details confirmed before publication"
  mapQuery: string; // for the Google Maps embed and directions; city-level when unconfirmed
  source: string;
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readMinutes: number;
  body: { h2: string; paragraphs: string[]; bullets?: string[] }[];
  sources: { label: string; url: string }[];
};
