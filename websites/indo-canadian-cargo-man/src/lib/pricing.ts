// Indicative pricing engine. Pure functions with no DOM, shared by the calculator, the route pages and the admin.
//
// Honesty rule from the client brief: the calculator must use approved rate tables only. When no
// enabled, in-date, approved lane exists, or the shipment needs manual assessment, it returns
// { kind: "quote" } with a reason instead of a number. Never invent a price.

export type CountryId = "canada" | "usa" | "india" | "dubai";
export type Currency = "CAD" | "USD" | "INR" | "AED";
export type ServiceId =
  | "courier"
  | "small-package"
  | "air"
  | "ocean-lcl"
  | "ocean-fcl"
  | "relocation"
  | "road"
  | "ecommerce";

export const CURRENCIES: Currency[] = ["CAD", "USD", "INR", "AED"];
export const CFT_PER_CBM = 35.3147;
export const INDICATIVE_LABEL = "Indicative Prices – Final Charges Subject to Confirmation";

export type Pricing =
  | { model: "weight-slab"; slabs: { upToKg: number; rate: number; basis: "per-kg" | "flat" }[]; maxKg: number }
  | { model: "per-box"; boxes: { id: string; label: string; maxKg: number; rate: number }[] }
  | { model: "chargeable-kg"; ratePerKg: number; minKg: number; volumetricDivisor: number; maxKg: number }
  | { model: "per-cbm"; ratePerCbm: number; minCbm: number; maxCbm: number }
  | { model: "per-container"; containers: { size: "20ft" | "40ft" | "40ft-hc"; rate: number }[] }
  | { model: "per-pallet"; ratePerPallet: number; maxPallets: number; ftlRate: number | null }
  | { model: "per-package"; ratePerPackage: number; ratePerKg: number; maxKgPerPackage: number };

export type Lane = {
  id: string;
  origin: CountryId;
  destination: CountryId;
  service: ServiceId;
  currency: Currency;
  pricing: Pricing;
  minCharge: number;
  transitDays: { min: number; max: number } | null; // only when verified by the pricing team
  validFrom: string; // YYYY-MM-DD
  validTo: string; // YYYY-MM-DD
  enabled: boolean;
  status: "approved" | "sample"; // "sample" = illustrative demo data, never a company rate
  includes: string[];
  exclusions: string[];
  notes: string;
};

export type Surcharge = {
  id: string;
  label: string;
  type: "percent" | "flat";
  value: number;
  currency: Currency; // for flat amounts
  services: ServiceId[] | "all";
  origins: CountryId[] | "all";
  enabled: boolean;
};

export type RateTable = {
  version: number;
  updatedAt: string;
  updatedBy: string;
  // Units of each currency per 1 USD. Indicative conversion only; the admin updates it.
  fx: { asOf: string; perUsd: Record<Currency, number> };
  surcharges: Surcharge[];
  lanes: Lane[];
};

export type ShipmentInput = {
  origin: CountryId;
  destination: CountryId;
  service: ServiceId;
  packages: number;
  weightKg: number; // total actual weight
  dims?: { l: number; w: number; h: number }; // cm, per package (identical packages)
  volumeCbm?: number; // ocean, relocation
  boxId?: string; // per-box
  container?: "20ft" | "40ft" | "40ft-hc";
  pallets?: number;
  truckload?: "ltl" | "ftl";
  pickup: boolean;
  delivery: boolean;
  currency: Currency;
  today?: string; // YYYY-MM-DD, injectable for tests
};

export type Line = { label: string; amount: number };
export type Estimate = {
  kind: "estimate";
  lane: Lane;
  currency: Currency;
  laneCurrency: Currency;
  lines: Line[];
  total: number;
  basis: string;
  chargeableKg?: number;
  transit: string | null;
  exclusions: string[];
  includes: string[];
  sample: boolean;
  validTo: string;
  notes: string;
};
export type QuoteOnly = { kind: "quote"; reason: string };
export type Result = Estimate | QuoteOnly;

