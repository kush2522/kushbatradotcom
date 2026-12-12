// Directional route pages (12). Copy owner: forge-content-writer. Phase 3c, 2026-12-12.
// Honesty rules: no prices, no transit times, no allowance or duty figures. Customs text is general
// guidance that names the official authority; the template adds official links and the rate tables.
// Services are arranged through Indo Canadian Cargo Man's carrier and partner network; lanes and
// modes must be confirmed by the client before publication (see forge/seo-plan.md §9).
import type { Route } from "./types";

export const ROUTES: Route[] = [
  // ───────────────────────── CANADA → INDIA ─────────────────────────
  {
    slug: "canada-to-india",
    origin: "canada",
    destination: "india",
    seo: {
      title: "Canada to India Shipping & Courier | Indo Canadian Cargo Man",
      description:
        "Ship parcels, personal effects and household goods from Canada to India by air or sea, door to door. Customs and TR guidance, indicative pricing and a quote.",
    },
    h1: "Shipping from Canada to India",
    lede:
      "You can ship documents, parcels, personal effects and full household moves from Canada to India by courier, air freight or sea freight, arranged door to door through our carrier and partner network. Check an indicative price with the calculator, then request a quote to confirm it.",
    services: ["courier", "small-package", "air", "ocean-lcl", "ocean-fcl", "relocation"],
    shipmentInfo: [
      {
        title: "Who ships on this lane",
        body:
          "Most shipments from Canada to India fall into three groups. Returning NRIs and their families move household goods home, often under India's Transfer of Residence provisions. Families in Canada send gifts, clothing and festival parcels to relatives. Professionals and businesses send documents, samples and commercial cargo. A move home usually goes by sea, with a smaller air shipment of essentials; gifts and documents go by courier.",
      },
      {
        title: "Planning a move home to India",
        body:
          "Decide early what travels with you, what follows by air and what goes by sea. Keep the sea shipment to used household goods and personal effects, because new items in quantity draw duty and questions at Indian Customs. Prepare an itemised, room-by-room inventory with values, and keep purchase records for electronics. Book your packing date around your flight, since Indian Customs links unaccompanied baggage to your own arrival.",
      },
      {
        title: "Packing for the journey",
        body:
          "Sea shipments are handled many times and cross humid climates, so pack in double-wall cartons, wrap furniture and electronics, and add moisture absorbers to sealed boxes. Number every carton and match it to the inventory. Courier parcels should be strong, taped on every seam and labelled with the recipient's full Indian address, PIN code and phone number. Never send cash, and declare every item truthfully.",
      },
      {
        title: "Restricted and prohibited items",
        body:
          "Items that commonly cause delays or seizure in India include gold and jewellery beyond personal use, satellite phones, drones, wireless equipment that needs approval, firearms and ammunition, narcotics, and meat or plant products. Medicines need a prescription and should be in original packs. Lithium batteries, aerosols and flammables are restricted by airlines and carriers. Ask us before you pack anything unusual, because carrier rules can be stricter than customs rules.",
      },
    ],
    customs: [
      {
        title: "Transfer of Residence (TR) into India",
        body:
          "Indian residents and persons of Indian origin returning after living abroad can bring used personal and household effects under the Transfer of Residence provisions of India's Baggage Rules, administered by the Central Board of Indirect Taxes and Customs (CBIC). The Baggage Rules were revised in 2026, and eligibility depends on how long you lived abroad and your visits to India during that time. Duty-free limits and the list of covered items are set in the current rules, so check the current rules with CBIC before you ship. Our guide to Transfer of Residence explains the process step by step.",
      },
      {
        title: "Unaccompanied baggage and documents for India",
        body:
          "Household goods that travel separately from you are cleared as unaccompanied baggage at the port or air cargo terminal, and Indian Customs ties this clearance to your own arrival date. Expect to provide your passport with arrival stamps, proof of residence abroad, the Bill of Lading or Air Waybill, a detailed packing list and a baggage declaration. Customs filings are made electronically through ICEGATE, CBIC's e-filing portal, usually by a licensed customs broker on your behalf.",
      },
      {
        title: "Courier parcels and gifts to India",
        body:
          "Parcels and gifts sent by courier are assessed by Indian Customs on arrival, and duty and tax may apply depending on the contents and value. Carriers usually ask the sender and the receiver for identity documents (KYC) before delivery in India. Describe contents specifically, for example 'cotton shirts, 3' rather than 'clothes', and state a realistic value. Gifts are not automatically duty-free, so check the current CBIC rules or ask us before sending.",
      },
      {
        title: "Export from Canada",
        body:
          "Most non-restricted personal and household effects leave Canada without an export declaration. The Canada Border Services Agency (CBSA) excludes the effects of an emigrant from that exemption, so people leaving Canada permanently may need to report their goods before export, along with any commercial shipment. Your forwarder confirms which applies and files the report where it is needed.",
      },
    ],
    faqs: [
      {
        q: "How much does it cost to ship from Canada to India per kg?",
        a: "It depends on the mode, the actual weight and the size of the shipment. Couriers charge per kg or by weight slab, air freight charges by chargeable weight, and sea freight charges by cubic metre. Use the calculator for an indicative figure, then request a quote to confirm the price.",
      },
      {
        q: "Can I ship my household goods to India duty-free when I move back?",
        a: "Possibly. Indian Customs allows eligible returning residents to bring used household goods and personal effects under Transfer of Residence, within limits set in the current Baggage Rules. Eligibility depends on your time abroad and your visits to India. Check the current rules with CBIC, and read our Transfer of Residence guide.",
      },
      {
        q: "Should I ship to India by sea or by air?",
        a: "Ship most of a household by sea, because it is priced by volume and is better value for furniture and many cartons. Use air freight for a smaller set of essentials you need soon after arrival, and courier for documents and small parcels.",
      },
      {
        q: "Can I send gifts to family in India from Canada?",
        a: "Yes, by courier. Indian Customs assesses gifts on arrival and duty may apply, and carriers usually ask for KYC documents from the receiver. Declare contents and values accurately to avoid delays.",
      },
      {
        q: "Can my shipment arrive in India before I do?",
        a: "Indian Customs links unaccompanied baggage to the passenger's arrival, with defined windows before and after it. Plan your shipping date around your flight and check the current timing rules with CBIC before you book.",
      },
      {
        q: "Do you deliver outside the major Indian cities?",
        a: "Delivery is arranged door to door through our partner network, including smaller cities and towns. Share the destination PIN code with your quote request and we will confirm coverage and any remote-area handling.",
      },
    ],
  },

  // ───────────────────────── CANADA → USA ─────────────────────────
  {
    slug: "canada-to-usa",
    origin: "canada",
    destination: "usa",
    seo: {
      title: "Canada to USA Shipping & Moving | Indo Canadian Cargo Man",
      description:
        "Cross-border shipping from Canada to the USA: LTL and full-truckload freight, household moves and parcels. US customs basics and indicative pricing.",
    },
    h1: "Shipping and Moving from Canada to the USA",
    lede:
      "We arrange cross-border freight, household moves and parcels from Canada to the USA, with road transport for pallets and truckloads and air or courier for urgent items. Use the calculator for an indicative price, then request a quote with your pickup and delivery locations.",
    services: ["courier", "small-package", "air", "road", "relocation", "ecommerce"],
    shipmentInfo: [
      {
        title: "Who ships on this lane",
        body:
          "This lane is mainly commercial. Canadian manufacturers, distributors and online sellers move pallets and truckloads to US customers and warehouses. Corporate transferees and families relocate household goods for a new job in the US. Individuals send parcels and documents. Most shipments move by road, because the land border makes trucking the practical default for anything larger than a parcel.",
      },
      {
        title: "LTL, FTL or courier",
        body:
          "Choose courier for documents and boxes, less-than-truckload (LTL) for one or more pallets that share a truck, and full truckload (FTL) when your freight fills a trailer or must not be handled en route. For LTL, measure and weigh each pallet accurately, because carriers reclassify and re-bill shipments that arrive larger or heavier than declared.",
      },
      {
        title: "Packing pallets and household goods",
        body:
          "Stack cartons square on a sound pallet, without overhang, and stretch-wrap and band the load. Label each pallet with the shipper, consignee and piece count. Wooden pallets and crates must meet international wood packaging rules (ISPM 15 heat treatment and stamp). For a household move, keep an inventory with serial numbers for electronics and appliances, because US Customs asks for a list of what you are bringing.",
      },
      {
        title: "Restricted and controlled goods",
        body:
          "Food, plants, alcohol, tobacco, firearms, cannabis products and some medicines are restricted or prohibited entering the US, and several US agencies regulate specific goods alongside US Customs. Commercial food shipments need prior notice to the US Food and Drug Administration. Cannabis remains illegal to import into the US even though it is legal in Canada. Ask us before shipping regulated products.",
      },
    ],
    customs: [
      {
        title: "Commercial freight into the US",
        body:
          "Commercial shipments are entered with US Customs and Border Protection (CBP), usually by a licensed US customs broker acting for the importer of record. Truck carriers must send an electronic manifest to CBP before arrival at the border. Goods that qualify under the United States–Mexico–Canada Agreement may enter with preferential treatment when supported by a valid certification of origin. Check the current requirements with CBP, and confirm the importer of record before you book.",
      },
      {
        title: "Moving your household to the US",
        body:
          "CBP allows household effects to enter free of duty when you used them abroad for at least one year and they are not intended for anyone else or for sale. CBP treats clothing, jewellery, cameras, electronics and vehicles as personal effects under separate rules, and vehicles are dutiable. Goods that arrive separately are declared on CBP Form 3299. Check the current rules with CBP before you move.",
      },
      {
        title: "Documents to prepare",
        body:
          "For freight: a commercial invoice, packing list, the bill of lading, the importer of record's details and any certification of origin. For a household move: your passport and visa or status documents, a detailed inventory with values, CBP Form 3299 for goods arriving separately, and evidence of your US address. Vehicles need separate CBP and regulatory documentation.",
      },
      {
        title: "Export from Canada",
        body:
          "Non-restricted goods exported for consumption in the United States generally do not need a Canadian export declaration, according to the Canada Border Services Agency (CBSA). Restricted goods still need the relevant permit or licence. Your forwarder confirms the export treatment when the shipment is booked.",
      },
    ],
    faqs: [
      {
        q: "How much does it cost to ship a pallet from Canada to the USA?",
        a: "It depends on the pallet count, weight, freight class, distance and pickup or delivery requirements such as a tailgate or appointment. Use the calculator for an indicative figure, then request a freight quote with your postal and ZIP codes.",
      },
      {
        q: "Do I need a customs broker to ship from Canada to the USA?",
        a: "For commercial shipments, the importer of record usually appoints a licensed US customs broker to file the entry with CBP. We coordinate with the broker, or arrange one through our partner network.",
      },
      {
        q: "Can I move my furniture from Canada to the USA duty-free?",
        a: "CBP allows household effects to enter duty-free when you used them abroad for at least one year and they are not for sale or for another person. Personal effects and vehicles follow separate rules. Check the current CBP rules for your situation.",
      },
      {
        q: "What is the difference between LTL and FTL?",
        a: "LTL (less-than-truckload) means your pallets share a truck with other shippers and you pay for the space you use. FTL (full truckload) means you book the whole trailer, which suits large or sensitive loads.",
      },
      {
        q: "Can online sellers ship stock from Canada to US warehouses?",
        a: "Yes. We arrange consolidated pallet and truckload shipments into US fulfilment centres and warehouses, with the customs documentation the importer of record needs. See our e-commerce logistics service for details.",
      },
    ],
  },

  // ───────────────────────── CANADA → DUBAI ─────────────────────────
  {
    slug: "canada-to-dubai",
    origin: "canada",
    destination: "dubai",
    seo: {
      title: "Canada to Dubai Shipping & Moving | Indo Canadian Cargo Man",
      description:
        "Moving to Dubai from Canada? Ship household goods by sea, urgent items by air and parcels by courier. UAE customs basics, indicative pricing and a quote.",
    },
    h1: "Shipping and Moving from Canada to Dubai (UAE)",
    lede:
      "Moving to Dubai from Canada usually means household goods by sea, essentials by air and documents by courier, arranged door to door through our carrier and partner network. Check an indicative price with the calculator, then request a relocation quote.",
    services: ["courier", "small-package", "air", "ocean-lcl", "ocean-fcl", "relocation"],
    shipmentInfo: [
      {
        title: "Who ships on this lane",
        body:
          "Most shipments from Canada to Dubai belong to professionals and families relocating for work, often with an employer covering part of the move. Corporate HR and mobility teams book moves for transferees. Smaller volumes come from Canadians sending parcels and documents to family in the UAE, and from businesses shipping samples and commercial cargo.",
      },
      {
        title: "Sea, air or both",
        body:
          "A furnished home normally goes by sea, as shared container space (LCL) or a full 20ft or 40ft container (FCL) depending on volume. Many families add a small air shipment for clothes, kitchen basics and work items to cover the gap. Dubai apartments and villas vary widely in size, so confirm your new home before deciding how much furniture to ship.",
      },
      {
        title: "Packing for a UAE move",
        body:
          "Ship used items only where you can, because Dubai Customs treats new goods differently from used personal effects. Prepare a written list of everything you are shipping. Pack electronics in original boxes where possible, and protect wooden furniture from heat and humidity in transit. Keep passports, residency paperwork, medicines and valuables with you.",
      },
      {
        title: "Restricted and prohibited items",
        body:
          "The UAE bans goods such as narcotics, gambling equipment, counterfeit goods and items linked to sorcery, and restricts others that need prior approval, including medicines, e-cigarettes, weapons, alcohol and wireless transmission devices. Prescription medicines, especially those containing controlled substances, need checking before you pack. Ask us about anything you are unsure of.",
      },
    ],
    customs: [
      {
        title: "Used personal effects into Dubai",
        body:
          "Dubai Customs allows used personal and household effects to enter without duty after inspection, provided they are used, in quantities suitable for furnishing a home, and shipped in the name of the person moving. Foreign residents need proof of work and residence in the UAE. New items are dutiable. Check the current rules with Dubai Customs before you ship.",
      },
      {
        title: "Your residence visa and timing",
        body:
          "Clearance as personal effects depends on your UAE residency status, so plan shipping around your visa and Emirates ID process. If goods arrive before your residence paperwork is ready, they may wait in storage at the port. Ask your employer or sponsor for a realistic timeline before you book the sea shipment.",
      },
      {
        title: "Documents for UAE clearance",
        body:
          "Expect to provide a passport copy, a UAE residence visa copy, a written list of the imported goods, and the Bill of Lading or Air Waybill. Restricted items need approval from the relevant UAE authority, for example the Ministry of Health and Prevention for medicines. The UAE's federal customs authority (ICP) and Dubai Customs publish the current lists.",
      },
      {
        title: "Export from Canada",
        body:
          "Non-restricted personal and household effects generally leave Canada without an export declaration, but the Canada Border Services Agency (CBSA) excludes the effects of an emigrant from that exemption. If you are leaving Canada permanently, your goods may need to be reported before export. We confirm this when we book your move.",
      },
    ],
    faqs: [
      {
        q: "How much does it cost to move from Canada to Dubai?",
        a: "It depends on the volume you ship, whether you use shared container space or a full container, your pickup city in Canada and the delivery address in the UAE. Use the calculator for an indicative figure, then request a relocation quote after a survey.",
      },
      {
        q: "Do I pay customs duty on household goods shipped to Dubai?",
        a: "Dubai Customs exempts used personal and household effects after inspection when they meet its conditions, including proof of residence. New items are dutiable. Check the current rules with Dubai Customs.",
      },
      {
        q: "Should I ship a 20ft or a 40ft container to Dubai?",
        a: "A 20ft container often suits a smaller apartment, and a 40ft container a larger family home, but the right choice depends on your actual volume. A survey or a detailed inventory gives the volume in cubic metres, and shared container space (LCL) may be better value for smaller loads.",
      },
      {
        q: "Can I bring my medicines to the UAE?",
        a: "Many medicines need prior approval in the UAE, particularly those containing controlled substances. Check with the UAE Ministry of Health and Prevention before you pack them, and carry prescriptions with you.",
      },
      {
        q: "Can you deliver to Abu Dhabi or Sharjah as well as Dubai?",
        a: "Yes. Shipments arriving through Dubai can be delivered onward within the UAE through our partner network. Tell us the final address when you request a quote.",
      },
    ],
  },

  // ───────────────────────── USA → CANADA ─────────────────────────
  {
    slug: "usa-to-canada",
    origin: "usa",
    destination: "canada",
    seo: {
      title: "USA to Canada Shipping & Moving | Indo Canadian Cargo Man",
      description:
        "Moving or shipping from the USA to Canada: household goods, LTL and truckload freight and parcels. CBSA settler basics, indicative pricing and a quote request.",
    },
    h1: "Shipping and Moving from the USA to Canada",
    lede:
      "We arrange household moves, pallet and truckload freight and parcels from the USA to Canada, mostly by road across the land border. Check an indicative price with the calculator, then request a quote with your ZIP and postal codes.",
    services: ["courier", "small-package", "air", "road", "relocation", "ecommerce"],
    shipmentInfo: [
      {
        title: "Who ships on this lane",
        body:
          "Three groups dominate. People settling in Canada for the first time, including new permanent residents and transferees, move their households north. Canadians returning home after living in the US bring their belongings back. US businesses and online sellers ship stock to Canadian customers and warehouses. Road transport carries most of it.",
      },
      {
        title: "Plan your list before you pack",
        body:
          "The most important step in a move to Canada happens before the truck arrives: write a complete list of your goods, split into what crosses the border with you and what follows later. Include values, makes, models and serial numbers. Goods left off the original list can lose duty-free treatment, so be thorough.",
      },
      {
        title: "Freight and e-commerce stock",
        body:
          "For commercial freight, confirm who is the Canadian importer of record before you ship, and make sure the commercial invoice shows a clear description, value and country of origin for each line. Pallets need accurate dimensions and weights, and wooden packaging must carry the ISPM 15 mark. Online sellers can consolidate stock into pallets to reduce per-unit cost.",
      },
      {
        title: "Restricted goods entering Canada",
        body:
          "The Canada Border Services Agency (CBSA) restricts or prohibits goods including firearms and weapons, food, plants and animal products, prescription drugs, used mattresses, firewood and goods contaminated with soil, and certain consumer products. Vehicles must meet Transport Canada requirements before import. Check anything regulated with us before it is packed.",
      },
    ],
    customs: [
      {
        title: "Settlers' effects (first-time residents)",
        body:
          "People entering Canada to establish residence for the first time can generally import personal and household effects free of duty and taxes when they owned, possessed and used the goods before arriving. Declare everything at your first point of entry, where the border officer completes Form BSF186 from your list and gives you a copy. Check the current rules with the Canada Border Services Agency (CBSA).",
      },
      {
        title: "Goods to follow",
        body:
          "Goods that arrive after you only qualify for duty- and tax-free entry if they appear on the list you presented when you first arrived. Keep your copy of BSF186, because you need it to clear the later shipment. The CBSA notes that goods to follow may still be subject to import restrictions.",
      },
      {
        title: "Canadians returning home",
        body:
          "Former residents returning after a continuous absence of one year or more have their own CBSA rules, including how long goods must have been owned and used abroad and limits on high-value items. Settlers' and returning residents' goods disposed of soon after import can lose their exemption. Read the CBSA's moving or returning to Canada guidance before you plan.",
      },
      {
        title: "Export from the USA",
        body:
          "The US Census Bureau's export rules let household goods moving to Canada ship without an Electronic Export Information filing in most cases, while commercial exports follow the standard rules. Vehicles leaving the US need title documentation presented to US Customs and Border Protection (CBP). Your forwarder confirms what applies.",
      },
    ],
    faqs: [
      {
        q: "How much does it cost to move from the USA to Canada?",
        a: "It depends on the volume or weight of your goods, the distance, access at both homes and whether you share a truck or book a dedicated one. Use the calculator for an indicative figure, then request a relocation quote.",
      },
      {
        q: "What is Form BSF186?",
        a: "BSF186 is the CBSA's Personal Effects Accounting Document. The border officer completes it from your list of goods at your first point of entry, and your copy is needed to clear goods that follow later.",
      },
      {
        q: "Can I ship my goods to Canada after I arrive?",
        a: "Yes, as goods to follow, provided you listed them when you first entered Canada. Unlisted goods may not qualify for duty-free treatment.",
      },
      {
        q: "Can I bring my car from the USA to Canada?",
        a: "US vehicles can often be imported, but they must meet Transport Canada requirements and go through a specific process before and after the border. Check eligibility with Transport Canada before you ship or drive it across.",
      },
      {
        q: "Do I need a broker to ship commercial goods into Canada?",
        a: "Commercial importers usually use a licensed Canadian customs broker to account for goods with the CBSA. We coordinate the broker and the carrier, or arrange one through our partner network.",
      },
    ],
  },

  // ───────────────────────── USA → INDIA ─────────────────────────
  {
    slug: "usa-to-india",
    origin: "usa",
    destination: "india",
    seo: {
      title: "USA to India Shipping & Courier | Indo Canadian Cargo Man",
      description:
        "Send parcels, cargo and household goods from the USA to India by air or sea. Transfer of Residence basics, documents, indicative pricing and a fast quote form.",
    },
    h1: "Shipping from the USA to India",
    lede:
      "You can send parcels, commercial cargo and household goods from the USA to India by courier, air freight or sea freight, arranged door to door through our carrier and partner network. Check an indicative price with the calculator, then request a quote.",
    services: ["courier", "small-package", "air", "ocean-lcl", "ocean-fcl", "relocation"],
    shipmentInfo: [
      {
        title: "Who ships on this lane",
        body:
          "Families returning to India after years in the US, including professionals ending a work assignment, make up much of the household volume. Parents who visited children in the US ship back extra luggage. Indian-American families send gifts and essentials to relatives, and businesses send samples, spare parts and commercial cargo.",
      },
      {
        title: "Moving back to India from the US",
        body:
          "Returning families usually split the move: furniture and most cartons by sea, and a smaller air shipment for what they need in the first weeks. Sort your goods early into used items for the household shipment and anything new, which is treated differently by Indian Customs. US appliances may not suit Indian voltage, so decide what is worth shipping before you pay to move it.",
      },
      {
        title: "Packing and inventory",
        body:
          "Pack in strong cartons and number each one against an itemised inventory with approximate values. List electronics with makes and serial numbers. Use moisture protection for long sea transits. For courier parcels, include the recipient's full address with PIN code and phone number, and describe every item specifically on the customs form.",
      },
      {
        title: "Restricted and prohibited items",
        body:
          "Items that commonly cause problems in India include drones, satellite phones, wireless equipment that needs approval, gold beyond personal jewellery, firearms, narcotics, and meat or plant products. Carriers also restrict lithium batteries, aerosols and flammables. Medicines should be prescribed and in original packaging. Check anything unusual with us before packing.",
      },
    ],
    customs: [
      {
        title: "Transfer of Residence into India",
        body:
          "Eligible returning residents and persons of Indian origin can import used personal and household effects under the Transfer of Residence provisions of India's Baggage Rules, which the Central Board of Indirect Taxes and Customs (CBIC) administers and which were revised in 2026. The rules treat returning residents differently from foreign nationals moving to India for work, and eligibility depends on time spent abroad. Check the current rules with CBIC, and see our Transfer of Residence guide.",
      },
      {
        title: "OCI cardholders and US citizens",
        body:
          "Many people moving from the US to India hold US citizenship and an OCI card rather than an Indian passport. Your nationality and status affect which baggage provisions apply to you, so confirm your category with CBIC or a licensed customs broker before you book the shipment, not after it lands.",
      },
      {
        title: "Documents for Indian clearance",
        body:
          "Expect to provide your passport (and OCI card where relevant) with arrival stamps, proof of residence in the US, the Bill of Lading or Air Waybill, a detailed packing list and a baggage declaration. Unaccompanied baggage clearance is linked to your arrival date. Filings go through ICEGATE, CBIC's electronic portal, usually via a customs broker.",
      },
      {
        title: "Export from the USA",
        body:
          "Household goods leaving the US for India may need Electronic Export Information filed through the Automated Export System before export, depending on value, under the US Census Bureau's Foreign Trade Regulations. Commercial shipments follow the standard export rules, and vehicles need title documents presented to US Customs and Border Protection (CBP). Your forwarder handles the filing.",
      },
    ],
    faqs: [
      {
        q: "What is the cheapest way to ship from the USA to India?",
        a: "For large volumes, shared container space by sea (LCL) is usually the best value per item, because it is priced by cubic metre. For a few boxes, a courier or air consolidation may work out better. Use the calculator to compare modes, then request a quote.",
      },
      {
        q: "Can US citizens with an OCI card use Transfer of Residence?",
        a: "It depends on your category under the current Baggage Rules, which distinguish returning residents, persons of Indian origin and foreign nationals. Check your eligibility with CBIC or a licensed customs broker before shipping.",
      },
      {
        q: "Can I ship my car from the USA to India?",
        a: "Importing a vehicle into India is tightly regulated and usually dutiable, and US export rules also apply. Check the current Indian rules with CBIC before deciding, as shipping a car is rarely straightforward.",
      },
      {
        q: "Do I need to file export paperwork in the US for my household goods?",
        a: "Household goods shipped to India may need an Electronic Export Information filing depending on value. Your forwarder files it through the Automated Export System when it applies.",
      },
      {
        q: "Can I send medicines or supplements to India by courier?",
        a: "Medicines and supplements are restricted and often held by customs or refused by carriers. Ask us before sending, and never ship controlled substances.",
      },
    ],
  },

  // ───────────────────────── USA → DUBAI ─────────────────────────
  {
    slug: "usa-to-dubai",
    origin: "usa",
    destination: "dubai",
    seo: {
      title: "USA to Dubai Shipping & Moving | Indo Canadian Cargo Man",
      description:
        "Relocating from the USA to Dubai: sea freight for household goods, air freight for essentials and courier for documents. UAE customs basics and a quote request.",
    },
    h1: "Moving and Shipping from the USA to Dubai",
    lede:
      "Relocating from the USA to Dubai usually combines sea freight for household goods, air freight for essentials and courier for documents, arranged through our carrier and partner network. Use the calculator for an indicative price, then request a relocation quote.",
    services: ["courier", "small-package", "air", "ocean-lcl", "ocean-fcl", "relocation"],
    shipmentInfo: [
      {
        title: "Who ships on this lane",
        body:
          "Most moves on this lane are corporate: executives, engineers, healthcare and education professionals taking roles in Dubai, often with relocation managed by an HR or mobility team. Families follow with household goods. Businesses also ship equipment, samples and commercial cargo to UAE partners.",
      },
      {
        title: "What to bring and what to leave",
        body:
          "US appliances run on a different voltage and plug type from the UAE, so large appliances are often better sold in the US and replaced locally. Furniture, books, artwork and personal belongings usually ship well. Many Dubai rentals are unfurnished but come with kitchen fittings, so check your lease before you decide.",
      },
      {
        title: "Packing and inventory",
        body:
          "Prepare a written list of every item, because Dubai Customs asks for one. Pack fragile items in double-wall cartons, crate artwork and mirrors, and protect wood from heat and humidity. Keep the inventory honest and specific; vague descriptions such as 'household items' slow clearance.",
      },
      {
        title: "Restricted and prohibited items",
        body:
          "The UAE bans narcotics, gambling equipment, counterfeit and pirated goods, and restricts medicines, e-cigarettes, weapons, alcohol and transmission devices, which need prior approval from a named authority. Prescription medicines that are common in the US may be controlled in the UAE. Check before you pack.",
      },
    ],
    customs: [
      {
        title: "Used personal effects into Dubai",
        body:
          "Dubai Customs exempts used personal and household effects from duty after inspection when they are used, in household quantities and shipped in the name of the person moving, with proof of work and residence in the UAE. New goods are dutiable. Check the current rules with Dubai Customs before shipping.",
      },
      {
        title: "Residency status first",
        body:
          "Plan the sea shipment around your UAE residence visa, because clearance as personal effects depends on it. If your container arrives before your paperwork is ready, expect storage at the port. Your employer's PRO or relocation team can usually confirm a realistic date.",
      },
      {
        title: "Documents for UAE clearance",
        body:
          "Expect to provide a passport copy, UAE residence visa copy, a written list of the goods and the Bill of Lading or Air Waybill. Medicines need approval from the UAE Ministry of Health and Prevention, and other restricted goods from their named authority. The UAE federal customs authority (ICP) publishes the current banned and restricted lists.",
      },
      {
        title: "Export from the USA",
        body:
          "Household goods shipped to the UAE may need Electronic Export Information filed through the Automated Export System, depending on value, under the US Census Bureau's Foreign Trade Regulations. Vehicles need title documents presented to US Customs and Border Protection (CBP) before export. We coordinate the filings.",
      },
    ],
    faqs: [
      {
        q: "How long does it take to ship household goods from the USA to Dubai?",
        a: "Sea freight takes considerably longer than air freight, and timing also depends on sailing schedules, your origin city and clearance. Lane-specific transit estimates appear with your quote, and many families add a small air shipment to bridge the gap.",
      },
      {
        q: "How much does it cost to move from the USA to Dubai?",
        a: "It depends on your volume, the container option, your origin city and delivery address. Use the calculator for an indicative figure and request a relocation quote for a confirmed price.",
      },
      {
        q: "Should I ship my US appliances to Dubai?",
        a: "Often not. The UAE uses different voltage and plug types, so many families sell large appliances in the US and buy locally. Small electronics with universal power supplies usually travel well.",
      },
      {
        q: "Can my employer's HR team manage the move with you?",
        a: "Yes. We work with HR and mobility teams on surveys, quotes, documentation and delivery, and report progress to both the employee and the company.",
      },
      {
        q: "Can I ship my car from the USA to Dubai?",
        a: "Vehicles can be shipped, but US export rules and UAE import and registration requirements both apply, including vehicle specifications. Check eligibility before you commit, and ask us for a separate vehicle quote.",
      },
    ],
  },

  // ───────────────────────── INDIA → CANADA ─────────────────────────
  {
    slug: "india-to-canada",
    origin: "india",
    destination: "canada",
    seo: {
      title: "India to Canada Courier & Cargo | Indo Canadian Cargo Man",
      description:
        "Send courier, cargo and household goods from India to Canada: student boxes, family parcels and full moves. CBSA basics, indicative pricing and a quick quote.",
    },
    h1: "Courier and Cargo from India to Canada",
    lede:
      "You can send courier parcels, student boxes, household goods and commercial cargo from India to Canada by courier, air or sea, arranged door to door through our carrier and partner network. Check an indicative price with the calculator, then request a quote.",
    services: ["courier", "small-package", "air", "ocean-lcl", "ocean-fcl", "relocation", "ecommerce"],
    shipmentInfo: [
      {
        title: "Who ships on this lane",
        body:
          "Students starting college in Canada send clothes, books and kitchen basics after they land. New permanent residents ship household goods to set up a home. Parents in India send food, festival items and gifts to children in Canada. Indian exporters and online sellers ship stock and samples to Canadian customers.",
      },
      {
        title: "Student boxes and family parcels",
        body:
          "Courier or air freight suits students: a few well-packed boxes of clothes, winter wear, books and utensils. Label each box with the student's Canadian address and phone number, and list contents specifically. Homemade and packaged foods are common in family parcels, but many are restricted in Canada; stick to commercially packed, labelled items and check before sending.",
      },
      {
        title: "Moving to Canada as a new resident",
        body:
          "New residents should prepare a complete list of everything they are bringing, split into goods arriving with them and goods to follow, with values and serial numbers. This list matters more than anything else in the move, because goods not on it can lose duty-free treatment. Sea freight is usually best for furniture and many cartons; air freight for what you need first.",
      },
      {
        title: "Restricted and prohibited items",
        body:
          "Canada restricts or prohibits meat, dairy, fresh fruit and vegetables, seeds and plants, many herbal and ayurvedic products, prescription drugs beyond personal quantities, firearms and weapons, and goods contaminated with soil. The Canadian Food Inspection Agency (CFIA) regulates food, plant and animal products. Spices, sweets and pickles in sealed commercial packs are more likely to clear, but check first.",
      },
    ],
    customs: [
      {
        title: "Settlers' effects for new permanent residents",
        body:
          "People entering Canada to establish residence for the first time can generally import personal and household effects free of duty and taxes when they owned, possessed and used the goods before arriving. Give your list to the border officer at your first point of entry, who completes Form BSF186. Check the current rules with the Canada Border Services Agency (CBSA).",
      },
      {
        title: "Goods to follow",
        body:
          "Household goods shipped separately qualify for duty- and tax-free entry only if they appear on the list you presented when you first arrived in Canada. Keep your BSF186 copy for the later clearance. The CBSA notes that goods to follow can still be subject to import restrictions, so food, plant and health products remain regulated.",
      },
      {
        title: "Students and courier parcels",
        body:
          "Courier parcels sent to students and families are assessed by the CBSA on arrival, and duty and taxes may apply depending on contents and value. Gifts are not automatically exempt. Food, plant and animal products also need to meet CFIA requirements, which you can check in CFIA's Automated Import Reference System.",
      },
      {
        title: "Export from India",
        body:
          "Exports leave India under the Central Board of Indirect Taxes and Customs (CBIC). Carriers ask senders for identity documents (KYC) for personal shipments. Commercial exporters need an Importer-Exporter Code from the Directorate General of Foreign Trade and a shipping bill filed through ICEGATE. Your forwarder or customs broker handles the filing.",
      },
    ],
    faqs: [
      {
        q: "What is the cheapest way to send a parcel from India to Canada?",
        a: "For a few kilograms, courier is usually simplest; for heavier shipments, air consolidation or sea freight lowers the cost per kilogram. The price depends on actual and volumetric weight. Use the calculator for an indicative figure, then request a quote.",
      },
      {
        q: "Can I send food from India to Canada?",
        a: "Some packaged foods are allowed, but meat, dairy, fresh produce and many homemade items are restricted or prohibited by the CFIA. Send commercially packed, labelled items and check CFIA's import rules first.",
      },
      {
        q: "How should a student ship belongings from India to Canada?",
        a: "Most students carry essentials in their luggage and send a few boxes of clothes, winter wear and books by courier or air after arriving. Label boxes clearly, list contents specifically and avoid restricted food and medicines.",
      },
      {
        q: "Do new permanent residents pay duty on household goods?",
        a: "Settlers can generally import goods they owned, possessed and used before arriving free of duty and taxes, provided they declare them at the first point of entry on Form BSF186. Check the current CBSA rules for your situation.",
      },
      {
        q: "Can I ship my household goods after I land in Canada?",
        a: "Yes, as goods to follow, as long as you listed them when you first entered Canada. Keep your BSF186 copy for the clearance.",
      },
      {
        q: "Can Indian online sellers ship to Canadian customers through you?",
        a: "Yes. We arrange consolidated air and sea freight and parcel shipments for sellers, with export and import documentation. See our e-commerce logistics service.",
      },
    ],
  },

  // ───────────────────────── INDIA → USA ─────────────────────────
  {
    slug: "india-to-usa",
    origin: "india",
    destination: "usa",
    seo: {
      title: "India to USA Courier & Cargo | Indo Canadian Cargo Man",
      description:
        "Courier, cargo and e-commerce shipments from India to the USA: parcels, commercial freight and personal effects. US customs basics and indicative pricing.",
    },
    h1: "Courier and Cargo from India to the USA",
    lede:
      "We arrange courier parcels, e-commerce shipments, commercial freight and personal effects from India to the USA by courier, air or sea through our carrier and partner network. Check an indicative price with the calculator, then request a quote.",
    services: ["courier", "small-package", "air", "ocean-lcl", "ocean-fcl", "relocation", "ecommerce"],
    shipmentInfo: [
      {
        title: "Who ships on this lane",
        body:
          "Indian exporters and online sellers ship apparel, handicrafts, home textiles, jewellery, spices and wellness products to US buyers and warehouses. Families send parcels to children studying or working in the US. Professionals moving on a US work assignment ship personal effects, and businesses send documents and samples.",
      },
      {
        title: "Selling into the US",
        body:
          "Sellers can ship parcels directly to customers or consolidate stock by air or sea into a US warehouse or fulfilment centre. Consolidation usually lowers the cost per unit and simplifies customs. US rules for low-value shipments changed in 2025, so review your model against the current CBP guidance before you price your products.",
      },
      {
        title: "Packing and labelling",
        body:
          "Use strong cartons and accurate dimensions, because air and courier pricing depend on volumetric weight. Every commercial shipment needs a clear invoice with product descriptions, values, quantities and country of origin. Products sold to consumers may also need US-compliant labelling, especially food, cosmetics and textiles.",
      },
      {
        title: "Restricted and regulated goods",
        body:
          "Several US agencies regulate imports alongside US Customs. The Food and Drug Administration covers food, cosmetics, supplements and medicines, and requires prior notice for food. Plant and animal products face US Department of Agriculture checks. Ayurvedic products, spices, seeds and sweets are frequently held, so check before you ship.",
      },
    ],
    customs: [
      {
        title: "Commercial and e-commerce imports",
        body:
          "Commercial goods are entered with US Customs and Border Protection (CBP), usually by a licensed customs broker for the importer of record. Duty depends on the product classification, value and origin, and tariff measures change, so check the current treatment with CBP or your broker. Ocean shipments also need an Importer Security Filing before loading.",
      },
      {
        title: "Parcels to family and students",
        body:
          "Personal parcels are assessed by CBP on arrival, and duty may apply depending on contents and value. Describe every item specifically and state a realistic value. Food and medicines face extra checks by the FDA and the US Department of Agriculture.",
      },
      {
        title: "Personal effects for a US move",
        body:
          "CBP allows household effects to enter free of duty when they were used abroad for at least one year and are not intended for another person or for sale. Clothing, electronics and jewellery count as personal effects under separate rules. Goods that arrive separately are declared on CBP Form 3299. Check the current rules with CBP.",
      },
      {
        title: "Export from India",
        body:
          "Exports leave India under the Central Board of Indirect Taxes and Customs (CBIC). Commercial exporters need an Importer-Exporter Code from the Directorate General of Foreign Trade and a shipping bill filed through ICEGATE. Carriers ask for identity documents (KYC) from senders of personal shipments.",
      },
    ],
    faqs: [
      {
        q: "How much does courier from India to the USA cost per kg?",
        a: "It depends on the actual and volumetric weight, the service level and the destination ZIP code. Use the calculator for an indicative figure, then request a quote to confirm it.",
      },
      {
        q: "Can I ship e-commerce orders from India directly to US customers?",
        a: "Yes, either as individual parcels or by consolidating stock into a US warehouse. US rules for low-value shipments changed in 2025, so check current CBP guidance and compare both models before you scale.",
      },
      {
        q: "Can I send Indian food or spices to the USA?",
        a: "Some commercially packed foods are allowed, but they are subject to FDA rules, including prior notice for food. Fresh produce, meat and some seeds are restricted. Check before you send.",
      },
      {
        q: "Do I need a US customs broker?",
        a: "For commercial shipments, the importer of record usually uses a licensed US customs broker. We coordinate the broker as part of the shipment, or arrange one through our partner network.",
      },
      {
        q: "Can I send ayurvedic medicines to the USA?",
        a: "Ayurvedic products are regulated by the FDA and are often detained, particularly those making health claims or containing metals. Check the current FDA rules before shipping.",
      },
    ],
  },

  // ───────────────────────── INDIA → DUBAI ─────────────────────────
  {
    slug: "india-to-dubai",
    origin: "india",
    destination: "dubai",
    seo: {
      title: "India to Dubai Courier & Cargo | Indo Canadian Cargo Man",
      description:
        "Send courier and cargo from India to Dubai and the UAE: parcels, commercial freight and relocation shipments. UAE customs basics and indicative pricing.",
    },
    h1: "Courier and Cargo from India to Dubai",
    lede:
      "We arrange courier parcels, commercial cargo and relocation shipments from India to Dubai and the wider UAE by courier, air or sea through our carrier and partner network. Check an indicative price with the calculator, then request a quote.",
    services: ["courier", "small-package", "air", "ocean-lcl", "ocean-fcl", "relocation"],
    shipmentInfo: [
      {
        title: "Who ships on this lane",
        body:
          "This is one of the busiest short-haul lanes for Indian trade. Indian businesses ship foodstuffs, textiles, garments, building materials and machinery to UAE buyers and traders. Professionals moving to the UAE for work ship personal effects and household goods. Families send parcels and festival items to relatives working in the Gulf.",
      },
      {
        title: "Commercial cargo",
        body:
          "Sea freight suits regular commercial volume, either as shared container space (LCL) or full containers (FCL), while air freight suits perishables, samples and urgent orders. The UAE buyer usually acts as importer and must be registered with customs. Make sure the invoice, packing list and certificate of origin match exactly, because mismatches are the most common cause of delay.",
      },
      {
        title: "Relocating to the UAE",
        body:
          "Professionals moving from India to Dubai usually ship a smaller household than moves from North America, often by shared container space or air freight. Prepare a written list of the goods and keep them to used personal effects, which Dubai Customs treats more favourably than new goods.",
      },
      {
        title: "Restricted and prohibited items",
        body:
          "The UAE restricts medicines, e-cigarettes, cosmetics, food products, alcohol and wireless devices, and bans narcotics, gambling equipment and counterfeit goods. Some medicines common in India are controlled in the UAE, and food imports are subject to municipal food-safety requirements. Check before packing, especially for food and medicine.",
      },
    ],
    customs: [
      {
        title: "Commercial imports into Dubai",
        body:
          "Commercial goods are cleared by Dubai Customs for an importer registered with customs, usually through a licensed clearing agent. Duty and VAT apply according to UAE rules, and restricted goods need prior approval from their named authority. Check the current requirements with Dubai Customs and the UAE federal customs authority (ICP).",
      },
      {
        title: "Personal effects for new residents",
        body:
          "Dubai Customs exempts used personal and household effects after inspection when they are used, in household quantities, in the name of the person moving, and supported by proof of work and residence in the UAE. New items are dutiable. Check the current rules with Dubai Customs.",
      },
      {
        title: "Food and medicines",
        body:
          "Medicines need approval from the UAE Ministry of Health and Prevention, and food products must meet UAE food-safety requirements, which in Dubai are overseen by Dubai Municipality. Personal parcels containing food or medicine are the most likely to be held, so declare them accurately or leave them out.",
      },
      {
        title: "Export from India",
        body:
          "Exports leave India under the Central Board of Indirect Taxes and Customs (CBIC). Commercial exporters need an Importer-Exporter Code from the Directorate General of Foreign Trade and a shipping bill filed through ICEGATE. Carriers ask for identity documents (KYC) from senders of personal parcels.",
      },
    ],
    faqs: [
      {
        q: "How much does cargo from India to Dubai cost per kg?",
        a: "It depends on the mode, the actual and volumetric weight, and pickup and delivery locations. Sea freight is priced by cubic metre or container. Use the calculator for an indicative figure, then request a quote.",
      },
      {
        q: "Who needs to be the importer for commercial goods in Dubai?",
        a: "Usually the UAE buyer, who must be registered with customs. If you sell on delivered terms, you will need an arrangement with a registered importer or clearing agent. We coordinate this through our partner network.",
      },
      {
        q: "Can I send Indian sweets and food to family in Dubai?",
        a: "Some commercially packed foods are accepted, but food is regulated in the UAE and parcels with food are often inspected. Avoid homemade and perishable items, and check before sending.",
      },
      {
        q: "Can I take my medicines from India to the UAE?",
        a: "Some medicines available in India are controlled in the UAE. Check with the UAE Ministry of Health and Prevention before shipping or carrying them, and keep prescriptions with you.",
      },
      {
        q: "Do you deliver across the UAE, not just Dubai?",
        a: "Yes. Shipments clearing in Dubai can be delivered onward to Abu Dhabi, Sharjah and other emirates through our partner network.",
      },
    ],
  },

  // ───────────────────────── DUBAI → CANADA ─────────────────────────
  {
    slug: "dubai-to-canada",
    origin: "dubai",
    destination: "canada",
    seo: {
      title: "Dubai to Canada Shipping & Moving | Indo Canadian Cargo Man",
      description:
        "Moving from Dubai to Canada: household goods by sea, urgent items by air and parcels by courier. CBSA settler and goods-to-follow basics, plus a quote request.",
    },
    h1: "Moving and Shipping from Dubai to Canada",
    lede:
      "Moving from Dubai to Canada usually means household goods by sea, essentials by air and documents by courier, arranged door to door through our carrier and partner network. Check an indicative price with the calculator, then request a relocation quote.",
    services: ["courier", "small-package", "air", "ocean-lcl", "ocean-fcl", "relocation"],
    shipmentInfo: [
      {
        title: "Who ships on this lane",
        body:
          "Many UAE residents, including long-term expatriate families from India and elsewhere, move to Canada as new permanent residents. Canadians returning after a posting in the Gulf bring their households home. Smaller volumes include parcels to family and commercial cargo from Dubai traders to Canadian buyers.",
      },
      {
        title: "Your list comes first",
        body:
          "Write a complete list of what you are bringing to Canada before you pack, split into goods arriving with you and goods to follow, with values and serial numbers. Present it when you first land. Goods missing from the list may not qualify for duty-free entry later, which is the most expensive mistake on this lane.",
      },
      {
        title: "Packing for a long sea journey and a Canadian winter",
        body:
          "Sea shipments from the Gulf to Canada travel long distances and through big temperature changes. Pack in strong cartons, protect wood and electronics from moisture, and avoid shipping liquids that can freeze. Clean outdoor furniture, bicycles and garden tools thoroughly, because Canada restricts goods contaminated with soil.",
      },
      {
        title: "Restricted items entering Canada",
        body:
          "The Canada Border Services Agency (CBSA) restricts or prohibits firearms and weapons, food, plant and animal products, prescription drugs beyond personal use, used mattresses, firewood and goods contaminated with soil. Vehicles bought outside the United States generally face strict Transport Canada import conditions, so check before shipping a car from the UAE.",
      },
    ],
    customs: [
      {
        title: "Settlers' effects for new residents",
        body:
          "People establishing residence in Canada for the first time can generally import personal and household effects free of duty and taxes if they owned, possessed and used them before arriving. Give your list to the border officer at your first point of entry, who completes Form BSF186. Check the current rules with the Canada Border Services Agency (CBSA).",
      },
      {
        title: "Goods to follow from Dubai",
        body:
          "Most households from Dubai arrive after their owners, as goods to follow. They qualify for duty- and tax-free entry only if they were on the list you presented on arrival, and you need your BSF186 copy to clear them. Goods to follow may still be subject to import restrictions.",
      },
      {
        title: "Canadians returning from the Gulf",
        body:
          "Canadians returning after a continuous absence of one year or more are treated as former residents under separate CBSA rules, including ownership and use requirements and limits on high-value items. Read the CBSA's moving or returning to Canada guidance before you plan your shipment.",
      },
      {
        title: "Export from Dubai",
        body:
          "Exports from Dubai are declared to Dubai Customs, which your forwarder handles as part of the move. Plan your residence visa cancellation, final utility bills and tenancy handover around the packing date, as you will need access to your home and your documents until the shipment leaves.",
      },
    ],
    faqs: [
      {
        q: "How much does it cost to move from Dubai to Canada?",
        a: "It depends on the volume, the container option, your Dubai address and delivery city in Canada. Use the calculator for an indicative figure and request a relocation quote for a confirmed price.",
      },
      {
        q: "Can I ship my goods to Canada after I land as a new PR?",
        a: "Yes, as goods to follow, provided you listed them on arrival and the officer recorded them on Form BSF186. Keep your copy for the clearance.",
      },
      {
        q: "Can I bring my car from Dubai to Canada?",
        a: "Usually not without difficulty. Vehicles from outside the United States face strict Transport Canada conditions. Check eligibility with Transport Canada before you consider shipping a car.",
      },
      {
        q: "What should I not pack for Canada?",
        a: "Leave out food, plants, soil-covered items, firewood, used mattresses, weapons and large quantities of medicine. Clean outdoor items thoroughly. Ask us about anything you are unsure of.",
      },
      {
        q: "Which Canadian cities can you deliver to?",
        a: "Delivery is arranged through our partner network across Canada. Share your destination postal code and we confirm coverage with your quote.",
      },
    ],
  },

  // ───────────────────────── DUBAI → USA ─────────────────────────
  {
    slug: "dubai-to-usa",
    origin: "dubai",
    destination: "usa",
    seo: {
      title: "Dubai to USA Shipping & Moving | Indo Canadian Cargo Man",
      description:
        "Ship cargo, parcels and household goods from Dubai to the USA by air or sea. US customs basics for returning residents, indicative pricing and a quote request.",
    },
    h1: "Shipping and Moving from Dubai to the USA",
    lede:
      "We arrange household moves, commercial cargo and parcels from Dubai to the USA by sea, air or courier through our carrier and partner network. Check an indicative price with the calculator, then request a quote.",
    services: ["courier", "small-package", "air", "ocean-lcl", "ocean-fcl", "relocation"],
    shipmentInfo: [
      {
        title: "Who ships on this lane",
        body:
          "Americans returning after a posting in the Gulf move their households home. Green card holders and new immigrants from the UAE relocate with their families. Dubai traders ship commercial goods to US buyers, and individuals send parcels and documents to family.",
      },
      {
        title: "Planning a move to the US",
        body:
          "Start with an itemised inventory with values, and separate household effects from personal effects such as clothing, jewellery and electronics, because US Customs treats them under different rules. Keep evidence of how long you have used major items abroad. UAE appliances use a different voltage and plug from the US, so many families sell them before leaving.",
      },
      {
        title: "Packing and wood packaging",
        body:
          "Pack in strong cartons and crate artwork, mirrors and stone tabletops. Wooden crates and pallets entering the US must meet ISPM 15 heat-treatment rules and carry the mark. Clean outdoor items, as soil and plant material are restricted by US agriculture inspectors.",
      },
      {
        title: "Restricted and regulated goods",
        body:
          "US Customs and partner agencies regulate food, plants, animal products, medicines, firearms, alcohol, and items made from protected species. Dates and other food gifts are common in Gulf shipments; commercially packed items are more likely to clear, but check first. Vehicles must meet US Environmental Protection Agency and Department of Transportation standards.",
      },
    ],
    customs: [
      {
        title: "Household effects into the US",
        body:
          "US Customs and Border Protection (CBP) allows household effects to enter free of duty when they were used abroad for at least one year and are not intended for another person or for sale. Clothing, jewellery, cameras, electronics and vehicles are personal effects under separate rules, and vehicles are dutiable. Check the current rules with CBP.",
      },
      {
        title: "CBP Form 3299 and ocean filings",
        body:
          "Household goods that arrive separately from you are declared on CBP Form 3299. Ocean shipments into the US also need an Importer Security Filing before the cargo is loaded abroad. Your forwarder and US customs broker prepare these, but you sign the declaration, so check the inventory carefully.",
      },
      {
        title: "Commercial cargo",
        body:
          "Commercial goods from Dubai are entered with CBP by a licensed customs broker for the importer of record. Duty depends on classification and the country of origin, not the country of shipment, so goods re-exported from Dubai keep their original origin. Check the current treatment with CBP or your broker.",
      },
      {
        title: "Export from Dubai",
        body:
          "Exports from Dubai are declared to Dubai Customs, which your forwarder handles. Time your residence visa cancellation and tenancy handover so that you still have access to your home and documents on packing day.",
      },
    ],
    faqs: [
      {
        q: "How much does it cost to ship household goods from Dubai to the USA?",
        a: "It depends on the volume, the container option, the US delivery state and the access at both homes. Use the calculator for an indicative figure, then request a relocation quote.",
      },
      {
        q: "Do returning Americans pay duty on household goods?",
        a: "CBP allows household effects used abroad for at least one year to enter duty-free when they are not for sale or for another person. Personal effects and vehicles follow separate rules. Check the current CBP rules.",
      },
      {
        q: "What is CBP Form 3299?",
        a: "It is the US Customs declaration for free entry of unaccompanied articles, used when personal and household effects arrive separately from their owner.",
      },
      {
        q: "Can I ship my car from Dubai to the USA?",
        a: "Only if it meets US EPA and Department of Transportation standards, or qualifies for an exemption. Many Gulf-specification vehicles do not, so check before you ship.",
      },
      {
        q: "Can Dubai traders ship commercial goods to US buyers through you?",
        a: "Yes. We arrange air and sea freight with the documentation the US importer of record and broker need. Remember that US duty depends on the goods' country of origin.",
      },
    ],
  },

  // ───────────────────────── DUBAI → INDIA ─────────────────────────
  {
    slug: "dubai-to-india",
    origin: "dubai",
    destination: "india",
    seo: {
      title: "Dubai to India Cargo & Courier | Indo Canadian Cargo Man",
      description:
        "Door-to-door cargo and courier from Dubai to India, plus household goods for families moving home. TR and baggage basics, indicative pricing and a quote.",
    },
    h1: "Cargo and Courier from Dubai to India",
    lede:
      "We arrange door-to-door cargo, courier parcels and household moves from Dubai to India by air or sea through our carrier and partner network. Check an indicative price with the calculator, then request a quote.",
    services: ["courier", "small-package", "air", "ocean-lcl", "ocean-fcl", "relocation"],
    shipmentInfo: [
      {
        title: "Who ships on this lane",
        body:
          "Indian families working in the UAE send door-to-door cargo boxes home throughout the year, especially before festivals and family events. Families returning to India after years in the Gulf move their households under Transfer of Residence. Traders and businesses ship commercial cargo between the two markets.",
      },
      {
        title: "Door-to-door cargo boxes",
        body:
          "Cargo boxes from the Gulf are usually priced by weight and box size, so pack them full but within the stated limits. Clothing, household goods and packaged gifts are typical contents. Write a specific contents list and a realistic value, include the receiver's full address with PIN code, and expect carriers to ask for sender and receiver KYC documents.",
      },
      {
        title: "Moving home from the Gulf",
        body:
          "Returning families usually ship furniture and most cartons by sea and a few essentials by air. Keep the household shipment to used goods, and book packing around your final flight, because Indian Customs links unaccompanied baggage to your arrival. Settle your UAE tenancy, utilities and visa cancellation in an order that leaves access to your home on packing day.",
      },
      {
        title: "Restricted and prohibited items",
        body:
          "Gold beyond personal jewellery is the item most often questioned on this lane, along with large quantities of new electronics, which may be treated as commercial. Drones, satellite phones, firearms, narcotics and meat or plant products are restricted or prohibited in India. Check anything unusual before you pack.",
      },
    ],
    customs: [
      {
        title: "Transfer of Residence for returning families",
        body:
          "Indian residents returning after living abroad can bring used personal and household effects under the Transfer of Residence provisions of the Baggage Rules, administered by the Central Board of Indirect Taxes and Customs (CBIC) and revised in 2026. Eligibility depends on your time abroad and visits to India, and the duty-free limits are set in the current rules. Check the current rules with CBIC, and read our Transfer of Residence guide.",
      },
      {
        title: "Cargo boxes and gifts",
        body:
          "Cargo boxes and courier parcels sent to India are assessed by Indian Customs, and duty and tax may apply depending on contents and value. Shipments that look commercial, such as many identical new items, are treated as trade goods. Gold and jewellery are closely examined. Declare accurately to avoid delays.",
      },
      {
        title: "Documents for Indian clearance",
        body:
          "For a household move, expect your passport with arrival stamps, proof of residence in the UAE (such as your residence visa and cancellation papers), the Bill of Lading or Air Waybill, a detailed packing list and a baggage declaration. Filings go through ICEGATE, CBIC's e-filing portal, usually via a customs broker.",
      },
      {
        title: "Export from Dubai",
        body:
          "Exports from Dubai are declared to Dubai Customs, which your forwarder handles. Commercial exporters must be registered with customs and provide an invoice and packing list. For personal moves, the forwarder prepares the export paperwork from your inventory.",
      },
    ],
    faqs: [
      {
        q: "How much does door-to-door cargo from Dubai to India cost?",
        a: "It depends on weight, box size, mode and delivery PIN code. Use the calculator for an indicative figure, then request a quote to confirm it.",
      },
      {
        q: "Can I send gold from Dubai to India by cargo?",
        a: "Gold is closely regulated and heavily examined by Indian Customs, and most carriers do not accept it in cargo boxes. Check the current CBIC rules before sending any gold or jewellery.",
      },
      {
        q: "Can I bring my household goods back to India under TR?",
        a: "If you meet the eligibility conditions in the current Baggage Rules, used household goods and personal effects can be cleared under Transfer of Residence within the set limits. Check with CBIC and read our TR guide.",
      },
      {
        q: "Should I ship by sea or air from Dubai to India?",
        a: "Sea freight suits furniture and many cartons, because it is priced by volume. Air freight and courier suit smaller, urgent shipments. Use the calculator to compare modes.",
      },
      {
        q: "Do you deliver to smaller towns in Kerala, Punjab and other states?",
        a: "Delivery is arranged door to door through our partner network, including smaller towns. Share the destination PIN code with your quote request to confirm coverage.",
      },
    ],
  },
];
