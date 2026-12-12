// Country hub copy (4 markets). Owner: content writer. Contract: src/data/types.ts (Country).
// Hubs carry market-level copy only. Lane rules, lane FAQs and documents live on the route pages
// (cannibalisation guard, forge/seo-plan.md §5). Customs copy is general guidance with official links only.
// Customs authority URLs checked 2026-12-12: CBSA and CBP loaded; cbic.gov.in and dubaicustoms.gov.ae
// confirmed as the official domains (CBIC serves an incomplete TLS chain to some clients; Dubai Customs timed out
// from the checking network).
import type { Country } from "./types";

export const COUNTRIES: Country[] = [
  {
    id: "canada",
    slug: "canada",
    name: "Canada",
    short: "Canada",
    currency: "CAD",
    timeZone: "America/Toronto",
    customsAuthority: {
      name: "Canada Border Services Agency (CBSA)",
      url: "https://www.cbsa-asfc.gc.ca/",
    },
    seo: {
      title: "International Shipping in Canada | Indo Canadian Cargo Man",
      description:
        "Shipping, freight and relocation to and from Canada: routes to India, the USA and Dubai, CBSA import basics, Canada office details and a quote request.",
    },
    h1: "Canada: Shipping, Freight & Relocation",
    lede:
      "We coordinate shipping, freight and relocation between Canada and India, the USA and Dubai, with courier, air, ocean and cross-border road services. Choose a route below for the services on that lane, customs guidance and a quote.",
    highlights: [
      "Six directional routes: Canada to India, the USA and Dubai, and back again",
      "Cross-border LTL and full-truckload trucking between Canada and the USA",
      "Household moves for newcomers, returning residents and corporate transferees",
      "Courier and cargo for families and students on the Canada–India corridor",
      "Indicative pricing in Canadian dollars where approved rates exist",
      "Import rules set by the Canada Border Services Agency, linked from every route",
    ],
    faqs: [
      {
        q: "What can I ship from Canada?",
        a: "Documents, parcels, personal effects, household goods and commercial cargo, by courier, air, sea or road depending on the destination. Each route page lists the services available on that lane.",
      },
      {
        q: "Who sets the rules for goods coming into Canada?",
        a: "The Canada Border Services Agency (CBSA) administers import rules, duties and taxes at the border. Its website has guidance for settlers, returning residents and commercial importers. Our customs content is general guidance only.",
      },
      {
        q: "I am moving to Canada. How do I bring my household goods?",
        a: "Newcomers usually declare their goods to CBSA on arrival, including a list of goods that will follow later. CBSA publishes the current settler process and forms. We coordinate the packing, shipping and paperwork for the move.",
      },
      {
        q: "Do you ship between Canada and the USA by road?",
        a: "Yes. We arrange cross-border trucking for pallets and full truckloads, and road moves for households, through our carrier network.",
      },
      {
        q: "Can I see prices in Canadian dollars?",
        a: "Yes. The calculator shows indicative prices in CAD, USD, INR or AED where approved rates exist. Final charges are subject to confirmation.",
      },
    ],
  },
  {
    id: "usa",
    slug: "usa",
    name: "United States",
    short: "USA",
    currency: "USD",
    timeZone: "America/New_York",
    customsAuthority: {
      name: "U.S. Customs and Border Protection (CBP)",
      url: "https://www.cbp.gov/",
    },
    seo: {
      title: "International Shipping in the USA | Indo Canadian Cargo Man",
      description:
        "Shipping, freight and relocation to and from the USA: routes to Canada, India and Dubai, US customs basics, US office details and a quote request.",
    },
    h1: "USA: Shipping, Freight & Relocation",
    lede:
      "We coordinate shipping, freight and relocation between the USA and Canada, India and Dubai, from courier parcels to full containers and cross-border trucks. Choose a route below for the services on that lane, customs guidance and a quote.",
    highlights: [
      "Six directional routes: the USA to Canada, India and Dubai, and back again",
      "Cross-border trucking between the USA and Canada for pallets and full loads",
      "Relocation for families and employees moving to Dubai, India or Canada",
      "Courier, cargo and e-commerce shipments on the India–USA corridor",
      "Indicative pricing in US dollars where approved rates exist",
      "Import rules set by U.S. Customs and Border Protection, linked from every route",
    ],
    faqs: [
      {
        q: "What can I ship from the USA?",
        a: "Documents, parcels, personal effects, household goods and commercial cargo, by courier, air, sea or road depending on the destination. Each route page lists the services available on that lane.",
      },
      {
        q: "Who sets the rules for goods coming into the USA?",
        a: "U.S. Customs and Border Protection (CBP) administers import rules, duties and admissibility. Its website covers returning residents, household goods and commercial imports. Our customs content is general guidance only.",
      },
      {
        q: "I am moving back to the USA. What do I need for my household goods?",
        a: "Returning residents and new arrivals usually declare household goods and personal effects to CBP, which publishes the current forms and rules for unaccompanied shipments. We coordinate the packing, shipping and documents.",
      },
      {
        q: "Do you help online sellers shipping into the USA?",
        a: "Yes. Our e-commerce logistics service consolidates stock and orders, for example from India, and moves them into the USA for dispatch.",
      },
      {
        q: "Can I see prices in US dollars?",
        a: "Yes. The calculator shows indicative prices in USD, CAD, INR or AED where approved rates exist. Final charges are subject to confirmation.",
      },
    ],
  },
  {
    id: "india",
    slug: "india",
    name: "India",
    short: "India",
    currency: "INR",
    timeZone: "Asia/Kolkata",
    customsAuthority: {
      name: "Central Board of Indirect Taxes and Customs (CBIC)",
      url: "https://www.cbic.gov.in/",
    },
    seo: {
      title: "International Cargo Services India | Indo Canadian Cargo Man",
      description:
        "International cargo, courier and relocation to and from India: routes to Canada, the USA and Dubai, Indian customs and TR basics, office and quotes.",
    },
    h1: "India: Shipping, Cargo & Relocation",
    lede:
      "We coordinate international cargo, courier and relocation between India and Canada, the USA and Dubai, for families, NRIs, students and businesses. Choose a route below for the services on that lane, customs guidance and a quote.",
    highlights: [
      "Six directional routes: India to Canada, the USA and Dubai, and back again",
      "Courier and cargo for family parcels, student boxes and gifts",
      "Household moves for NRIs returning to India under Transfer of Residence",
      "Export cargo and e-commerce shipments for Indian sellers and manufacturers",
      "Indicative pricing in Indian rupees where approved rates exist",
      "Import rules set by the Central Board of Indirect Taxes and Customs, linked from every route",
    ],
    faqs: [
      {
        q: "What can I ship from India?",
        a: "Documents, parcels, personal effects, household goods, e-commerce orders and commercial cargo, by courier, air or sea depending on the destination. Each route page lists the services on that lane.",
      },
      {
        q: "Who sets the rules for goods coming into India?",
        a: "The Central Board of Indirect Taxes and Customs (CBIC) administers Indian customs, including the Baggage Rules that cover personal and household goods. Our customs content is general guidance only, so check the current CBIC text.",
      },
      {
        q: "What is Transfer of Residence (TR)?",
        a: "Transfer of Residence is the customs treatment for people moving back to India with their used household goods and personal effects. Eligibility, allowances and duty are set in the Baggage Rules published by CBIC. Our Insights guide explains the process and links the official text.",
      },
      {
        q: "Do I need ID to send a courier shipment from or to India?",
        a: "International shipments involving India commonly need identification for the sender or recipient and a declaration of contents and value. We confirm the current requirements before collection.",
      },
      {
        q: "Can I see prices in Indian rupees?",
        a: "Yes. The calculator shows indicative prices in INR, CAD, USD or AED where approved rates exist. Final charges are subject to confirmation.",
      },
    ],
  },
  {
    id: "dubai",
    slug: "dubai",
    name: "Dubai (UAE)",
    short: "Dubai",
    currency: "AED",
    timeZone: "Asia/Dubai",
    customsAuthority: {
      name: "Dubai Customs",
      url: "https://www.dubaicustoms.gov.ae/",
    },
    seo: {
      title: "Dubai & UAE International Shipping | Indo Canadian Cargo Man",
      description:
        "Shipping, cargo and relocation to and from Dubai and the UAE: routes to Canada, the USA and India, UAE customs basics, Dubai office details and quotes.",
    },
    h1: "Dubai & UAE: Shipping, Cargo & Relocation",
    lede:
      "We coordinate shipping, cargo and relocation between Dubai and Canada, the USA and India, for expatriate families, returning residents and businesses. Choose a route below for the services on that lane, customs guidance and a quote.",
    highlights: [
      "Six directional routes: Dubai to Canada, the USA and India, and back again",
      "Household moves for families relocating to or from the UAE",
      "Door-to-door cargo and courier on the Dubai–India corridor",
      "Commercial cargo for traders importing into and exporting from the UAE",
      "Indicative pricing in UAE dirhams where approved rates exist",
      "Import rules set by Dubai Customs, linked from every route",
    ],
    faqs: [
      {
        q: "What can I ship from Dubai?",
        a: "Documents, parcels, personal effects, household goods and commercial cargo, by courier, air or sea depending on the destination. Each route page lists the services available on that lane.",
      },
      {
        q: "Who sets the rules for goods coming into Dubai?",
        a: "Dubai Customs administers imports into Dubai, including personal effects and commercial goods. Its website publishes current procedures and restricted items. Our customs content is general guidance only.",
      },
      {
        q: "I am moving to Dubai. Can I bring my used household goods?",
        a: "Used household goods and personal effects can generally be imported by people taking up residence, subject to Dubai Customs procedures and documents. Check the current requirements with Dubai Customs. We coordinate the packing, shipping and paperwork.",
      },
      {
        q: "Do you ship from Dubai to India door to door?",
        a: "Yes. Door-to-door cargo, courier and household goods shipments from Dubai to India are coordinated through our partner network. See the Dubai to India route for details.",
      },
      {
        q: "Can I see prices in UAE dirhams?",
        a: "Yes. The calculator shows indicative prices in AED, CAD, USD or INR where approved rates exist. Final charges are subject to confirmation.",
      },
    ],
  },
];
