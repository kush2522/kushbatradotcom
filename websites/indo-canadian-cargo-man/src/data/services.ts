// Service page copy (7 verticals). Owner: content writer. Contract: src/data/types.ts (Service).
// Honesty: no prices, transit times, duty rates or contact details here. Capability copy describes what we
// arrange and coordinate through our carrier and partner network. Every price mention is indicative.
import type { Service } from "./types";

const INDICATIVE =
  "All prices shown on this site are indicative. Final charges are subject to confirmation once the shipment details are checked.";

export const SERVICES: Service[] = [
  // 1. International relocation
  {
    slug: "international-relocation",
    name: "International Relocation",
    vertical: "relocation",
    calculatorServices: ["relocation", "ocean-lcl", "ocean-fcl", "air"],
    seo: {
      title: "International Relocation & Moving | Indo Canadian Cargo Man",
      description:
        "Door-to-door international moves for families, NRIs and corporate transferees between Canada, the USA, India and Dubai: packing, freight, customs and delivery.",
    },
    h1: "International Relocation & Moving",
    lede:
      "We plan and coordinate international moves between Canada, the USA, India and Dubai, from packing at your old home to delivery at the new one. One team manages the survey, packing, freight, customs paperwork and final delivery through our carrier and partner network.",
    offerings: [
      {
        name: "Household relocation",
        detail:
          "Full home moves for families and individuals: furniture, kitchenware, books, clothing and personal items, packed, shipped and delivered as one consignment.",
      },
      {
        name: "Corporate employee relocation",
        detail:
          "Moves for transferring employees, coordinated with HR and mobility teams: one point of contact, agreed allowances, and a clear record of what was shipped and when.",
      },
      {
        name: "Full-load and part-load moves",
        detail:
          "A dedicated container when you have a full home, or a part-load when you have a few rooms. You pay for the space your goods actually use.",
      },
      {
        name: "Personal effects shipping",
        detail:
          "Smaller moves of boxes, suitcases and personal belongings for students, professionals and returning residents, by air or sea.",
      },
      {
        name: "Packing and unpacking",
        detail:
          "Export-grade packing at origin with an itemised inventory, and unpacking and debris removal at destination when you want it.",
      },
      {
        name: "Door-to-door international moving",
        detail:
          "One booking covers collection, export clearance, international freight, import clearance support and delivery to your new address.",
      },
      {
        name: "Shared container and groupage",
        detail:
          "Your goods travel in a shared container with other moves on the same lane, so smaller households pay by volume instead of for a whole container.",
      },
    ],
    howItWorks: [
      {
        step: "Tell us about the move",
        detail:
          "Send the origin, destination, home size and preferred dates through the relocation quote form. We reply with the next steps and any questions.",
      },
      {
        step: "Survey and plan",
        detail:
          "A video or in-home survey estimates the volume in cubic metres. We recommend sea, air or a mix, and confirm the quote in writing.",
      },
      {
        step: "Pack and collect",
        detail:
          "Partner crews pack, label and inventory your goods, then load them for export. You receive the inventory and shipping documents.",
      },
      {
        step: "Ship and clear",
        detail:
          "Your goods move by sea or air. We coordinate the paperwork for export and import clearance with the customs brokers on each side.",
      },
      {
        step: "Deliver and unpack",
        detail:
          "Goods are delivered to your new address, placed room by room, and unpacked if you booked that service.",
      },
    ],
    pricingFormat: "Per CBM or CFT for shared loads, per container for full loads",
    pricingExplainer:
      "Relocation is priced on volume, not weight. The survey measures your goods in cubic metres (CBM = length × width × height in metres; 1 CBM is about 35.3 cubic feet). Shared-container and part-load moves are charged per CBM. A full load is charged per container: a 20ft suits a smaller home, and a 40ft holds roughly twice the volume. Urgent items sent by air are priced per chargeable kg. Origin packing, destination delivery and any optional services such as storage or unpacking are listed as separate lines. " +
      INDICATIVE,
    idealFor: [
      "Families moving between Canada, the USA, India and the UAE",
      "NRIs returning to India with household goods",
      "Corporate HR and mobility teams relocating employees",
      "Students and professionals shipping personal effects",
    ],
    faqs: [
      {
        q: "How much does an international move cost?",
        a: "It depends on the volume of your goods, the route, sea or air, and the services you choose at each end. A survey gives the volume, and the calculator gives an indicative price per CBM or per container where approved rates exist. Final charges are confirmed in your written quote.",
      },
      {
        q: "Should I ship my household goods by sea or air?",
        a: "Sea suits most household moves because it is priced by volume and handles furniture well. Air suits a small number of boxes you need soon after arrival. Many moves combine both: most goods by sea, essentials by air.",
      },
      {
        q: "What is the difference between a full load and a shared container?",
        a: "A full load gives you a 20ft or 40ft container for your goods only. In a shared container (groupage) your goods travel with other consignments on the same lane, and you pay only for the cubic metres you use.",
      },
      {
        q: "Do you handle customs for my move?",
        a: "We coordinate the documents and work with customs brokers at origin and destination. The rules for used household goods differ by country. Check the official guidance from CBSA, U.S. Customs and Border Protection, CBIC or Dubai Customs, which we link on each country page.",
      },
      {
        q: "Can you move employees for our company?",
        a: "Yes. We coordinate employee moves with HR and mobility teams, including surveys, agreed allowances and a single point of contact. Use the relocation quote form and mention that it is a corporate move.",
      },
    ],
    quoteForm: "relocation",
  },

  // 2. Air freight
  {
    slug: "air-freight",
    name: "Air Freight",
    vertical: "air",
    calculatorServices: ["air"],
    seo: {
      title: "Air Freight Services | Indo Canadian Cargo Man",
      description:
        "Air cargo for time-sensitive personal and commercial shipments across Canada, the USA, India and Dubai. Chargeable weight explained, and indicative pricing.",
    },
    h1: "Air Freight Services",
    lede:
      "Air freight is the fastest way to move cargo that is too large for courier between Canada, the USA, India and Dubai. We book space with airline and forwarding partners, prepare the documents and arrange collection and delivery when you need door-to-door service.",
    offerings: [
      {
        name: "Commercial air freight",
        detail:
          "Cartons, pallets and crated goods for businesses, booked on airline capacity through our forwarding partners.",
      },
      {
        name: "Personal effects by air",
        detail:
          "Boxes and suitcases for people relocating who need their belongings soon after they land.",
      },
      {
        name: "Airport-to-airport",
        detail:
          "We book the flight and the air waybill. You or your broker handle delivery to the origin airport and collection at destination.",
      },
      {
        name: "Door-to-door air cargo",
        detail:
          "Collection from your address, export handling, the flight, import clearance support and delivery to the consignee.",
      },
      {
        name: "Express and priority cargo",
        detail:
          "Priority booking for urgent shipments such as spare parts, samples and time-critical documents in bulk.",
      },
      {
        name: "Import and export air cargo",
        detail:
          "Shipments in either direction on each lane, with the commercial invoice, packing list and air waybill prepared for clearance.",
      },
    ],
    howItWorks: [
      {
        step: "Share the shipment details",
        detail:
          "Send the number of pieces, dimensions, weight, contents and the origin and destination cities.",
      },
      {
        step: "Get the chargeable weight and quote",
        detail:
          "We calculate the chargeable weight, check routing options with airline partners and confirm the quote.",
      },
      {
        step: "Book and prepare documents",
        detail:
          "Space is booked, the air waybill is issued, and we check the invoice and packing list before cargo is handed over.",
      },
      {
        step: "Fly and clear",
        detail:
          "Cargo flies to the destination airport, where it is cleared through customs with your importer or our broker partner.",
      },
      {
        step: "Deliver",
        detail:
          "Cargo is released for collection or delivered to the consignee address on door-to-door bookings.",
      },
    ],
    pricingFormat: "Per chargeable kg",
    pricingExplainer:
      "Air freight is charged on chargeable weight: the greater of the actual weight and the volumetric weight. Volumetric weight in kg is length × width × height in centimetres divided by 6,000, the divisor most commonly used in air freight (some carriers use a different one). A light but bulky carton is therefore charged on its size. Rates usually fall as the chargeable weight rises through set weight breaks, a minimum charge applies, and fuel or security surcharges are shown as separate lines. " +
      INDICATIVE,
    idealFor: [
      "Businesses with urgent stock, samples or spare parts",
      "People relocating who need some belongings quickly",
      "Shipments too heavy or large for courier but too urgent for sea",
      "Importers and exporters on India, Canada, USA and UAE lanes",
    ],
    faqs: [
      {
        q: "How is air freight priced?",
        a: "Per chargeable kg, which is the greater of actual weight and volumetric weight (length × width × height in cm ÷ 6,000 with the most common divisor). The calculator shows an indicative price where approved rates exist. Final charges are subject to confirmation.",
      },
      {
        q: "When should I choose air freight over sea freight?",
        a: "Choose air when speed matters more than cost, or when the shipment is small. Sea freight is usually more economical for large volumes and heavy goods that can wait.",
      },
      {
        q: "What is the difference between airport-to-airport and door-to-door?",
        a: "Airport-to-airport covers the flight only. Door-to-door adds collection, export handling, import clearance support and delivery, so you deal with one provider from start to finish.",
      },
      {
        q: "What documents do I need for air cargo?",
        a: "Usually a commercial invoice, a packing list and the air waybill, plus any permits your goods need. Personal effects shipments also need passport and visa copies. We confirm the list for your lane before booking.",
      },
      {
        q: "Can I send dangerous goods or batteries by air?",
        a: "Some items, such as lithium batteries, aerosols and flammables, are restricted on aircraft and need special packing and declarations, while others cannot fly at all. Tell us exactly what you are shipping and we will check it before booking.",
      },
    ],
    quoteForm: "freight",
  },

  // 3. Ocean freight
  {
    slug: "ocean-freight",
    name: "Ocean Freight",
    vertical: "ocean",
    calculatorServices: ["ocean-lcl", "ocean-fcl"],
    seo: {
      title: "Ocean Freight: LCL & FCL Shipping | Indo Canadian Cargo Man",
      description:
        "Sea freight for household goods and commercial cargo: shared LCL by the cubic metre or full 20ft and 40ft containers between Canada, the USA, India and Dubai.",
    },
    h1: "Ocean Freight: LCL & FCL Shipping",
    lede:
      "Ocean freight is the most economical way to move large or heavy shipments between Canada, the USA, India and Dubai. Choose a shared container (LCL) and pay by the cubic metre, or a full 20ft or 40ft container (FCL). We coordinate the booking, documents and delivery through our shipping-line and partner network.",
    offerings: [
      {
        name: "FCL: full container load",
        detail:
          "A 20ft or 40ft container for your cargo only, sealed at origin and opened at destination.",
      },
      {
        name: "LCL: less than container load",
        detail:
          "Your cargo shares a container with other shipments, and you pay only for the cubic metres it occupies.",
      },
      {
        name: "Household goods containers",
        detail:
          "Containers loaded with packed household goods and personal effects for international moves, with an itemised inventory.",
      },
      {
        name: "Commercial cargo",
        detail:
          "Palletised stock, machinery, raw materials and retail goods for importers and exporters.",
      },
      {
        name: "Container consolidation",
        detail:
          "Cargo from several suppliers or senders is combined into one container to reduce cost per unit.",
      },
      {
        name: "Port-to-port and door-to-door",
        detail:
          "Book the sea leg only, or add collection, export clearance, import clearance support and delivery.",
      },
    ],
    howItWorks: [
      {
        step: "Measure the shipment",
        detail:
          "Send dimensions and weight, or the CBM if you know it. For household goods we arrange a survey.",
      },
      {
        step: "Choose LCL or FCL",
        detail:
          "We compare the cost of a shared load against a 20ft or 40ft container and confirm the quote.",
      },
      {
        step: "Load and document",
        detail:
          "Cargo is loaded at your premises or a partner warehouse. The bill of lading, invoice and packing list are prepared.",
      },
      {
        step: "Sail and clear",
        detail:
          "The container sails to the destination port, where import clearance is coordinated with the consignee or our broker partner.",
      },
      {
        step: "Deliver",
        detail:
          "Cargo is released at the port or partner warehouse, or delivered to your door on door-to-door bookings.",
      },
    ],
    pricingFormat: "Per CBM (LCL) or per container (FCL)",
    pricingExplainer:
      "LCL is charged per cubic metre (CBM = length × width × height in metres; 1 CBM is about 35.3 cubic feet), with a minimum volume per shipment. FCL is charged per container: 20ft, 40ft or 40ft high cube, where a 40ft holds roughly twice the volume of a 20ft. When an LCL shipment grows large, a full container can cost the same or less, and the calculator shows both where approved rates exist. Origin and destination handling, documentation and surcharges are listed separately. " +
      INDICATIVE,
    idealFor: [
      "Household moves of a few rooms or more",
      "Importers and exporters shipping pallets or full containers",
      "Heavy or bulky goods that do not need to arrive urgently",
      "Businesses consolidating goods from several suppliers",
    ],
    faqs: [
      {
        q: "What is the difference between LCL and FCL?",
        a: "LCL (less than container load) means your cargo shares a container and you pay per cubic metre. FCL (full container load) means you book a whole 20ft or 40ft container for your cargo only.",
      },
      {
        q: "How do I calculate CBM?",
        a: "Multiply length × width × height in metres for each piece and add them up. A carton of 0.5 m × 0.5 m × 0.5 m is 0.125 CBM. One CBM is about 35.3 cubic feet.",
      },
      {
        q: "When is a full container better value than LCL?",
        a: "When your volume approaches what a 20ft container holds, the per-container price is often equal to or lower than paying per CBM. We compare both options in your quote.",
      },
      {
        q: "Can I ship household goods by sea?",
        a: "Yes. Most international household moves go by sea, either in a shared container or a dedicated 20ft or 40ft. See our international relocation service for packing and door-to-door options.",
      },
      {
        q: "Does ocean freight include customs clearance?",
        a: "Port-to-port bookings cover the sea leg. Door-to-door bookings include coordination of export and import clearance with brokers. Duties and taxes set by the destination authority are separate and paid by the importer.",
      },
    ],
    quoteForm: "freight",
  },

  // 4. Road transportation
  {
    slug: "road-transportation",
    name: "Road Transportation",
    vertical: "road",
    calculatorServices: ["road"],
    seo: {
      title: "Canada–USA Cross-Border Trucking | Indo Canadian Cargo Man",
      description:
        "LTL pallets and full truckloads between Canada and the USA, plus domestic road legs that connect air and ocean shipments to your door. Request a freight quote.",
    },
    h1: "Road Transportation: Canada–USA Cross-Border Trucking",
    lede:
      "We arrange cross-border trucking between Canada and the USA, from a single pallet to a full truckload, through our carrier network. Road legs also connect air and ocean shipments to their final address in all four markets.",
    offerings: [
      {
        name: "Canada to USA trucking",
        detail:
          "Southbound freight with carriers who run cross-border lanes, with the export and import paperwork prepared before pickup.",
      },
      {
        name: "USA to Canada trucking",
        detail:
          "Northbound freight coordinated with customs brokers so that shipments are ready for CBSA processing at the border.",
      },
      {
        name: "FTL and LTL",
        detail:
          "A full truckload (FTL) when you fill or need a whole trailer, or less than truckload (LTL) when you share the trailer and pay for your pallets.",
      },
      {
        name: "Palletised cargo",
        detail:
          "Stretch-wrapped, labelled pallets moved on LTL or FTL services, priced per pallet or per load.",
      },
      {
        name: "Household goods transportation",
        detail:
          "Cross-border moves between Canada and the USA by road, packed and loaded as part of a relocation.",
      },
      {
        name: "Dedicated and scheduled trucking",
        detail:
          "A dedicated truck for one shipment, or recurring pickups on an agreed schedule for regular shippers.",
      },
    ],
    howItWorks: [
      {
        step: "Send the load details",
        detail:
          "Pallet count, dimensions, weight, commodity, pickup and delivery addresses and the ready date.",
      },
      {
        step: "Choose LTL or FTL",
        detail:
          "We match the load to a shared or dedicated trailer and confirm the quote and pickup window with the carrier.",
      },
      {
        step: "Prepare border documents",
        detail:
          "Commercial invoice, bill of lading and customs entry details are prepared with the broker before the truck reaches the border.",
      },
      {
        step: "Pick up and cross",
        detail:
          "The carrier collects the freight and crosses the border, where it is processed by CBSA or U.S. Customs and Border Protection.",
      },
      {
        step: "Deliver",
        detail:
          "Freight is delivered to the consignee with proof of delivery.",
      },
    ],
    pricingFormat: "Per pallet (LTL) or per truckload (FTL)",
    pricingExplainer:
      "LTL is priced per pallet on standard pallet sizes, adjusted for weight and density. FTL is priced per trailer on the lane, regardless of how full it is, so it becomes better value as your pallet count rises. Accessorial services such as liftgate delivery, residential delivery and inside delivery, fuel surcharges and customs brokerage are listed as separate lines. " +
      INDICATIVE,
    idealFor: [
      "Businesses shipping pallets between Canada and the USA",
      "Shippers with recurring cross-border volume",
      "Households moving between Canada and the USA",
      "Importers who need a road leg from a port or airport",
    ],
    faqs: [
      {
        q: "What is the difference between LTL and FTL?",
        a: "LTL (less than truckload) shares a trailer with other shipments, so you pay for your pallets. FTL (full truckload) books the whole trailer for your freight, which suits larger loads and fewer handling stops.",
      },
      {
        q: "Do you handle customs for Canada–USA trucking?",
        a: "We coordinate the documents with customs brokers so that freight is ready for the border. Rules and duties are set by CBSA in Canada and U.S. Customs and Border Protection in the USA. Check their official guidance for your goods.",
      },
      {
        q: "How should I prepare pallets for cross-border shipping?",
        a: "Use sound pallets, stack within the pallet footprint, stretch-wrap the load and label every pallet. Wooden pallets and packaging crossing borders generally need to meet international wood-packaging standards, so ask us if you are unsure.",
      },
      {
        q: "Can you move household goods between Canada and the USA?",
        a: "Yes. Cross-border household moves can go by road as part of our international relocation service, with packing, loading and delivery coordinated by one team.",
      },
      {
        q: "Do you offer road transport in India or the UAE?",
        a: "Road legs in India, the UAE and North America connect air and ocean shipments to the final address on door-to-door bookings. Long-distance cross-border trucking is offered between Canada and the USA.",
      },
    ],
    quoteForm: "freight",
  },

  // 5. Courier
  {
    slug: "courier",
    name: "Courier & Small Packages",
    vertical: "courier",
    calculatorServices: ["courier", "small-package"],
    seo: {
      title: "International Courier Services | Indo Canadian Cargo Man",
      description:
        "Send documents, parcels and boxes between Canada, the USA, India and Dubai. Per-kg and per-box pricing, packing guidance and a courier quote in one form.",
    },
    h1: "International Courier & Small Packages",
    lede:
      "Send documents, parcels and boxes between Canada, the USA, India and Dubai through our courier partners. Tell us the weight and box size and we will recommend the right service, with one quote form and one point of contact.",
    offerings: [
      {
        name: "Documents and parcels",
        detail:
          "Envelopes, certificates, contracts and small parcels sent door to door.",
      },
      {
        name: "International courier",
        detail:
          "Parcels and boxes on every lane between Canada, the USA, India and Dubai, through established courier networks.",
      },
      {
        name: "Express courier",
        detail:
          "Priority services for urgent documents and parcels when speed matters more than cost.",
      },
      {
        name: "Personal packages",
        detail:
          "Gifts, clothing, food items permitted by the destination, and student boxes for family abroad.",
      },
      {
        name: "Business shipments",
        detail:
          "Samples, spare parts and small commercial consignments with the invoice prepared for customs.",
      },
      {
        name: "Consolidated packages",
        detail:
          "Several parcels combined into one shipment, which usually costs less than sending each separately.",
      },
    ],
    howItWorks: [
      {
        step: "Weigh and measure",
        detail:
          "Note the weight and box dimensions, and list the contents with their value.",
      },
      {
        step: "Get a price",
        detail:
          "Use the calculator for an indicative price where approved rates exist, or send the courier quote form.",
      },
      {
        step: "Pack and hand over",
        detail:
          "Pack using our guidance, then drop off or arrange collection. We confirm the paperwork the destination needs.",
      },
      {
        step: "Track and deliver",
        detail:
          "The parcel moves through the courier network with tracking from the carrier, and is delivered to the recipient.",
      },
    ],
    pricingFormat: "Per kg in weight slabs, or per box",
    pricingExplainer:
      "Courier rates use weight slabs: the price per kg changes as the parcel crosses set weights, and small parcels often carry a flat rate. Some lanes offer per-box pricing for standard box sizes up to a maximum weight. Couriers also charge on volumetric weight when a parcel is large for its weight, using the carrier's divisor. Fuel and remote-area surcharges are shown as separate lines. " +
      INDICATIVE,
    idealFor: [
      "Families sending gifts and parcels between Canada, the USA, India and Dubai",
      "Students sending or receiving boxes",
      "Professionals sending documents",
      "Small businesses sending samples and occasional shipments",
    ],
    faqs: [
      {
        q: "How much does it cost to send a parcel internationally?",
        a: "It depends on the weight, the box size, the route and the speed. Courier pricing uses weight slabs or per-box rates. The calculator shows an indicative price where approved rates exist. Final charges are subject to confirmation.",
      },
      {
        q: "What is volumetric weight for courier?",
        a: "Couriers charge on the greater of the actual weight and the volumetric weight, which is based on the box dimensions. A large, light box can cost more than its weight suggests, so pack in the smallest box that protects the contents.",
      },
      {
        q: "What can't I send by courier?",
        a: "Prohibited and restricted items differ by destination and carrier. They commonly include cash, flammables, aerosols, some batteries, medicines without prescription and some foods. Tell us what you are sending and check the destination customs authority for its rules.",
      },
      {
        q: "Do I need ID to send a parcel to India?",
        a: "Shipments to India commonly need sender and recipient identification and a declaration of contents and value. We confirm the current requirements for your shipment before collection.",
      },
      {
        q: "Should I use courier or air cargo?",
        a: "Courier suits documents and parcels up to a modest weight. For heavier or bulkier shipments, air cargo priced per chargeable kg is usually more economical.",
      },
    ],
    quoteForm: "courier",
  },

  // 6. E-commerce logistics
  {
    slug: "ecommerce-logistics",
    name: "E-commerce Logistics",
    vertical: "ecommerce",
    calculatorServices: ["ecommerce", "small-package"],
    seo: {
      title: "Cross-Border E-commerce Logistics | Indo Canadian Cargo Man",
      description:
        "Cross-border shipping for online sellers between India, Canada, the USA and Dubai: consolidated freight, parcel injection and customs paperwork.",
    },
    h1: "E-commerce Logistics & Cross-Border Fulfilment",
    lede:
      "We help online sellers move orders and stock between India, Canada, the USA and Dubai. Inbound goods from several vendors are received and consolidated, shipped cross-border in one movement, then dispatched as individual parcels through our partner network.",
    offerings: [
      {
        name: "Small-package consolidation",
        detail:
          "Many small orders combined into one export shipment, then split for final-mile delivery in the destination country.",
      },
      {
        name: "Multiple vendor receiving",
        detail:
          "Goods from several suppliers are received at a partner facility, checked against your list and held for consolidation.",
      },
      {
        name: "E-commerce parcel movement",
        detail:
          "Individual customer orders shipped cross-border with tracking from the carrier.",
      },
      {
        name: "B2B and B2C shipments",
        detail:
          "Bulk stock to retailers and marketplaces (B2B), and individual parcels to end customers (B2C).",
      },
      {
        name: "Warehouse receiving and dispatch",
        detail:
          "Inbound receiving, short-term holding and outbound dispatch through partner warehouses.",
      },
      {
        name: "Cross-border parcel transportation",
        detail:
          "Parcels moved across borders on consolidated air or road services, with commercial invoices prepared for clearance.",
      },
    ],
    howItWorks: [
      {
        step: "Map your flows",
        detail:
          "Tell us your suppliers, destinations, order volumes, average parcel size and whether you ship B2B, B2C or both.",
      },
      {
        step: "Receive and consolidate",
        detail:
          "Vendors deliver to a partner facility, where goods are received, checked and consolidated.",
      },
      {
        step: "Ship cross-border",
        detail:
          "The consolidated shipment moves by air or road with the invoices and declarations prepared for clearance.",
      },
      {
        step: "Dispatch and deliver",
        detail:
          "After clearance, orders are dispatched as individual parcels or delivered as bulk stock.",
      },
    ],
    pricingFormat: "Per package plus per kg, or consolidated freight rates",
    pricingExplainer:
      "Parcel movements are typically priced per package plus a per-kg charge, with a maximum weight per package. Consolidated freight is priced per chargeable kg by air or per pallet by road, which lowers the cost per order as volume grows. Receiving, holding and dispatch are listed as separate service lines, and duties and taxes set by the destination are charged separately. " +
      INDICATIVE,
    idealFor: [
      "Online sellers shipping from India to customers in Canada, the USA or the UAE",
      "Brands buying from several vendors and shipping in one movement",
      "Marketplace sellers sending bulk stock across borders",
      "Small enterprises shipping B2B and B2C between Canada and the USA",
    ],
    faqs: [
      {
        q: "How does e-commerce consolidation lower shipping cost?",
        a: "Instead of sending each order internationally, orders or stock are combined into one cross-border shipment and split after clearance. The international leg is priced on the combined weight, which usually costs less per order.",
      },
      {
        q: "Can you receive goods from several vendors?",
        a: "Yes. Vendors deliver to a partner facility, where goods are received and checked against your purchase list before consolidation.",
      },
      {
        q: "Do you handle B2B and B2C shipments?",
        a: "Both. B2B covers bulk stock to retailers, marketplaces and warehouses. B2C covers individual parcels to your customers.",
      },
      {
        q: "Who pays duties and taxes on cross-border orders?",
        a: "That depends on the terms you sell on and the destination's rules. Duties and taxes are set by the destination authority, such as CBSA, U.S. Customs and Border Protection, CBIC or Dubai Customs. We prepare the commercial paperwork; your broker or the authority confirms the amounts.",
      },
      {
        q: "Is this different from your courier service?",
        a: "Yes. Courier is for individuals sending occasional parcels and documents. E-commerce logistics is for sellers with recurring volume who need receiving, consolidation and dispatch.",
      },
    ],
    quoteForm: "freight",
  },

  // 7. Commercial cargo
  {
    slug: "commercial-cargo",
    name: "Commercial Cargo",
    vertical: "commercial",
    calculatorServices: ["air", "ocean-lcl", "ocean-fcl", "road"],
    seo: {
      title: "Commercial Cargo Shipping | Indo Canadian Cargo Man",
      description:
        "Freight forwarding for businesses: pallets, machinery, retail stock and project cargo by air, sea and road across Canada, the USA, India and the UAE.",
    },
    h1: "Commercial Cargo & Freight Forwarding",
    lede:
      "We act as a freight forwarding partner for businesses moving goods between Canada, the USA, India and the UAE. We plan the mode, book capacity with carriers, coordinate documents and customs, and manage the shipment to delivery.",
    offerings: [
      {
        name: "Import and export cargo",
        detail:
          "Inbound and outbound shipments on every lane between the four markets, by air, sea or road.",
      },
      {
        name: "Project cargo",
        detail:
          "Oversized, heavy or multi-part shipments such as machinery and equipment, planned with specialist carriers and handling partners.",
      },
      {
        name: "Palletised B2B freight",
        detail:
          "Pallets of stock, components and finished goods for distributors, retailers and manufacturers.",
      },
      {
        name: "Containerised B2B freight",
        detail:
          "Full and shared containers for regular trade flows, with consolidation from several suppliers when needed.",
      },
      {
        name: "Documentation coordination",
        detail:
          "Commercial invoices, packing lists, bills of lading, air waybills and certificates of origin checked before cargo moves.",
      },
      {
        name: "Customs coordination",
        detail:
          "Clearance coordinated with customs brokers at origin and destination, so shipments are not held for missing paperwork.",
      },
    ],
    howItWorks: [
      {
        step: "Brief us",
        detail:
          "Commodity, HS code if known, volume, weight, Incoterms, origin and destination, and the date the cargo is ready.",
      },
      {
        step: "Plan the mode and route",
        detail:
          "We compare air, sea and road options for cost and timing and confirm the quote.",
      },
      {
        step: "Book and document",
        detail:
          "Capacity is booked with carriers and the shipping documents are prepared and checked.",
      },
      {
        step: "Move and clear",
        detail:
          "Cargo moves on the agreed mode, with export and import clearance coordinated with brokers.",
      },
      {
        step: "Deliver and close",
        detail:
          "Cargo is delivered with proof of delivery, and the shipment documents are filed for your records.",
      },
    ],
    pricingFormat: "By mode: per chargeable kg, per CBM, per container or per pallet",
    pricingExplainer:
      "Commercial cargo is priced on the mode that suits it. Air is charged per chargeable kg (the greater of actual and volumetric weight, commonly L × W × H in cm ÷ 6,000). Sea is charged per CBM for shared loads or per 20ft or 40ft container. Road is charged per pallet or per truckload. Origin and destination handling, documentation, brokerage and surcharges are shown as separate lines, and duties and taxes are paid to the destination authority. " +
      INDICATIVE,
    idealFor: [
      "Importers and exporters trading between India, Canada, the USA and the UAE",
      "Manufacturers and distributors moving pallets or containers",
      "Businesses with oversized or project cargo",
      "Small enterprises that want one partner for every mode",
    ],
    faqs: [
      {
        q: "What does a freight forwarder do?",
        a: "A freight forwarder plans and books the movement of goods on your behalf: choosing the mode, booking carriers, preparing documents and coordinating customs clearance. You deal with one partner instead of several carriers and brokers.",
      },
      {
        q: "Which shipping mode should my business use?",
        a: "Air for urgent or high-value goods, sea for large or heavy volumes that can wait, and road for Canada–USA pallets and the first and last legs. We compare the options in your quote.",
      },
      {
        q: "What are Incoterms and why do they matter?",
        a: "Incoterms are standard trade terms that set who pays for and is responsible for each part of the journey, such as FOB, CIF or DDP. They decide which costs appear on your quote, so tell us the term in your contract.",
      },
      {
        q: "Can you handle project or oversized cargo?",
        a: "Yes. Oversized and heavy shipments are planned case by case with specialist carriers and handling partners. Send dimensions, weights and photos with your quote request.",
      },
      {
        q: "Do you provide customs clearance?",
        a: "We coordinate clearance with customs brokers at origin and destination and check the documents before cargo moves. Duties, taxes and admissibility are set by the official authority in each country.",
      },
    ],
    quoteForm: "freight",
  },
];
