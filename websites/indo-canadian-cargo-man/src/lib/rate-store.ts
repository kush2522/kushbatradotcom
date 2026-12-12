// Where the browser gets its rate table.
// Demo: the admin panel saves an edited table to localStorage, so only that browser sees the changes.
// Production: replace load/save with the CMS or pricing API (the RateTable shape stays the same).
import approved from "../data/rates.json";
import sample from "../data/sample-rates.json";
import type { RateTable } from "./pricing";

const KEY = "iccm.rates.v1";
const SAMPLE_KEY = "iccm.sampleMode";
const LEADS_KEY = "iccm.leads.v1";

export const bundledApproved = approved as RateTable;
export const bundledSample = sample as RateTable;

export function loadTable(): RateTable {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as RateTable;
  } catch {
    /* ignore a corrupt local copy */
  }
  return bundledApproved;
}

export function saveTable(t: RateTable) {
  localStorage.setItem(KEY, JSON.stringify(t));
  window.dispatchEvent(new CustomEvent("rates-changed"));
}

export function resetTable() {
  localStorage.removeItem(KEY);
  window.dispatchEvent(new CustomEvent("rates-changed"));
}

export function hasLocalEdits() {
  return localStorage.getItem(KEY) != null;
}

/** Demo-only switch: merges the watermarked sample lanes in, so the calculator can be shown working. */
export function sampleMode(): boolean {
  return localStorage.getItem(SAMPLE_KEY) === "on";
}
export function setSampleMode(on: boolean) {
  if (on) localStorage.setItem(SAMPLE_KEY, "on");
  else localStorage.removeItem(SAMPLE_KEY);
  window.dispatchEvent(new CustomEvent("rates-changed"));
}

/** The table the calculator should use right now (approved lanes, plus sample lanes in sample mode). */
export function activeTable(): { table: RateTable; allowSample: boolean } {
  const t = loadTable();
  if (!sampleMode()) return { table: t, allowSample: false };
  const haveFx = Object.values(t.fx.perUsd).every((v) => v > 0);
  return {
    table: {
      ...t,
      fx: haveFx ? t.fx : bundledSample.fx,
      surcharges: t.surcharges.length ? t.surcharges : bundledSample.surcharges,
      lanes: [...t.lanes, ...bundledSample.lanes.filter((s) => !t.lanes.some((l) => l.id === s.id))],
    },
    allowSample: true,
  };
}

// ---- Demo lead inbox (stands in for the CRM webhook) ----
export type Lead = { id: string; at: string; form: string; route: string; data: Record<string, string>; estimate?: string };
export function saveLead(lead: Omit<Lead, "id" | "at">): Lead {
  const full: Lead = { id: Math.random().toString(36).slice(2, 10).toUpperCase(), at: new Date().toISOString(), ...lead };
  const all = loadLeads();
  all.unshift(full);
  localStorage.setItem(LEADS_KEY, JSON.stringify(all.slice(0, 200)));
  return full;
}
export function loadLeads(): Lead[] {
  try {
    return JSON.parse(localStorage.getItem(LEADS_KEY) ?? "[]") as Lead[];
  } catch {
    return [];
  }
}
export function clearLeads() {
  localStorage.removeItem(LEADS_KEY);
}
