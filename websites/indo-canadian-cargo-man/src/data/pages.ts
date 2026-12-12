// Copy for the static pages (home, hubs, utility, legal). Owner: content writer.
// Honesty: no prices, transit times, duty rates, addresses, phones or emails in this file. Office and contact
// details come from src/data/offices.ts; prices come from the rate tables. Capability copy describes what we
// arrange and coordinate through our carrier and partner network.
import type { Seo } from "./types";

export type PageSection = {
  id: string;
  eyebrow?: string;
  h2: string;
  body: string[];
  bullets?: string[];
};

export type PageCopy = {
  seo: Seo;
  h1: string;
  lede: string;
  sections: PageSection[];
};

export type PageId =
  | "home"
  | "about"
  | "services"
  | "countries"
  | "pricingCalculator"
  | "offices"
  | "insights"
  | "quote"
  | "quoteRelocation"
  | "quoteCourier"
  | "quoteFreight"
  | "contact"
  | "privacy"
  | "notFound";

export type Pages = Record<PageId, PageCopy>;

const INDICATIVE_NOTE =
  "Every price on this site is indicative. Final charges are subject to confirmation once the shipment details are checked.";

export const PAGES: Pages = {
  home: {
    seo: {
      title: "Global Relocation & Freight | Indo Canadian Cargo Man",
      description:
        "Relocation, air and ocean freight, courier and e-commerce logistics across Canada, the USA, India and Dubai. Check indicative pricing or request a quote.",
    },
    h1: "One Partner. Every Shipment. Across Every Border.",
    lede:
      "Relocation, air and ocean freight, road transport, courier and e-commerce logistics between Canada, the USA, India and Dubai, coordinated by one team through our carrier and partner network.",
    sections: [
      {
        id: "why-one-partner",
        eyebrow: "Why one partner",
        h2: "One contact for every mode and every border",
        body: [
          "Most international shipments involve several companies: a packer, a trucker, an airline or shipping line, customs brokers on both sides and a delivery agent. When each one works separately, you end up chasing updates and paperwork between them.",
          "We take that job on. One team plans the shipment, books the carriers, checks the documents and coordinates clearance at both ends, whether you are sending a parcel, moving a household or shipping a container of stock.",
        ],
        bullets: [
          "One quote that shows each part of the journey as a separate line",
          "One point of contact from booking to delivery",
          "Courier, air, ocean and road compared for each shipment, not one mode pushed for everything",
          "Four markets on one network: Canada, the USA, India and Dubai (UAE)",
        ],
      },
      {
        id: "services",
        eyebrow: "What we move",
        h2: "Seven services for people and businesses",
        body: [
          "Families and NRIs use us for international moves, personal effects and parcels home. Businesses use us for air, sea and road freight, e-commerce consolidation and commercial cargo. Every service runs on the same twelve directional routes.",
        ],
      },
      {
        id: "how-it-works",
        eyebrow: "How it works",
        h2: "From quote to delivery in four steps",
        body: [
          "The steps are the same for a parcel or a full container. Only the detail changes.",
        ],
        bullets: [
          "Quote: tell us what you are sending, from where and to where. Use the calculator for an indicative price, or send a quote form for a confirmed one.",
          "Survey and book: for moves and larger freight we confirm the volume by survey or from your packing list, then book the carriers and agree the dates.",
          "Move: goods are packed, collected and shipped by the agreed mode, with the export and import documents prepared and checked.",
          "Deliver: the shipment is cleared at destination with our broker partners and delivered to the address you gave us.",
        ],
      },
      {
        id: "transparent-pricing",
        eyebrow: "Transparent pricing",
        h2: "How your price is worked out",
        body: [
          "International shipping is priced on weight or space, whichever is greater. Courier uses weight slabs or per-box rates. Air freight uses chargeable weight: the greater of the actual weight and the volumetric weight (length × width × height in cm ÷ 6,000, the most common air divisor). Sea freight is charged per cubic metre for shared containers, or per 20ft or 40ft container for full loads.",
          "Our calculator applies the same rules to your dimensions and shows each charge, surcharge and validity date separately. Where no approved rate exists for your route, it asks for a quote instead of guessing. " +
            INDICATIVE_NOTE,
        ],
      },
      {
        id: "markets",
        eyebrow: "Four markets",
        h2: "Canada, the USA, India and Dubai, in both directions",
        body: [
          "Each market has a country page with its services and customs authority, and each pair of countries has a page for both directions, because the rules, documents and prices change with the direction of travel.",
        ],
      },
    ],
  },

  about: {
    seo: {
      title: "About Us | Indo Canadian Cargo Man",
      description:
        "Who we are, the four markets we serve and how we coordinate relocation, freight and courier shipments between Canada, the USA, India and Dubai.",
    },
    h1: "About Indo Canadian Cargo Man",
    lede:
      "Indo Canadian Cargo Man is a logistics and trade advisory brand led by Ish Chowdhry, an Indian-born Canadian logistics and trade specialist. We coordinate relocation, freight and courier shipments across India, Canada, the UAE and the USA.",
    sections: [
      {
        id: "positioning",
        eyebrow: "What we do",
        h2: "One partner for shipments that cross borders",
        body: [
          "We plan and coordinate international shipments for individuals, families, NRIs, corporate mobility teams, e-commerce sellers and commercial shippers. Instead of owning every truck, plane and warehouse, we choose the right carriers and partners for each shipment and manage the job from quote to delivery.",
          "That approach lets us compare courier, air, sea and road for each shipment, and stay accountable for the whole journey rather than one leg of it.",
        ],
      },
      {
        id: "markets",
        eyebrow: "Where we work",
        h2: "Four markets, twelve directional routes",
        body: [
          "We work across four markets, and treat each direction between them as its own route, because the customs rules, documents and typical shipments change with the direction of travel.",
        ],
        bullets: [
          "Canada: cross-border trucking to the USA, courier and cargo to India, and moves to and from Dubai",
          "India: family parcels, student boxes, export cargo, e-commerce and NRI moves home",
          "Dubai and the UAE: household moves for expatriates and door-to-door cargo to India",
          "USA: courier and cargo on the India–USA corridor, road freight to Canada and moves to Dubai",
        ],
      },
      {
        id: "network",
        eyebrow: "How the network works",
        h2: "We coordinate. Our partners carry.",
        body: [
          "Every shipment is handled by a coordinator who works with selected partners at each stage: packing crews, trucking companies, airlines and shipping lines, warehouses and customs brokers in the origin and destination countries.",
          "The coordinator books each partner, checks the documents before goods move, and keeps you updated until delivery. Our office pages say clearly which locations are our own offices and which are partner locations.",
        ],
        bullets: [
          "Origin: survey, packing, collection and export documents",
          "Main leg: courier, air, sea or road, booked with carrier partners",
          "Destination: import clearance with broker partners, then delivery",
          "Throughout: one point of contact and one quote that lists each charge",
        ],
      },
      {
        id: "how-we-work",
        eyebrow: "How we work",
        h2: "Plain prices and official sources",
        body: [
          "We show how prices are calculated, label every price as indicative until confirmed, and point to the official customs authority in each country rather than paraphrasing rules that change. If we cannot price a shipment from approved rates, we say so and quote it by hand.",
        ],
      },
    ],
  },

  services: {
    seo: {
      title: "Logistics & Relocation Services | Indo Canadian Cargo Man",
      description:
        "Seven services, one partner: relocation, air freight, ocean freight, road, courier, e-commerce logistics and commercial cargo across four markets. Compare them.",
    },
    h1: "Relocation, Freight & Logistics Services",
    lede:
      "Seven services cover everything from a single envelope to a full container, on every route between Canada, the USA, India and Dubai. Choose by what you are sending, or ask us to recommend the mode.",
    sections: [
      {
        id: "choose",
        eyebrow: "Which service do I need?",
        h2: "Choose by what you are sending",
        body: [
          "The right service depends on size, urgency and who is shipping. This is the short version.",
        ],
        bullets: [
          "Documents and parcels: International Courier",
          "A home, a few rooms or personal effects: International Relocation",
          "Urgent cargo too big for courier: Air Freight",
          "Large or heavy volumes that can wait: Ocean Freight (LCL or FCL)",
          "Pallets and truckloads between Canada and the USA: Road Transportation",
          "Recurring orders and stock for online sellers: E-commerce Logistics",
          "Business imports, exports and project cargo: Commercial Cargo",
        ],
      },
      {
        id: "how-priced",
        eyebrow: "Pricing",
        h2: "How each service is priced",
        body: [
          "Courier is priced per kg in weight slabs or per box. Air freight is priced per chargeable kg. Ocean freight is priced per cubic metre (LCL) or per container (FCL). Road freight is priced per pallet or per truckload. Relocation is priced on surveyed volume. " +
            INDICATIVE_NOTE,
        ],
      },
      {
        id: "one-quote",
        eyebrow: "One quote",
        h2: "Not sure? Send one form",
        body: [
          "Many shipments use more than one service, such as household goods by sea with essentials by air. Describe what you are sending and we will recommend the combination and quote each part.",
        ],
      },
    ],
  },

  countries: {
    seo: {
      title: "Countries & Shipping Routes | Indo Canadian Cargo Man",
      description:
        "Four markets, twelve directional routes. Choose where you are shipping from and to for services, customs guidance, indicative pricing and a quote request.",
    },
    h1: "Countries & Destinations",
    lede:
      "We work between four markets: Canada, the USA, India and Dubai (UAE). Choose the country you are shipping from, then the destination, to see the services, customs guidance and pricing for that route.",
    sections: [
      {
        id: "routes",
        eyebrow: "Twelve routes",
        h2: "Every direction has its own page",
        body: [
          "Canada to India is not the same shipment as India to Canada. The destination's customs rules, the documents and the typical cargo all change with direction, so each of the twelve routes has a separate page with its own guidance and calculator.",
        ],
      },
      {
        id: "customs",
        eyebrow: "Customs guidance",
        h2: "Official sources for each country",
        body: [
          "Import rules are set by each country's customs authority: the Canada Border Services Agency, U.S. Customs and Border Protection, India's Central Board of Indirect Taxes and Customs, and Dubai Customs. Our pages give general guidance and link to the official source, which has the final word.",
        ],
      },
      {
        id: "pricing",
        eyebrow: "Pricing",
        h2: "Indicative prices in four currencies",
        body: [
          "The calculator shows indicative prices in CAD, USD, INR or AED for routes with approved rates, and asks for a quote where none exist. " +
            INDICATIVE_NOTE,
        ],
      },
    ],
  },

  pricingCalculator: {
    seo: {
      title: "Shipping Cost Calculator | Indo Canadian Cargo Man",
      description:
        "Estimate courier, air, sea, pallet and container costs between Canada, the USA, India and Dubai in CAD, USD, INR or AED. Indicative only; confirm with a quote.",
    },
    h1: "Shipping Cost Calculator",
    lede:
      "Choose a route and a service, enter the weight or dimensions, and see an indicative price with each charge listed. Indicative Prices – Final Charges Subject to Confirmation.",
    sections: [
      {
        id: "how-it-works",
        eyebrow: "How it works",
        h2: "What the calculator does",
        body: [
          "The calculator applies the approved rate table for your route and service. It works out the chargeable quantity, applies the rate, adds any surcharges and shows the currency and the date the rate is valid until.",
          "If there is no approved, in-date rate for your route, or the shipment needs a manual check (very heavy, oversized or restricted goods), it asks for a quote instead of showing a number.",
        ],
      },
      {
        id: "chargeable-weight",
        eyebrow: "Air and courier",
        h2: "Chargeable weight: weight or size, whichever is greater",
        body: [
          "Air freight and courier charge on the greater of the actual weight and the volumetric weight. For air freight, volumetric weight in kg is length × width × height in centimetres divided by 6,000, the most common divisor (some carriers use another). A 60 × 50 × 40 cm carton therefore has a volumetric weight of 20 kg, even if it weighs less.",
        ],
      },
      {
        id: "cbm",
        eyebrow: "Sea freight and moves",
        h2: "CBM and CFT",
        body: [
          "Sea freight and relocation are priced by volume. CBM (cubic metres) is length × width × height in metres, so a 1.2 × 1.0 × 1.5 m pallet is 1.8 CBM. One CBM is about 35.3 cubic feet (CFT). You can enter dimensions in either unit.",
        ],
      },
      {
        id: "containers-pallets",
        eyebrow: "Full loads",
        h2: "Containers and pallets",
        body: [
          "Full container loads are priced per container: 20ft, 40ft or 40ft high cube, where a 40ft holds roughly twice the volume of a 20ft. Road freight between Canada and the USA is priced per pallet (LTL) or per full truckload (FTL).",
        ],
      },
      {
        id: "surcharges",
        eyebrow: "Surcharges and validity",
        h2: "Why prices change and expire",
        body: [
          "Fuel, peak-season and remote-area surcharges move with carrier costs, so they are shown as separate lines. Every rate has a validity date. Once it passes, that rate stops appearing and the calculator asks for a quote. " +
            INDICATIVE_NOTE,
        ],
      },
    ],
  },

  offices: {
    seo: {
      title: "Office Locations & Hours | Indo Canadian Cargo Man",
      description:
        "Find our offices in Canada, the USA, India and Dubai with hours, local time zones, maps and directions. Partners are listed separately from our own offices.",
    },
    h1: "Office Locations",
    lede:
      "Find our location in each of the four markets, with opening hours, the local time now, a map and directions. Partner locations are listed separately from our own offices.",
    sections: [
      {
        id: "offices-and-partners",
        eyebrow: "Offices and partners",
        h2: "Our offices and partner locations",
        body: [
          "Each location page shows whether it is one of our own offices or a partner location, so you know who you are dealing with. Where details are still being confirmed, the page says so and lists the city only.",
        ],
      },
      {
        id: "time-zones",
        eyebrow: "Time zones",
        h2: "Four markets, four time zones",
        body: [
          "Our markets span Eastern North America, India and the Gulf, so each office page shows its local time and hours. For a price, the quote forms are the quickest route at any hour.",
        ],
      },
    ],
  },

  insights: {
    seo: {
      title: "Shipping & Relocation Insights | Indo Canadian Cargo Man",
      description:
        "Practical guides to international shipping and relocation between Canada, the USA, India and Dubai: customs, pricing, documents and planning your move.",
    },
    h1: "Industry Insights",
    lede:
      "Practical guides to shipping and moving between Canada, the USA, India and Dubai: how prices are calculated, what customs expects and how to plan a move.",
    sections: [
      {
        id: "approach",
        eyebrow: "How we write",
        h2: "Guidance you can check",
        body: [
          "Customs rules and allowances change, so our guides explain how the process works and link to the official source for the current figures. Each guide shows when it was last reviewed.",
        ],
      },
    ],
  },

  quote: {
    seo: {
      title: "Get a Shipping or Moving Quote | Indo Canadian Cargo Man",
      description:
        "Request a quote for an international move, a courier shipment or commercial freight between Canada, the USA, India and Dubai. Choose your form to begin.",
    },
    h1: "Get a Free Shipping Quote",
    lede:
      "Choose the form that matches your shipment. Each one asks only for the details needed to price it, and our team replies with a confirmed quote.",
    sections: [
      {
        id: "choose-form",
        eyebrow: "Choose a form",
        h2: "Which quote form should I use?",
        body: ["Pick the one closest to your shipment. If it is a mix, choose the largest part and describe the rest."],
        bullets: [
          "Relocation: moving a home, a few rooms or personal effects, for individuals, families and corporate moves",
          "Courier: documents, parcels and boxes",
          "Freight: air, ocean, road, e-commerce or commercial cargo for businesses",
        ],
      },
      {
        id: "have-ready",
        eyebrow: "Before you start",
        h2: "What to have ready",
        body: ["A more complete request gets a more accurate quote first time."],
        bullets: [
          "Origin and destination cities",
          "What you are sending, and its approximate value",
          "Weight and dimensions, CBM, pallet count or home size",
          "When the goods are ready and when they need to arrive",
        ],
      },
      {
        id: "what-next",
        eyebrow: "What happens next",
        h2: "After you send your request",
        body: [
          "Our team reviews the details and may ask a few questions. For moves and larger freight we confirm the volume by survey or from your packing list. You then receive a written quote that lists each charge and the date it is valid until.",
        ],
      },
    ],
  },

  quoteRelocation: {
    seo: {
      title: "Request a Relocation Quote | Indo Canadian Cargo Man",
      description:
        "Tell us about your international move: origin, destination, home size, contents and dates. Our team reviews the details and replies with a confirmed quote.",
    },
    h1: "Request a Relocation Quote",
    lede:
      "Tell us where you are moving from and to, the size of your home and your dates. We reply with the next steps, usually a survey, and a confirmed quote.",
    sections: [
      {
        id: "tips",
        eyebrow: "Tips",
        h2: "Help us quote accurately",
        body: ["The volume of your goods drives the price, so the more detail you share, the closer the first quote will be."],
        bullets: [
          "List large items such as beds, sofas, wardrobes and appliances",
          "Say whether you need packing, unpacking or storage",
          "Mention any items that need special care, such as artwork or pianos",
          "For a corporate move, include the company name and any allowance",
        ],
      },
    ],
  },

  quoteCourier: {
    seo: {
      title: "Request a Courier Quote | Indo Canadian Cargo Man",
      description:
        "Tell us about your courier or small-package shipment: origin, destination, contents, weight and box sizes. Our team replies with a confirmed quote.",
    },
    h1: "Request a Courier Quote",
    lede:
      "Tell us what you are sending, the weight and box sizes, and where it is going. Our team replies with a confirmed quote.",
    sections: [
      {
        id: "tips",
        eyebrow: "Tips",
        h2: "Help us quote accurately",
        body: ["Courier prices depend on weight and box size, so measure before you send the form."],
        bullets: [
          "Weigh each box and measure its length, width and height",
          "List the contents and their value for the customs declaration",
          "Check that nothing is prohibited at the destination",
          "Use the smallest box that protects the contents",
        ],
      },
    ],
  },

  quoteFreight: {
    seo: {
      title: "Request a Freight Quote | Indo Canadian Cargo Man",
      description:
        "Tell us about your air, ocean, road or commercial freight: origin, destination, cargo type, weight or volume. Our team replies with a confirmed quote.",
    },
    h1: "Request a Freight Quote",
    lede:
      "Tell us about the cargo, the route and your dates. We compare the modes and reply with a confirmed quote.",
    sections: [
      {
        id: "tips",
        eyebrow: "Tips",
        h2: "Help us quote accurately",
        body: ["Freight is priced on weight, volume and mode, and the trade terms decide which costs are included."],
        bullets: [
          "Number of pieces or pallets, with dimensions and weight",
          "Commodity description, and the HS code if you know it",
          "Incoterms in your contract, such as FOB, CIF or DDP",
          "Ready date, and whether you need door-to-door or port-to-port",
        ],
      },
    ],
  },

  contact: {
    seo: {
      title: "Contact Us | Indo Canadian Cargo Man",
      description:
        "Reach Indo Canadian Cargo Man by phone, WhatsApp or email, or visit an office in Canada, the USA, India or Dubai. Need a price? Request a quote online.",
    },
    h1: "Contact Us",
    lede:
      "For a price, use a quote form: it gives our team everything needed to reply with a confirmed quote. For anything else, reach us through the channels below or the office in your market.",
    sections: [
      {
        id: "quote-or-contact",
        eyebrow: "Quote or question?",
        h2: "The fastest way to reach the right person",
        body: [
          "Quote requests go straight to the team that prices shipments. Questions about an existing shipment, partnerships or anything else can go through the contact channels listed on this page.",
        ],
      },
      {
        id: "offices",
        eyebrow: "Offices",
        h2: "Offices in four markets",
        body: [
          "Each office page lists its hours and local time zone, so you know when someone is available in Canada, the USA, India or Dubai.",
        ],
      },
    ],
  },

  privacy: {
    seo: {
      title: "Privacy Policy | Indo Canadian Cargo Man",
      description:
        "How this site handles your information: no tracking cookies, quote details used only to reply to you, and demo form data kept locally in your own browser.",
    },
    h1: "Privacy Policy",
    lede:
      "This site sets no tracking cookies. The details you enter in a quote form are used only to reply to your request. In this demo version, form and calculator data is stored only in your own browser.",
    sections: [
      {
        id: "cookies",
        eyebrow: "Cookies",
        h2: "No tracking cookies",
        body: [
          "This site does not set advertising or analytics cookies, and does not track you across other websites.",
          "Office pages embed Google Maps. When a map loads, Google may set its own cookies and receive your IP address under Google's privacy policy.",
        ],
      },
      {
        id: "quote-details",
        eyebrow: "Quote requests",
        h2: "How your quote details are used",
        body: [
          "When you send a quote request, we use your name, contact details and shipment details only to reply to that request and prepare your quote. We do not sell them or use them for unrelated marketing.",
          "If you choose to send your request by WhatsApp or email, it is delivered through that service and handled under its own privacy terms.",
        ],
      },
      {
        id: "demo-storage",
        eyebrow: "This demo",
        h2: "Data stays in your browser",
        body: [
          "In this demo version, forms, calculator inputs and the rate editor save data in your browser's local storage on your own device. Nothing is sent to a database. You can delete it at any time by clearing this site's data in your browser settings.",
        ],
      },
      {
        id: "hosting",
        eyebrow: "Hosting",
        h2: "Server logs",
        body: [
          "Like most websites, the hosting provider may keep standard server logs, such as IP address, browser type and pages requested, to keep the site secure and running.",
        ],
      },
      {
        id: "your-rights",
        eyebrow: "Your choices",
        h2: "Questions and requests",
        body: [
          "To ask what information we hold about you, or to have it corrected or deleted, use the contact page.",
          "This policy is a draft prepared for client legal review before the site is published, and will be updated to match the final data flows.",
        ],
      },
    ],
  },

  notFound: {
    seo: {
      title: "Page Not Found | Indo Canadian Cargo Man",
      description:
        "The page you were looking for has moved or does not exist. Find services, country routes, the shipping calculator or a quote form from the links below.",
    },
    h1: "Page not found",
    lede:
      "The page you were looking for has moved or does not exist. These links will get you back on route.",
    sections: [
      {
        id: "next",
        h2: "Where to next",
        body: ["Most visitors are looking for one of these."],
        bullets: [
          "Services: relocation, air, ocean, road, courier, e-commerce and commercial cargo",
          "Countries and routes: Canada, the USA, India and Dubai",
          "Shipping cost calculator",
          "Get a quote",
        ],
      },
    ],
  },
};