const round = (n: number) => Math.round(n * 100) / 100;

export function convert(amount: number, from: Currency, to: Currency, fx: RateTable["fx"]): number {
  if (from === to) return amount;
  return (amount / fx.perUsd[from]) * fx.perUsd[to];
}

export function volumetricKg(dims: { l: number; w: number; h: number }, packages: number, divisor: number): number {
  return ((dims.l * dims.w * dims.h) / divisor) * packages;
}

export function cbmFromDims(dims: { l: number; w: number; h: number }, packages: number): number {
  return ((dims.l * dims.w * dims.h) / 1_000_000) * packages;
}

/** The lane that applies today, or why none does. `allowSample` is only on in the demo's sample mode. */
export function findLane(
  table: RateTable,
  q: Pick<ShipmentInput, "origin" | "destination" | "service" | "today">,
  allowSample: boolean,
): Lane | QuoteOnly {
  if (q.origin === q.destination) return { kind: "quote", reason: "Origin and destination are the same country. Domestic moves are quoted individually." };
  const today = q.today ?? new Date().toISOString().slice(0, 10);
  const candidates = table.lanes.filter((l) => l.origin === q.origin && l.destination === q.destination && l.service === q.service);
  if (!candidates.length) return { kind: "quote", reason: "We don't publish an indicative rate for this service on this route yet." };
  const usable = candidates.filter((l) => l.enabled && (l.status === "approved" || allowSample));
  if (!usable.length) return { kind: "quote", reason: "Rates for this route are being updated. Request a confirmed quote and our team will price it." };
  const current = usable.filter((l) => l.validFrom <= today && today <= l.validTo);
  if (!current.length) return { kind: "quote", reason: "The published rate for this route has expired. Request a confirmed quote for current pricing." };
  // Prefer approved over sample, then the most recently valid.
  current.sort((a, b) => (a.status === b.status ? b.validFrom.localeCompare(a.validFrom) : a.status === "approved" ? -1 : 1));
  return current[0];
}

