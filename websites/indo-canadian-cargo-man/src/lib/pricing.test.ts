import { test } from "node:test";
import assert from "node:assert/strict";
import { estimate, findLane, fromPrice, validateTable, type Lane, type RateTable } from "./pricing.ts";

const lane = (over: Partial<Lane>): Lane => ({
  id: "ca-in-air", origin: "canada", destination: "india", service: "air", currency: "CAD",
  pricing: { model: "chargeable-kg", ratePerKg: 10, minKg: 10, volumetricDivisor: 6000, maxKg: 1000 },
  minCharge: 0, transitDays: { min: 5, max: 8 }, validFrom: "2026-01-01", validTo: "2026-12-31",
  enabled: true, status: "approved", includes: [], exclusions: ["Duties and taxes"], notes: "", ...over,
});
const table = (lanes: Lane[], extra: Partial<RateTable> = {}): RateTable => ({
  version: 1, updatedAt: "2026-12-01", updatedBy: "test",
  fx: { asOf: "2026-12-01", perUsd: { USD: 1, CAD: 1.4, INR: 85, AED: 3.6725 } },
  surcharges: [], lanes, ...extra,
});
const q = { origin: "canada", destination: "india", service: "air", packages: 1, weightKg: 20, pickup: true, delivery: true, currency: "CAD", today: "2026-06-01" } as const;

test("no lanes → quote request, never a price", () => {
  const r = estimate(table([]), q);
  assert.equal(r.kind, "quote");
});
test("disabled lane → quote", () => assert.equal(estimate(table([lane({ enabled: false })]), q).kind, "quote"));
test("expired lane → quote", () => assert.equal(estimate(table([lane({ validTo: "2026-05-31" })]), q).kind, "quote"));
test("sample lane hidden unless sample mode", () => {
  const t = table([lane({ status: "sample" })]);
  assert.equal(estimate(t, q).kind, "quote");
  const r = estimate(t, q, true);
  assert.equal(r.kind, "estimate");
  assert.equal(r.kind === "estimate" && r.sample, true);
});
test("approved preferred over sample", () => {
  const t = table([lane({ id: "s", status: "sample", pricing: { model: "chargeable-kg", ratePerKg: 99, minKg: 1, volumetricDivisor: 6000, maxKg: 1000 } }), lane({})]);
  const r = estimate(t, q, true);
  assert.ok(r.kind === "estimate" && r.lane.id === "ca-in-air");
});
test("chargeable kg uses volumetric weight when larger", () => {
  const r = estimate(table([lane({})]), { ...q, weightKg: 12, dims: { l: 60, w: 50, h: 40 } }); // 20 kg volumetric
  assert.ok(r.kind === "estimate");
  if (r.kind === "estimate") { assert.equal(r.chargeableKg, 20); assert.equal(r.total, 200); }
});
test("percent surcharge applies on base; currency conversion", () => {
  const t = table([lane({})], { surcharges: [{ id: "fuel", label: "Fuel", type: "percent", value: 10, currency: "CAD", services: "all", origins: "all", enabled: true }] });
  const r = estimate(t, { ...q, currency: "USD" });
  assert.ok(r.kind === "estimate");
  if (r.kind === "estimate") { assert.equal(r.currency, "USD"); assert.equal(r.total, Math.round((220 / 1.4) * 100) / 100); }
});
test("missing FX keeps lane currency", () => {
  const t = table([lane({})], { fx: { asOf: "", perUsd: { USD: 1, CAD: 0, INR: 0, AED: 0 } } });
  const r = estimate(t, { ...q, currency: "INR" });
  assert.ok(r.kind === "estimate" && r.currency === "CAD");
});
test("over max → quote (manual assessment)", () => assert.equal(estimate(table([lane({})]), { ...q, weightKg: 5000 }).kind, "quote"));
test("weight slabs", () => {
  const t = table([lane({ service: "courier", pricing: { model: "weight-slab", maxKg: 30, slabs: [{ upToKg: 1, rate: 40, basis: "flat" }, { upToKg: 30, rate: 15, basis: "per-kg" }] } })]);
  const a = estimate(t, { ...q, service: "courier", weightKg: 0.7 });
  const b = estimate(t, { ...q, service: "courier", weightKg: 4.2 });
  assert.ok(a.kind === "estimate" && a.total === 40);
  assert.ok(b.kind === "estimate" && b.total === 67.5);
});
test("per-cbm with minimum and CFT shown", () => {
  const t = table([lane({ service: "ocean-lcl", pricing: { model: "per-cbm", ratePerCbm: 100, minCbm: 1, maxCbm: 15 } })]);
  const r = estimate(t, { ...q, service: "ocean-lcl", volumeCbm: 0.4 });
  assert.ok(r.kind === "estimate" && r.total === 100 && /CFT/.test(r.basis));
});
test("same country → quote", () => assert.equal(findLane(table([lane({})]), { ...q, destination: "canada" }, true).hasOwnProperty("kind"), true));
test("fromPrice null without approved lane", () => assert.equal(fromPrice(table([]), "canada", "india", "air"), null));
test("validateTable catches bad dates", () => assert.ok(validateTable(table([lane({ validFrom: "2027-01-01" })])).length > 0));
