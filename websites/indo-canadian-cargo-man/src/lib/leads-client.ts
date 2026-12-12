// Quote/lead submission for the static demo.
// Production: POST to the CRM / lead-management webhook (HubSpot, Zoho, or a serverless endpoint) and route
// by form type and country. Demo: store in the browser's "lead inbox" (Rate admin → Leads) and offer WhatsApp/email.
import { saveLead, type Lead } from "./rate-store";
import { BUSINESS } from "../data/business";

export function submitLead(form: string, route: string, data: Record<string, string>, estimate?: string): { lead: Lead; next: string } {
  const lead = saveLead({ form, route, data, estimate });
  const lines = [`Quote request ${lead.id} (${form})`, `Route: ${route}`, ...Object.entries(data).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`), estimate ? `Estimate shown: ${estimate}` : ""].filter(Boolean).join("\n");
  const wa = BUSINESS.whatsapp ? `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(lines)}` : "";
  const mail = BUSINESS.email ? `mailto:${BUSINESS.email}?subject=${encodeURIComponent(`Quote request ${lead.id}`)}&body=${encodeURIComponent(lines)}` : "";
  (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({ event: "generate_lead", form, route });
  const next = wa || mail
    ? `Send it now: ${wa ? `<a href="${wa}">WhatsApp</a>` : ""}${wa && mail ? " or " : ""}${mail ? `<a href="${mail}">email</a>` : ""}.`
    : `On the live site this request goes straight to the team's CRM. In this demo it is saved to the <a href="${import.meta.env.BASE_URL.replace(/\/$/, "")}/admin/rates#leads">lead inbox</a>.`;
  return { lead, next };
}