export function estimate(table: RateTable, input: ShipmentInput, allowSample = false): Result {
  const lane = findLane(table, input, allowSample);
  if ("kind" in lane) return lane;
  const p = lane.pricing;
  const lines: Line[] = [];
  let base = 0;
  let basis = "";
  let chargeableKg: number | undefined;
  const pk = Math.max(1, Math.floor(input.packages || 1));

  switch (p.model) {
    case "weight-slab": {
      const kg = Math.max(0.5, Math.ceil(input.weightKg * 2) / 2); // bill in 0.5 kg steps
      if (kg > p.maxKg) return { kind: "quote", reason: `Over ${p.maxKg} kg needs a freight quote. Try Air Freight, or request a quote.` };
      const slab = p.slabs.slice().sort((a, b) => a.upToKg - b.upToKg).find((s) => kg <= s.upToKg);
      if (!slab) return { kind: "quote", reason: "This weight is outside the published slabs." };
      base = slab.basis === "flat" ? slab.rate : slab.rate * kg;
      basis = slab.basis === "flat" ? `Flat rate up to ${slab.upToKg} kg` : `${kg} kg × ${slab.rate} per kg (slab up to ${slab.upToKg} kg)`;
      chargeableKg = kg;
      break;
    }
    case "per-box": {
      const box = p.boxes.find((b) => b.id === input.boxId) ?? p.boxes.find((b) => input.weightKg / pk <= b.maxKg);
      if (!box) return { kind: "quote", reason: "Boxes heavier than our largest standard box are quoted individually." };
      if (input.weightKg / pk > box.maxKg) return { kind: "quote", reason: `${box.label} allows up to ${box.maxKg} kg per box. Choose a larger box or request a quote.` };
      base = box.rate * pk;
      basis = `${pk} × ${box.label} at ${box.rate} each`;
      break;
    }
    case "chargeable-kg": {
      const vol = input.dims ? volumetricKg(input.dims, pk, p.volumetricDivisor) : 0;
      const kg = Math.max(p.minKg, Math.ceil(Math.max(input.weightKg, vol)));
      if (kg > p.maxKg) return { kind: "quote", reason: `Shipments over ${p.maxKg} chargeable kg are priced individually.` };
      base = kg * p.ratePerKg;
      chargeableKg = kg;
      basis = `${kg} chargeable kg × ${p.ratePerKg}${vol > input.weightKg ? " (volumetric weight applies)" : ""}${kg === p.minKg ? ` (minimum ${p.minKg} kg)` : ""}`;
      break;
    }
    case "per-cbm": {
      const cbm = input.volumeCbm ?? (input.dims ? cbmFromDims(input.dims, pk) : 0);
      if (!cbm) return { kind: "quote", reason: "Add the volume (or box dimensions) so we can estimate by CBM, or request a survey-based quote." };
      if (cbm > p.maxCbm) return { kind: "quote", reason: `Over ${p.maxCbm} CBM: a full container is usually cheaper. Request an FCL quote.` };
      const billed = Math.max(p.minCbm, Math.ceil(cbm * 10) / 10);
      base = billed * p.ratePerCbm;
      basis = `${billed} CBM (${round(billed * CFT_PER_CBM)} CFT) × ${p.ratePerCbm} per CBM${billed === p.minCbm ? ` (minimum ${p.minCbm} CBM)` : ""}`;
      break;
    }
    case "per-container": {
      const c = p.containers.find((x) => x.size === (input.container ?? "20ft"));
      if (!c) return { kind: "quote", reason: "That container size isn't published on this route. Request a quote." };
      base = c.rate * pk;
      basis = `${pk} × ${c.size} container at ${c.rate}`;
      break;
    }
    case "per-pallet": {
      if (input.truckload === "ftl") {
        if (p.ftlRate == null) return { kind: "quote", reason: "Full truckload is quoted per lane and date. Request a quote." };
        base = p.ftlRate;
        basis = "Full truckload (FTL)";
      } else {
        const pallets = Math.max(1, Math.floor(input.pallets ?? pk));
        if (pallets > p.maxPallets) return { kind: "quote", reason: `More than ${p.maxPallets} pallets: request an FTL or a dedicated-truck quote.` };
        base = pallets * p.ratePerPallet;
        basis = `${pallets} pallet${pallets > 1 ? "s" : ""} × ${p.ratePerPallet} (LTL)`;
      }
      break;
    }
    case "per-package": {
      if (input.weightKg / pk > p.maxKgPerPackage) return { kind: "quote", reason: `Packages over ${p.maxKgPerPackage} kg each go as freight. Request a quote.` };
      const kg = Math.ceil(input.weightKg);
      base = pk * p.ratePerPackage + kg * p.ratePerKg;
      basis = `${pk} package${pk > 1 ? "s" : ""} × ${p.ratePerPackage} + ${kg} kg × ${p.ratePerKg} (consolidated)`;
      chargeableKg = kg;
      break;
    }
  }

  lines.push({ label: "Freight", amount: base });
  if (lane.minCharge && base < lane.minCharge) {
    lines.push({ label: "Minimum charge adjustment", amount: lane.minCharge - base });
    base = lane.minCharge;
  }
  for (const s of table.surcharges) {
    if (!s.enabled) continue;
    if (s.services !== "all" && !s.services.includes(lane.service)) continue;
    if (s.origins !== "all" && !s.origins.includes(lane.origin)) continue;
    if (s.type === "flat" && s.currency !== lane.currency && !(table.fx.perUsd[s.currency] > 0 && table.fx.perUsd[lane.currency] > 0)) continue;
    const amt = s.type === "percent" ? (base * s.value) / 100 : convert(s.value, s.currency, lane.currency, table.fx);
    lines.push({ label: s.type === "percent" ? `${s.label} (${s.value}%)` : s.label, amount: amt });
  }
  const totalLane = lines.reduce((n, l) => n + l.amount, 0);
  // Convert only when the pricing team has set an FX rate for both currencies; otherwise stay in the lane currency.
  const canConvert = table.fx.perUsd[input.currency] > 0 && table.fx.perUsd[lane.currency] > 0;
  const to = canConvert ? input.currency : lane.currency;
  const conv = (n: number) => round(convert(n, lane.currency, to, table.fx));
  const exclusions = [...lane.exclusions];
  if (!input.pickup) exclusions.push("Pickup from origin address (you drop off at our facility)");
  if (!input.delivery) exclusions.push("Delivery to destination address (collection from terminal or port)");

  return {
    kind: "estimate",
    lane,
    currency: to,
    laneCurrency: lane.currency,
    lines: lines.map((l) => ({ label: l.label, amount: conv(l.amount) })),
    total: conv(totalLane),
    basis,
    chargeableKg,
    transit: lane.transitDays ? `${lane.transitDays.min}–${lane.transitDays.max} days (estimate)` : null,
    exclusions,
    includes: lane.includes,
    sample: lane.status === "sample",
    validTo: lane.validTo,
    notes: lane.notes,
  };
}

