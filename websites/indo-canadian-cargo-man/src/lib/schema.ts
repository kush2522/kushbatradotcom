import type { Faq } from "../data/types";
export const faqSchema = (items: Faq[]) => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
export const serviceSchema = (name: string, description: string, areas: string[]) => ({ "@context": "https://schema.org", "@type": "Service", name, description, provider: { "@type": "Organization", name: "Indo Canadian Cargo Man" }, areaServed: areas.map((a) => ({ "@type": "Country", name: a })) });
