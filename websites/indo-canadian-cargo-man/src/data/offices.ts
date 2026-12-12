import type { Office } from "./types";
// Only verified facts (forge/business-facts.json). The official site states "Canada and Gurgaon India" and no street
// addresses; its phone numbers and addresses are template placeholders and are deliberately NOT used.
// The client supplies and approves addresses, phones, hours and office vs partner status before publication.
const SRC = "https://www.indocanadiancargoman.com/";
export const OFFICES: Office[] = [
  { country: "canada", slug: "canada", type: "office", city: "", address: "", phone: "", email: "", hours: "", timeZone: "America/Toronto", confirmed: false, mapQuery: "Canada", source: SRC },
  { country: "usa", slug: "usa", type: "office", city: "", address: "", phone: "", email: "", hours: "", timeZone: "America/New_York", confirmed: false, mapQuery: "United States", source: "" },
  { country: "india", slug: "india", type: "office", city: "Gurugram (Gurgaon)", address: "", phone: "", email: "", hours: "", timeZone: "Asia/Kolkata", confirmed: false, mapQuery: "Gurugram, Haryana, India", source: SRC },
  { country: "dubai", slug: "dubai", type: "office", city: "Dubai", address: "", phone: "", email: "", hours: "", timeZone: "Asia/Dubai", confirmed: false, mapQuery: "Dubai, United Arab Emirates", source: "" },
];
export const PARTNERS: Office[] = []; // partner locations are listed separately once the client confirms them
export const officeFor = (c: Office["country"]) => OFFICES.find((o) => o.country === c)!;