export function money(amount: number, currency: Currency): string {
  return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-CA", { style: "currency", currency, maximumFractionDigits: currency === "INR" ? 0 : 2 }).format(amount);
}

/** "From" price for a route page table, or null if nothing approved/current. */
export function fromPrice(table: RateTable, origin: CountryId, destination: CountryId, service: ServiceId, allowSample = false, today?: string): { text: string; sample: boolean } | null {
  const lane = findLane(table, { origin, destination, service, today }, allowSample);
  if ("kind" in lane) return null;
  const p = lane.pricing;
  const c = lane.currency;
  const text =
    p.model === "weight-slab" ? `from ${money(Math.min(...p.slabs.map((s) => (s.basis === "flat" ? s.rate : s.rate))), c)}${p.slabs[0].basis === "flat" ? "" : " /kg"}`
    : p.model === "per-box" ? `from ${money(Math.min(...p.boxes.map((b) => b.rate)), c)} /box`
    : p.model === "chargeable-kg" ? `${money(p.ratePerKg, c)} /chargeable kg`
    : p.model === "per-cbm" ? `${money(p.ratePerCbm, c)} /CBM (${money(p.ratePerCbm / CFT_PER_CBM, c)} /CFT)`
    : p.model === "per-container" ? p.containers.map((x) => `${x.size} ${money(x.rate, c)}`).join(" · ")
    : p.model === "per-pallet" ? `${money(p.ratePerPallet, c)} /pallet`
    : `${money(p.ratePerPackage, c)} /package + ${money(p.ratePerKg, c)} /kg`;
  return { text, sample: lane.status === "sample" };
}

export function validateTable(t: RateTable): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();
  for (const l of t.lanes) {
    if (ids.has(l.id)) errors.push(`Duplicate lane id ${l.id}`);
    ids.add(l.id);
    if (l.origin === l.destination) errors.push(`${l.id}: origin equals destination`);
    if (!(l.validFrom <= l.validTo)) errors.push(`${l.id}: validFrom is after validTo`);
    if (!CURRENCIES.includes(l.currency)) errors.push(`${l.id}: unknown currency ${l.currency}`);
    const nums = JSON.stringify(l.pricing).match(/-?\d+(\.\d+)?/g) ?? [];
    if (nums.some((n) => Number(n) < 0)) errors.push(`${l.id}: negative number in pricing`);
  }
  for (const c of CURRENCIES) if (t.fx.perUsd[c] != null && t.fx.perUsd[c] < 0) errors.push(`FX rate for ${c} is negative`);
  return errors;
}
