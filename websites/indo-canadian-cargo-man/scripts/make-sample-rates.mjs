// Generates src/data/sample-rates.json: ILLUSTRATIVE demo data so the client can see the calculator working.
// Every lane is status "sample" and the UI watermarks it. These are NOT Indo Canadian Cargo Man's rates.
// The live rate table is src/data/rates.json (approved lanes only; it starts empty).
import { writeFileSync } from "node:fs";

const fx = { USD: 1, CAD: 1.38, INR: 84, AED: 3.6725 };
const cur = { canada: "CAD", usa: "USD", india: "INR", dubai: "AED" };
const countries = Object.keys(cur);
const roundTo = (n, c) => (c === "INR" ? Math.round(n / 10) * 10 : Math.round(n * 2) / 2);
const lanes = [];
const year = new Date().getFullYear();

for (const o of countries) for (const d of countries) {
  if (o === d) continue;
  const c = cur[o];
  const k = (usd) => roundTo(usd * fx[c], c);
  const northAmerica = ["canada", "usa"].includes(o) && ["canada", "usa"].includes(d);
  const long = !northAmerica;
  const base = { origin: o, destination: d, currency: c, minCharge: 0, validFrom: `${year}-01-01`, validTo: `${year + 1}-06-30`, enabled: true, status: "sample", notes: "Illustrative sample rate for the website demo. Not a company price." };
  const add = (service, pricing, extra = {}) => lanes.push({ id: `${o}-${d}-${service}`, service, ...base, ...extra, pricing });
  add("courier", { model: "weight-slab", maxKg: 30, slabs: [
    { upToKg: 0.5, rate: k(long ? 38 : 22), basis: "flat" }, { upToKg: 2, rate: k(long ? 26 : 14), basis: "per-kg" },
    { upToKg: 10, rate: k(long ? 17 : 9), basis: "per-kg" }, { upToKg: 30, rate: k(long ? 13 : 7), basis: "per-kg" } ] },
    { transitDays: long ? { min: 4, max: 7 } : { min: 2, max: 4 }, includes: ["Door pickup and delivery", "Online tracking"], exclusions: ["Destination duties and taxes", "Remote-area surcharge where applicable"] });
  add("small-package", { model: "per-box", boxes: [
    { id: "small", label: "Small box (up to 10 kg)", maxKg: 10, rate: k(long ? 95 : 45) },
    { id: "medium", label: "Medium box (up to 20 kg)", maxKg: 20, rate: k(long ? 165 : 75) },
    { id: "large", label: "Large box (up to 32 kg)", maxKg: 32, rate: k(long ? 240 : 110) } ] },
    { transitDays: long ? { min: 7, max: 12 } : { min: 3, max: 6 }, includes: ["Door pickup", "Basic liability cover"], exclusions: ["Duties and taxes", "Packing material"] });
  add("air", { model: "chargeable-kg", ratePerKg: k(long ? 7.5 : 4.5), minKg: 45, volumetricDivisor: 6000, maxKg: 2000 },
    { minCharge: k(long ? 340 : 200), transitDays: long ? { min: 5, max: 9 } : { min: 3, max: 5 }, includes: ["Airport-to-airport freight", "Airline security screening"], exclusions: ["Customs clearance and duties", "Pickup and delivery unless selected", "Storage at destination"] });
  if (!northAmerica) {
    add("ocean-lcl", { model: "per-cbm", ratePerCbm: k(135), minCbm: 1, maxCbm: 15 },
      { transitDays: { min: 35, max: 55 }, includes: ["Port-to-port consolidation", "Bill of lading"], exclusions: ["Destination port and terminal charges", "Customs duties", "Inland transport"] });
    add("ocean-fcl", { model: "per-container", containers: [{ size: "20ft", rate: k(2650) }, { size: "40ft", rate: k(3900) }, { size: "40ft-hc", rate: k(4150) }] },
      { transitDays: { min: 30, max: 50 }, includes: ["Container ocean freight", "Bill of lading"], exclusions: ["Destination terminal handling", "Customs duties", "Container detention beyond free days"] });
  }
  if (northAmerica) {
    add("road", { model: "per-pallet", ratePerPallet: k(285), maxPallets: 12, ftlRate: k(3400) },
      { transitDays: { min: 2, max: 5 }, includes: ["Cross-border LTL linehaul", "Standard liftgate where booked"], exclusions: ["Customs brokerage", "Duties and taxes", "Inside delivery"] });
  }
  add("relocation", { model: "per-cbm", ratePerCbm: k(northAmerica ? 120 : 165), minCbm: 5, maxCbm: 28 },
    { minCharge: k(northAmerica ? 900 : 1500), transitDays: northAmerica ? { min: 7, max: 21 } : { min: 45, max: 75 }, includes: ["Professional packing and loading", "Export documentation", "Door-to-door coordination"], exclusions: ["Destination duties and inspections", "Storage", "Stairs/long-carry fees", "Insurance unless selected"] });
  add("ecommerce", { model: "per-package", ratePerPackage: k(long ? 6 : 4), ratePerKg: k(long ? 9 : 5), maxKgPerPackage: 30 },
    { transitDays: long ? { min: 6, max: 10 } : { min: 3, max: 6 }, includes: ["Receiving from multiple vendors", "Consolidation into one shipment"], exclusions: ["Duties and taxes", "Storage beyond 30 days"] });
}

const table = {
  version: 1, updatedAt: new Date().toISOString().slice(0, 10), updatedBy: "Forge demo generator (illustrative data)",
  fx: { asOf: "illustrative", perUsd: fx },
  surcharges: [
    { id: "fuel", label: "Fuel surcharge", type: "percent", value: 12, currency: "USD", services: ["courier", "small-package", "air", "road", "ecommerce"], origins: "all", enabled: true },
    { id: "security", label: "Security and handling", type: "flat", value: 15, currency: "USD", services: ["air"], origins: "all", enabled: true },
    { id: "docs", label: "Documentation fee", type: "flat", value: 45, currency: "USD", services: ["ocean-lcl", "ocean-fcl", "relocation"], origins: "all", enabled: true },
  ],
  lanes,
};
writeFileSync(new URL("../src/data/sample-rates.json", import.meta.url), JSON.stringify(table, null, 2));
console.log(`sample lanes: ${lanes.length}`);
