# SEO plan: Indo Canadian Cargo Man (demo)

Owner: forge-seo-strategist · Date: 2026-12-12 · Standard: `framework/standards/seo.md` · Mode: demo (whole site `noindex`; this plan is written so the real build can index it unchanged)

Canonical origin (demo): `https://www.kushbatra.com/website/indo-canadian-cargo-man` + path, no trailing slash. All paths below are relative to that base. When the client domain goes live, every path keeps its shape (1:1 move, so the redirect map is one rule: `/website/indo-canadian-cargo-man/:path* -> https://<client-domain>/:path*`).

## 0. Method and honesty notes

- **No keyword tool connected** (no Ahrefs/Semrush/Similarweb/Search Console). Every volume is an **estimated tier** (H / M / L) based on how the queries are phrased in live results, how many competitors build dedicated pages for them, and corridor size. Treat tiers as relative, not as numbers. Replace them with tool data before the real build.
- **SERP features:** the web search tool used here does not render a Google results page, so AI Overview, People-also-ask and local-pack presence is **not verified**. Where a row says "AIO likely", that is a judgement from the query type (how-to/rules questions usually trigger AI Overviews; "courier X to Y" transactional queries usually show ads, carrier pages and calculators). Verify in an incognito Google SERP for CA, US, IN and AE before launch.
- **No existing site was inventoried** (client URL not confirmed), so there is no migration map yet. See Open questions.
- Competitor page types seen on the route SERPs (Dec 2026 searches): carrier route pages (DHL "shipping to India", Meest "delivery Canada to India" with per-kg rates), aggregator route calculators (Easyship `/shipping-rate-calculator/canada-to-india`), trade-lane pages (iContainers `/trade-lane/canada-to-india/`), destination guides from movers (Seven Seas Worldwide, Schumacher Cargo) and long-tail mover articles (SDC International: "moving from USA to Dubai", "how long to ship household goods USA to Dubai", "cost of shipping household goods USA to Dubai"). **What wins:** one dedicated page per direction that combines a direct answer, modes, a price signal or calculator, customs/documents and a quote CTA. Nobody combines all four markets in one network: that is our gap.

### Keyword clusters (estimated tiers, dominant intent, winning content type)

| Cluster | Example real phrasings | Est. tier | Intent | What wins the SERP | SERP features (unverified) | Our page |
|---|---|---|---|---|---|---|
| India <-> Canada courier/cargo | "courier from india to canada", "shipping from canada to india", "cargo to india from canada", "canada to india cargo per kg" | H | commercial / transactional | Route page with per-kg price signal, carrier pages, calculators | Ads, carrier sitelinks; AIO possible on "how much" variants | `/routes/canada-to-india`, `/routes/india-to-canada` |
| India <-> USA courier/cargo | "courier from india to usa", "shipping from usa to india" | H | commercial | Carrier + aggregator route pages | Ads; AIO on cost questions | `/routes/india-to-usa`, `/routes/usa-to-india` |
| Gulf <-> India cargo | "cargo from dubai to india", "dubai to india cargo door to door", "courier from india to dubai" | H (in UAE/IN) | commercial | Local cargo companies, per-kg tables | Local pack in Dubai for "cargo company" variants | `/routes/dubai-to-india`, `/routes/india-to-dubai` |
| Relocation to/from Dubai | "moving from usa to dubai", "moving from canada to dubai", "moving from dubai to canada" | L–M | commercial | Mover guides (timeline, cost, customs) | AIO likely (how long / how much) | `/routes/usa-to-dubai`, `/routes/canada-to-dubai`, `/routes/dubai-to-canada`, `/routes/dubai-to-usa` |
| Canada <-> USA cross-border | "shipping from canada to usa", "moving from usa to canada", "ltl freight canada to usa" | H, but carrier-dominated | commercial | Canada Post/UPS/FedEx for parcels; truckers for LTL; movers for moves | Ads, carrier sitelinks, AIO on "moving" questions | `/routes/canada-to-usa`, `/routes/usa-to-canada` (angle: freight + moves, not parcels) |
| India returnee rules | "transfer of residence india", "tr baggage rules", "unaccompanied baggage india" | M | informational | Government (CBIC) PDFs, immihelp-style explainers | AIO likely; PAA likely | `/insights/transfer-of-residence-india` |
| Pricing mechanics | "how to calculate cbm for shipping", "volumetric weight calculation", "cbm to cft" | M | informational / tool | Calculators + DHL-style explainers | AIO very likely; calculator-heavy | `/insights/cbm-vs-per-kg-shipping-cost` + `/pricing-calculator` |
| UAE move rules | "shipping household goods to dubai", "uae customs personal effects" | L–M | informational | Mover guides | AIO likely | `/insights/moving-to-dubai-shipping-household-goods` |
| Service generics | "air freight services", "ocean freight services", "international movers", "international courier services" | H but very competitive | commercial | Large forwarders, directories | Ads, local pack for "near me" | `/services/*` (rank via route + market modifiers, not head terms) |
| Market generics | "international shipping company canada", "cargo company in dubai", "international cargo services india" | M | commercial / local | Local pack + company sites | Local pack | `/countries/*` + `/offices/*` (GBP needed) |
| Brand/navigational | "indo canadian cargo man", "+ contact / office / whatsapp" | L (brand) | navigational | Our own site + GBP | Knowledge panel if GBP verified | `/`, `/about`, `/contact`, `/offices/*` |

Note: a plain search for the brand name returned no page for the company (results were about unrelated "Indo-Canadian" topics). Entity signals (GBP, consistent NAP, `sameAs`) are therefore a launch priority for the real build.

## 1. URL scheme (decision)

| Pattern | Example | Why |
|---|---|---|
| `/services/<slug>` | `/services/air-freight` | Groups 7 verticals under one folder (clean breadcrumbs, one sitemap section). Slugs are the head term only: `international-relocation`, `air-freight`, `ocean-freight`, `road-transportation`, `courier`, `ecommerce-logistics`, `commercial-cargo`. `courier` not `courier-small-packages`: shorter, and "small packages" lives in the H1. |
| `/countries/<country>` | `/countries/india` | Matches the menu label "Countries & Destinations". Keys `canada`, `usa`, `india`, `dubai`. |
| `/routes/<from>-to-<to>` | `/routes/canada-to-india` | Flat, so the slug reads exactly like the query ("canada to india"). Flat beats `/countries/canada/to-india` because each route belongs equally to two countries; nesting it under one would imply a parent it does not have. Directional, 12 pages, never merged. |
| `dubai` as the key, not `uae` | `/routes/usa-to-dubai` | Searchers in this niche write "Dubai" far more than "UAE" in route queries (estimate; every competitor route page found uses "Dubai"). It also matches `CountryId` in `src/lib/pricing.ts`, so one key works across hubs, routes, offices and calculator params. "UAE" goes in H1s, titles and copy. |
| `/offices/<country>` | `/offices/canada` | Country, not city, because cities for US/India/Dubai are unconfirmed and URLs must be stable. The city goes in the H1 and title once verified. A second office in one country later gets `/offices/<country>-<city>`. |
| `/pricing-calculator` | `?from=canada&to=india&service=courier` | Matches the menu label and the "shipping cost calculator" phrasing. Params only prefill; canonical is always the clean URL. |
| `/quote`, `/quote/relocation`, `/quote/courier`, `/quote/freight` | `/quote/courier?from=india&to=canada` | `/quote` is the indexable chooser and the target of the "Contact Us / Get a Quote" menu item. The 3 form pages are `noindex,follow` (thin forms that would compete with service pages). |
| `/contact` | | Separate from `/quote`: different intent (reach us vs price my shipment). |
| `/insights`, `/insights/<slug>` | `/insights/transfer-of-residence-india` | Matches the "Industry Insights" label. No dates, no categories in the URL. |
| `/about`, `/offices`, `/services`, `/countries`, `/privacy`, `/terms` | | Hubs and utility pages. `/services` is not a menu label, but it is the breadcrumb parent and the dropdown heading link. |
| `/admin/rates` | | Demo rate editor. `noindex,nofollow`, not linked, not in the sitemap. Real build: behind auth. |
| No `/routes` index | | `/countries` hosts the full 4x3 route matrix, so a separate `/routes` page would duplicate it. If the host supports it, 301 `/routes` -> `/countries`; otherwise it returns 404 (acceptable: it is never linked). |

Rules: lowercase, hyphenated, ASCII only, no trailing slash, no `.html`, no dates, no IDs. Every indexable page is at most 2 clicks from home: the mega-menu reaches services, country hubs and the calculator, and the footer route matrix links all 12 routes from every page.

Total: **45 pages** (41 indexable, 4 noindex: 3 quote forms + admin).

## 2. Page table (every page)

Titles are 60 characters or fewer including " | Indo Canadian Cargo Man" (25 chars), so the full brand fits everywhere and no short brand is needed. Meta descriptions are 140–160 characters (generated and length-checked). The content writer owns final `meta` and may edit it, but must keep the primary query at the front of the title. Est. tier = estimated relative volume, not tool data.

| # | Path | H1 | Primary query (est. tier) | Secondary queries | Intent | Title (chars) | Meta description (chars) | Schema | Key internal links |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `/` | One Partner. Every Shipment. Across Every Border. | international shipping and relocation company (M (brand + generic)) | indo canadian cargo man; canada india cargo company; international movers canada india usa dubai | navigational | Global Relocation & Freight \| Indo Canadian Cargo Man (53) | Relocation, air and ocean freight, courier and e-commerce logistics across Canada, the USA, India and Dubai. Check indicative pricing or request a quote. (153) | Organization, WebSite | `/services` `/countries` `/routes/canada-to-india` `/routes/india-to-canada` `/pricing-calculator` `/quote` `/offices` `/insights` `/about` |
| 2 | `/about` | About Indo Canadian Cargo Man | indo canadian cargo man (brand) | indo canadian cargo man reviews; who is indo canadian cargo man | navigational | About Us \| Indo Canadian Cargo Man (34) | Who we are, the four markets we serve and how we handle relocation, freight and courier shipments between Canada, the USA, India and Dubai. Meet the team. (154) | AboutPage, Organization, BreadcrumbList | `/offices` `/services` `/countries` `/contact` |
| 3 | `/services` | Relocation, Freight & Logistics Services | international logistics services (L) | freight and relocation services; shipping services canada india usa uae | commercial | Logistics & Relocation Services \| Indo Canadian Cargo Man (57) | Seven services, one partner: relocation, air freight, ocean freight, road, courier, e-commerce logistics and commercial cargo across four markets. Compare them. (160) | CollectionPage, BreadcrumbList | `/services/international-relocation` `/services/air-freight` `/services/ocean-freight` `/services/road-transportation` `/services/courier` `/services/ecommerce-logistics` `/services/commercial-cargo` `/quote` |
| 4 | `/services/international-relocation` | International Relocation & Moving | international relocation services (M–H) | international movers; overseas moving company; corporate relocation services | commercial | International Relocation & Moving \| Indo Canadian Cargo Man (59) | Door-to-door international moves for families, NRIs and corporate transferees between Canada, the USA, India and Dubai: packing, freight, customs and delivery. (159) | Service, BreadcrumbList | `/services` `/quote/relocation` `/routes/canada-to-india` `/routes/usa-to-dubai` `/routes/india-to-canada` `/services/ocean-freight` `/insights/transfer-of-residence-india` `/insights/moving-to-dubai-shipping-household-goods` `/countries` |
| 5 | `/services/air-freight` | Air Freight Services | air freight services (M–H) | international air cargo; air freight forwarder; air cargo to india | commercial | Air Freight Services \| Indo Canadian Cargo Man (46) | Air cargo for time-sensitive personal and commercial shipments across Canada, the USA, India and Dubai. Chargeable weight explained, and indicative pricing. (156) | Service, BreadcrumbList | `/services` `/quote/freight` `/pricing-calculator` `/insights/cbm-vs-per-kg-shipping-cost` `/services/ocean-freight` `/services/commercial-cargo` `/routes/canada-to-india` `/routes/india-to-usa` `/countries` |
| 6 | `/services/ocean-freight` | Ocean Freight: LCL & FCL Shipping | ocean freight services (M–H) | sea freight shipping; lcl shipping; fcl container shipping | commercial | Ocean Freight: LCL & FCL Shipping \| Indo Canadian Cargo Man (59) | Sea freight for household goods and commercial cargo: shared LCL by the cubic metre or full 20ft and 40ft containers between Canada, the USA, India and Dubai. (158) | Service, BreadcrumbList | `/services` `/quote/freight` `/pricing-calculator` `/insights/cbm-vs-per-kg-shipping-cost` `/services/air-freight` `/services/international-relocation` `/routes/canada-to-india` `/routes/dubai-to-india` `/countries` |
| 7 | `/services/road-transportation` | Road Transportation: Canada–USA Cross-Border Trucking | cross border trucking canada usa (M–H) | ltl freight canada to usa; ftl trucking canada usa; cross border freight | commercial | Canada–USA Cross-Border Trucking \| Indo Canadian Cargo Man (58) | LTL pallets and full truckloads between Canada and the USA, plus domestic road legs that connect air and ocean shipments to your door. Request a freight quote. (159) | Service, BreadcrumbList | `/services` `/quote/freight` `/routes/canada-to-usa` `/routes/usa-to-canada` `/services/commercial-cargo` `/services/ecommerce-logistics` `/countries/canada` `/countries/usa` `/countries` |
| 8 | `/services/courier` | International Courier & Small Packages | international courier services (M–H) | send parcel to india; international courier for documents; small package shipping international | commercial | International Courier Services \| Indo Canadian Cargo Man (56) | Send documents, parcels and boxes between Canada, the USA, India and Dubai. Per-kg and per-box pricing, packing guidance and a courier quote in one form. (153) | Service, BreadcrumbList | `/services` `/quote/courier` `/pricing-calculator` `/routes/canada-to-india` `/routes/india-to-canada` `/routes/india-to-usa` `/routes/dubai-to-india` `/insights/cbm-vs-per-kg-shipping-cost` `/countries` |
| 9 | `/services/ecommerce-logistics` | E-commerce Logistics & Cross-Border Fulfilment | cross border ecommerce logistics (M–H) | international ecommerce shipping; ship from india to usa for online sellers; ecommerce fulfilment canada usa | commercial | Cross-Border E-commerce Logistics \| Indo Canadian Cargo Man (59) | Cross-border shipping for online sellers between India, Canada, the USA and Dubai: consolidated freight, parcel injection and customs paperwork. (144) | Service, BreadcrumbList | `/services` `/quote/freight` `/services/courier` `/services/air-freight` `/routes/india-to-usa` `/routes/india-to-canada` `/routes/canada-to-usa` `/countries` |
| 10 | `/services/commercial-cargo` | Commercial Cargo & Freight Forwarding | commercial cargo shipping (M–H) | freight forwarding company; b2b freight forwarding; international pallet shipping | commercial | Commercial Cargo Shipping \| Indo Canadian Cargo Man (51) | Freight forwarding for businesses: pallets, machinery, retail stock and project cargo by air, sea and road across Canada, the USA, India and the UAE. (149) | Service, BreadcrumbList | `/services` `/quote/freight` `/services/air-freight` `/services/ocean-freight` `/services/road-transportation` `/countries` `/insights/cbm-vs-per-kg-shipping-cost` `/countries` |
| 11 | `/countries` | Countries & Destinations | shipping between canada usa india and uae (L) | international shipping routes; canada india usa dubai cargo | commercial | Countries & Shipping Routes \| Indo Canadian Cargo Man (53) | Four markets, twelve directional routes. Choose where you are shipping from and to for services, customs guidance, indicative pricing and a quote request. (154) | CollectionPage, BreadcrumbList | `/countries/canada` `/countries/usa` `/countries/india` `/countries/dubai` `/routes/canada-to-india` `/routes/canada-to-usa` `/routes/canada-to-dubai` `/routes/usa-to-canada` `/routes/usa-to-india` `/routes/usa-to-dubai` `/routes/india-to-canada` `/routes/india-to-usa` `/routes/india-to-dubai` `/routes/dubai-to-canada` `/routes/dubai-to-usa` `/routes/dubai-to-india` `/pricing-calculator` |
| 12 | `/countries/canada` | Canada: Shipping, Freight & Relocation | international shipping company canada (M) | freight forwarder canada; cargo company brampton; international movers canada | commercial | International Shipping in Canada \| Indo Canadian Cargo Man (58) | Shipping, freight and relocation to and from Canada: routes to India, the USA and Dubai, CBSA import basics, our Canada office and a quote request. (147) | Service, BreadcrumbList | `/countries` `/routes/canada-to-usa` `/routes/usa-to-canada` `/routes/canada-to-india` `/routes/india-to-canada` `/routes/canada-to-dubai` `/routes/dubai-to-canada` `/offices/canada` `/services/international-relocation` `/services/courier` `/services/air-freight` `/services/ocean-freight` `/services/road-transportation` `/pricing-calculator?from=canada` |
| 13 | `/countries/usa` | USA: Shipping, Freight & Relocation | international shipping company usa (M) | freight forwarder usa; international movers usa; ship from usa overseas | commercial | International Shipping in the USA \| Indo Canadian Cargo Man (59) | Shipping, freight and relocation to and from the USA: routes to Canada, India and Dubai, US customs basics, our US office and a quote in minutes. (145) | Service, BreadcrumbList | `/countries` `/routes/usa-to-canada` `/routes/canada-to-usa` `/routes/usa-to-india` `/routes/india-to-usa` `/routes/usa-to-dubai` `/routes/dubai-to-usa` `/offices/usa` `/services/international-relocation` `/services/courier` `/services/air-freight` `/services/ocean-freight` `/services/road-transportation` `/pricing-calculator?from=usa` |
| 14 | `/countries/india` | India: Shipping, Cargo & Relocation | international cargo services india (M) | international courier from india; freight forwarder india; nri relocation services | commercial | International Cargo Services India \| Indo Canadian Cargo Man (60) | International cargo, courier and relocation to and from India: routes to Canada, the USA and Dubai, Indian customs and TR basics, office and quotes. (148) | Service, BreadcrumbList | `/countries` `/routes/india-to-canada` `/routes/canada-to-india` `/routes/india-to-usa` `/routes/usa-to-india` `/routes/india-to-dubai` `/routes/dubai-to-india` `/offices/india` `/services/international-relocation` `/services/courier` `/services/air-freight` `/services/ocean-freight` `/pricing-calculator?from=india` |
| 15 | `/countries/dubai` | Dubai & UAE: Shipping, Cargo & Relocation | international shipping company dubai (M) | cargo company in dubai; international movers dubai; freight forwarder uae | commercial | Dubai & UAE International Shipping \| Indo Canadian Cargo Man (60) | Shipping, cargo and relocation to and from Dubai and the UAE: routes to Canada, the USA and India, UAE customs basics, our Dubai office and quotes. (147) | Service, BreadcrumbList | `/countries` `/routes/dubai-to-canada` `/routes/canada-to-dubai` `/routes/dubai-to-usa` `/routes/usa-to-dubai` `/routes/dubai-to-india` `/routes/india-to-dubai` `/offices/dubai` `/services/international-relocation` `/services/courier` `/services/air-freight` `/services/ocean-freight` `/pricing-calculator?from=dubai` |
| 16 | `/routes/canada-to-india` | Shipping from Canada to India | shipping from canada to india (H) | courier from canada to india; cargo to india from canada; moving from canada to india | commercial | Canada to India Shipping & Courier \| Indo Canadian Cargo Man (60) | Ship parcels, personal effects and household goods from Canada to India by air or sea, door to door. Customs and TR guidance, indicative pricing and a quote. (157) | Service, BreadcrumbList | `/countries/canada` `/countries/india` `/routes/india-to-canada` `/insights/transfer-of-residence-india` `/services/courier` `/services/international-relocation` `/services/air-freight` `/services/ocean-freight` `/offices/canada` `/offices/india` `/pricing-calculator?from=canada&to=india` `/quote/courier?from=canada&to=india` |
| 17 | `/routes/canada-to-usa` | Shipping and Moving from Canada to the USA | shipping from canada to usa (H (carrier-dominated)) | moving from canada to usa; cross border shipping canada to usa; ltl freight canada to usa | commercial | Canada to USA Shipping & Moving \| Indo Canadian Cargo Man (57) | Cross-border shipping from Canada to the USA: LTL and full-truckload freight, household moves and parcels. US customs basics and indicative pricing. (148) | Service, BreadcrumbList | `/countries/canada` `/countries/usa` `/routes/usa-to-canada` `/services/road-transportation` `/services/international-relocation` `/services/ecommerce-logistics` `/services/courier` `/offices/canada` `/offices/usa` `/pricing-calculator?from=canada&to=usa` `/quote/courier?from=canada&to=usa` |
| 18 | `/routes/canada-to-dubai` | Shipping and Moving from Canada to Dubai (UAE) | shipping from canada to dubai (L–M) | moving from canada to dubai; cargo from canada to uae; courier from canada to dubai | commercial | Canada to Dubai Shipping & Moving \| Indo Canadian Cargo Man (59) | Moving to Dubai from Canada? Ship household goods by sea, urgent items by air and parcels by courier. UAE customs basics, indicative pricing and a quote. (153) | Service, BreadcrumbList | `/countries/canada` `/countries/dubai` `/routes/dubai-to-canada` `/insights/moving-to-dubai-shipping-household-goods` `/services/international-relocation` `/services/ocean-freight` `/services/air-freight` `/services/courier` `/offices/canada` `/offices/dubai` `/pricing-calculator?from=canada&to=dubai` `/quote/relocation?from=canada&to=dubai` |
| 19 | `/routes/usa-to-canada` | Shipping and Moving from the USA to Canada | shipping from usa to canada (H (carrier-dominated)) | moving from usa to canada; cross border freight usa to canada; courier from usa to canada | commercial | USA to Canada Shipping & Moving \| Indo Canadian Cargo Man (57) | Moving or shipping from the USA to Canada: household goods, LTL and truckload freight and parcels. CBSA settler basics, indicative pricing and a quote request. (159) | Service, BreadcrumbList | `/countries/usa` `/countries/canada` `/routes/canada-to-usa` `/services/road-transportation` `/services/international-relocation` `/services/ecommerce-logistics` `/services/courier` `/offices/usa` `/offices/canada` `/pricing-calculator?from=usa&to=canada` `/quote/courier?from=usa&to=canada` |
| 20 | `/routes/usa-to-india` | Shipping from the USA to India | shipping from usa to india (M–H) | courier from usa to india; cargo from usa to india; moving from usa to india | commercial | USA to India Shipping & Courier \| Indo Canadian Cargo Man (57) | Send parcels, cargo and household goods from the USA to India by air or sea. Transfer of Residence basics, documents, indicative pricing and a fast quote form. (159) | Service, BreadcrumbList | `/countries/usa` `/countries/india` `/routes/india-to-usa` `/insights/transfer-of-residence-india` `/services/courier` `/services/international-relocation` `/services/air-freight` `/services/ocean-freight` `/offices/usa` `/offices/india` `/pricing-calculator?from=usa&to=india` `/quote/courier?from=usa&to=india` |
| 21 | `/routes/usa-to-dubai` | Moving and Shipping from the USA to Dubai | moving from usa to dubai (L–M) | shipping from usa to dubai; shipping household goods usa to dubai; cargo from usa to uae | commercial | USA to Dubai Shipping & Moving \| Indo Canadian Cargo Man (56) | Relocating from the USA to Dubai: sea freight for household goods, air freight for essentials and courier for documents. UAE customs basics and a quote request. (160) | Service, BreadcrumbList | `/countries/usa` `/countries/dubai` `/routes/dubai-to-usa` `/insights/moving-to-dubai-shipping-household-goods` `/services/international-relocation` `/services/ocean-freight` `/services/air-freight` `/services/commercial-cargo` `/offices/usa` `/offices/dubai` `/pricing-calculator?from=usa&to=dubai` `/quote/relocation?from=usa&to=dubai` |
| 22 | `/routes/india-to-canada` | Courier and Cargo from India to Canada | courier from india to canada (H) | shipping from india to canada; cargo from india to canada; moving from india to canada | commercial | India to Canada Courier & Cargo \| Indo Canadian Cargo Man (57) | Send courier, cargo and household goods from India to Canada: student boxes, family parcels and full moves. CBSA basics, indicative pricing and a quick quote. (158) | Service, BreadcrumbList | `/countries/india` `/countries/canada` `/routes/canada-to-india` `/services/courier` `/services/international-relocation` `/services/air-freight` `/services/ecommerce-logistics` `/services/ocean-freight` `/offices/india` `/offices/canada` `/pricing-calculator?from=india&to=canada` `/quote/courier?from=india&to=canada` |
| 23 | `/routes/india-to-usa` | Courier and Cargo from India to the USA | courier from india to usa (H) | shipping from india to usa; cargo from india to usa; india to usa parcel service | commercial | India to USA Courier & Cargo \| Indo Canadian Cargo Man (54) | Courier, cargo and e-commerce shipments from India to the USA: parcels, commercial freight and personal effects. US customs basics and indicative pricing. (154) | Service, BreadcrumbList | `/countries/india` `/countries/usa` `/routes/usa-to-india` `/services/courier` `/services/ecommerce-logistics` `/services/air-freight` `/services/commercial-cargo` `/services/ocean-freight` `/offices/india` `/offices/usa` `/pricing-calculator?from=india&to=usa` `/quote/courier?from=india&to=usa` |
| 24 | `/routes/india-to-dubai` | Courier and Cargo from India to Dubai | courier from india to dubai (M–H) | cargo from india to dubai; shipping from india to uae; india to dubai cargo per kg | commercial | India to Dubai Courier & Cargo \| Indo Canadian Cargo Man (56) | Send courier and cargo from India to Dubai and the UAE: parcels, commercial freight and relocation shipments. UAE customs basics and indicative pricing. (152) | Service, BreadcrumbList | `/countries/india` `/countries/dubai` `/routes/dubai-to-india` `/services/courier` `/services/commercial-cargo` `/services/air-freight` `/services/ocean-freight` `/services/international-relocation` `/offices/india` `/offices/dubai` `/pricing-calculator?from=india&to=dubai` `/quote/courier?from=india&to=dubai` |
| 25 | `/routes/dubai-to-canada` | Moving and Shipping from Dubai to Canada | moving from dubai to canada (L–M) | shipping from dubai to canada; cargo from dubai to canada; courier from uae to canada | commercial | Dubai to Canada Shipping & Moving \| Indo Canadian Cargo Man (59) | Moving from Dubai to Canada: household goods by sea, urgent items by air and parcels by courier. CBSA settler and goods-to-follow basics, plus a quote request. (159) | Service, BreadcrumbList | `/countries/dubai` `/countries/canada` `/routes/canada-to-dubai` `/services/international-relocation` `/services/ocean-freight` `/services/air-freight` `/services/courier` `/offices/dubai` `/offices/canada` `/pricing-calculator?from=dubai&to=canada` `/quote/relocation?from=dubai&to=canada` |
| 26 | `/routes/dubai-to-usa` | Shipping and Moving from Dubai to the USA | shipping from dubai to usa (L–M) | moving from dubai to usa; cargo from dubai to usa; courier from uae to usa | commercial | Dubai to USA Shipping & Moving \| Indo Canadian Cargo Man (56) | Ship cargo, parcels and household goods from Dubai to the USA by air or sea. US customs basics for returning residents, indicative pricing and a quote request. (159) | Service, BreadcrumbList | `/countries/dubai` `/countries/usa` `/routes/usa-to-dubai` `/services/international-relocation` `/services/ocean-freight` `/services/air-freight` `/services/commercial-cargo` `/services/courier` `/offices/dubai` `/offices/usa` `/pricing-calculator?from=dubai&to=usa` `/quote/relocation?from=dubai&to=usa` |
| 27 | `/routes/dubai-to-india` | Cargo and Courier from Dubai to India | cargo from dubai to india (H) | dubai to india cargo door to door; courier from dubai to india; shipping household goods from dubai to india | commercial | Dubai to India Cargo & Courier \| Indo Canadian Cargo Man (56) | Door-to-door cargo and courier from Dubai to India, plus household goods for families moving home. TR and baggage basics, indicative pricing and a quote. (153) | Service, BreadcrumbList | `/countries/dubai` `/countries/india` `/routes/india-to-dubai` `/insights/transfer-of-residence-india` `/services/courier` `/services/international-relocation` `/services/ocean-freight` `/services/air-freight` `/offices/dubai` `/offices/india` `/pricing-calculator?from=dubai&to=india` `/quote/courier?from=dubai&to=india` |
| 28 | `/pricing-calculator` | Shipping Cost Calculator | international shipping cost calculator (M) | canada to india shipping cost calculator; cbm calculator; volumetric weight calculator | transactional | Shipping Cost Calculator \| Indo Canadian Cargo Man (50) | Estimate courier, air, sea, pallet and container costs between Canada, the USA, India and Dubai in CAD, USD, INR or AED. Indicative only; confirm with a quote. (159) | WebApplication, BreadcrumbList | `/quote` `/insights/cbm-vs-per-kg-shipping-cost` `/countries` `/services/courier` `/services/ocean-freight` `/services/air-freight` |
| 29 | `/offices` | Office Locations | indo canadian cargo man office (L) | indo canadian cargo man address; indo canadian cargo man phone number | navigational | Office Locations & Hours \| Indo Canadian Cargo Man (50) | Find our offices in Canada, the USA, India and Dubai with hours, local time zones, maps and directions. Partners are listed separately from our own offices. (156) | CollectionPage, BreadcrumbList | `/offices/canada` `/offices/usa` `/offices/india` `/offices/dubai` `/contact` |
| 30 | `/offices/canada` | Indo Canadian Cargo Man Canada Office | indo canadian cargo man canada (L (local)) | cargo company near me (Canadian city TBC); courier office (city TBC) | local | Canada Office: Hours & Directions \| Indo Canadian Cargo Man (59) | Visit or call our Canada office: address, opening hours, local time zone, map and directions, plus the services and routes handled from this location. (150) | LocalBusiness (only once NAP is verified), BreadcrumbList | `/offices` `/countries/canada` `/routes/canada-to-usa` `/routes/canada-to-india` `/routes/canada-to-dubai` `/quote` |
| 31 | `/offices/usa` | Indo Canadian Cargo Man USA Office | indo canadian cargo man usa (L (local)) | cargo company near me (US city TBC); courier office (city TBC) | local | USA Office: Hours & Directions \| Indo Canadian Cargo Man (56) | Visit or call our US office: address, opening hours, local time zone, map and directions, plus the services and routes handled from this location. (146) | LocalBusiness (only once NAP is verified), BreadcrumbList | `/offices` `/countries/usa` `/routes/usa-to-canada` `/routes/usa-to-india` `/routes/usa-to-dubai` `/quote` |
| 32 | `/offices/india` | Indo Canadian Cargo Man India Office | indo canadian cargo man india (L (local)) | cargo company near me (Indian city TBC); courier office (city TBC) | local | India Office: Hours & Directions \| Indo Canadian Cargo Man (58) | Visit or call our India office: address, opening hours, local time zone, map and directions, plus the services and routes handled from this location. (149) | LocalBusiness (only once NAP is verified), BreadcrumbList | `/offices` `/countries/india` `/routes/india-to-canada` `/routes/india-to-usa` `/routes/india-to-dubai` `/quote` |
| 33 | `/offices/dubai` | Indo Canadian Cargo Man Dubai Office | indo canadian cargo man dubai (L (local)) | cargo company near me dubai; courier office dubai | local | Dubai Office: Hours & Directions \| Indo Canadian Cargo Man (58) | Visit or call our Dubai office: address, opening hours, local time zone, map and directions, plus the services and routes handled from this location. (149) | LocalBusiness (only once NAP is verified), BreadcrumbList | `/offices` `/countries/dubai` `/routes/dubai-to-canada` `/routes/dubai-to-usa` `/routes/dubai-to-india` `/quote` |
| 34 | `/insights` | Industry Insights | international shipping guides (L) | moving abroad shipping tips; customs guides canada india uae | informational | Shipping & Relocation Insights \| Indo Canadian Cargo Man (56) | Practical guides to international shipping and relocation between Canada, the USA, India and Dubai: customs, pricing, documents and planning your move. (151) | Blog, BreadcrumbList | `/insights/transfer-of-residence-india` `/insights/cbm-vs-per-kg-shipping-cost` `/insights/moving-to-dubai-shipping-household-goods` |
| 35 | `/insights/transfer-of-residence-india` | Shipping Household Goods to India: Transfer of Residence (TR) Guide | transfer of residence india (M) | tr baggage rules india; shipping household goods to india from canada; unaccompanied baggage india customs | informational | India Transfer of Residence Guide \| Indo Canadian Cargo Man (59) | Returning to India? How Transfer of Residence works for household goods: eligibility, unaccompanied baggage, documents and duty, with links to CBIC rules. (154) | Article, BreadcrumbList | `/insights` `/routes/canada-to-india` `/routes/usa-to-india` `/routes/dubai-to-india` `/countries/india` `/services/international-relocation` `/quote/relocation` |
| 36 | `/insights/cbm-vs-per-kg-shipping-cost` | CBM vs Per Kg: How International Shipping Is Priced | how to calculate cbm for shipping (M) | volumetric weight calculation; chargeable weight air freight; cbm to cft | informational | How to Calculate CBM for Shipping \| Indo Canadian Cargo Man (59) | Per kg, volumetric weight or CBM? How couriers, air freight and sea freight calculate chargeable weight, with worked examples and a free calculator. (148) | Article, BreadcrumbList | `/insights` `/pricing-calculator` `/services/air-freight` `/services/ocean-freight` `/services/courier` `/routes/canada-to-india` `/quote/freight` |
| 37 | `/insights/moving-to-dubai-shipping-household-goods` | Moving to Dubai: Shipping Household Goods to the UAE | shipping household goods to dubai (M) | moving to dubai from canada; uae customs personal effects; moving to dubai from usa | informational | Shipping Household Goods to Dubai \| Indo Canadian Cargo Man (59) | Planning a move to Dubai? How to ship household goods to the UAE: sea vs air, customs for used personal effects, documents, restricted items and costs. (151) | Article, BreadcrumbList | `/insights` `/routes/canada-to-dubai` `/routes/usa-to-dubai` `/routes/india-to-dubai` `/countries/dubai` `/services/international-relocation` `/quote/relocation` |
| 38 | `/quote` | Get a Free Shipping Quote | international shipping quote (M) | moving quote international; freight quote; courier quote canada to india | transactional | Get a Shipping or Moving Quote \| Indo Canadian Cargo Man (56) | Request a quote for an international move, a courier shipment or commercial freight between Canada, the USA, India and Dubai. Choose your form to begin. (152) | WebPage, BreadcrumbList | `/quote/relocation` `/quote/courier` `/quote/freight` `/contact` `/pricing-calculator` |
| 39 | `/quote/relocation` (noindex) | Request a Relocation Quote | - (-) | - | transactional | Request a Relocation Quote \| Indo Canadian Cargo Man (52) | Tell us about an international move: origin, destination, contents and dates. Our team replies with a confirmed quote. (118) | WebPage | `/quote` `/pricing-calculator` `/contact` |
| 40 | `/quote/courier` (noindex) | Request a Courier Quote | - (-) | - | transactional | Request a Courier Quote \| Indo Canadian Cargo Man (49) | Tell us about a courier or small-package shipment: origin, destination, contents and dates. Our team replies with a confirmed quote. (132) | WebPage | `/quote` `/pricing-calculator` `/contact` |
| 41 | `/quote/freight` (noindex) | Request a Freight Quote | - (-) | - | transactional | Request a Freight Quote \| Indo Canadian Cargo Man (49) | Tell us about air, ocean, road or commercial freight: origin, destination, contents and dates. Our team replies with a confirmed quote. (135) | WebPage | `/quote` `/pricing-calculator` `/contact` |
| 42 | `/contact` | Contact Us | indo canadian cargo man contact (brand) | indo canadian cargo man whatsapp; indo canadian cargo man email | navigational | Contact Us \| Indo Canadian Cargo Man (36) | Reach Indo Canadian Cargo Man by phone, WhatsApp or email, or visit an office in Canada, the USA, India or Dubai. Need a price? Request a quote online. (151) | ContactPage, BreadcrumbList | `/offices` `/quote` `/quote/relocation` `/quote/courier` `/quote/freight` |
| 43 | `/privacy` | Privacy Policy | - (-) | - | navigational | Privacy Policy \| Indo Canadian Cargo Man (40) | content-writer to supply | WebPage | `/contact` |
| 44 | `/terms` | Terms of Service | - (-) | - | navigational | Terms of Service \| Indo Canadian Cargo Man (42) | content-writer to supply | WebPage | `/contact` |
| 45 | `/admin/rates` (noindex) | Rate Tables (Admin) | - (-) | - | navigational | Rate admin \| Indo Canadian Cargo Man (36) | content-writer to supply | - |  |

### Route page template (makes the 12 pages genuinely different, not doorways)

Each route page must carry direction-specific content. Its reverse page shares the layout, not the text.
1. **H1 + a 2-sentence direct answer**: what you can ship on this lane, by which modes, and how to get a price.
2. **Ways to ship** (table): courier / air / ocean LCL / ocean FCL / road (CA<->US only) / relocation. A row appears only if a rate table or the client confirms the mode on this lane. Transit times only from the rate table.
3. **What people ship on this lane**: lane-specific (for example India->Canada student boxes and family parcels; Canada->India returning-NRI household goods and gifts; Dubai->India returning-expat household goods; India->USA e-commerce stock). The client must confirm these.
4. **Destination import rules**: a summary with official links only (India: CBIC Baggage Rules / TR; Canada: CBSA settlers and goods to follow; USA: CBP; UAE: UAE/Dubai Customs). Mark it "general guidance, last reviewed <date>".
5. **Documents checklist** for this direction.
6. **Pricing**: the calculator widget prefilled with this route (`?from=&to=`). Production rate tables are empty, so it falls back to a quote. The demo "sample rates" switch keeps its watermark.
7. **FAQs** (visible, 4–6, phrased as people search them, for example "How much does it cost to ship from Canada to India per kg?"). Answer honestly: "depends on weight/volume; use the calculator or request a quote" until rates exist.
8. **Offices** at origin and destination, the reverse route, and the quote CTA.

## 3. Insights: 3 launch articles (strongest intent)

All three need a real named author (Person, with a bio on /about) or a named reviewer, `datePublished` and `dateModified`, and links to official sources. Do not state duty rates, allowance amounts or time windows unless they are quoted from the official text with a citation. Secondary sources (Dec 2026) report revised Indian **Baggage Rules, 2026** with new TR slabs; the official text was not confirmed, so the writer must verify against CBIC before publishing.

### 3.1 `/insights/transfer-of-residence-india`: Shipping Household Goods to India: Transfer of Residence (TR) Guide
Primary "transfer of residence india"; supports `/routes/canada-to-india`, `/routes/usa-to-india`, `/routes/dubai-to-india`. Why it is strongest: high-value relocation intent from NRIs, and the SERP is dominated by government PDFs and thin explainers.
- H2 What is Transfer of Residence (TR)? (a 2-sentence direct answer)
- H2 Who qualifies for TR (minimum stay abroad, stay in India before the move; cite the rule text)
- H2 What you can bring under TR, and what is dutiable (used household goods, personal effects, restricted and prohibited items)
- H2 Accompanied vs unaccompanied baggage: how household goods are cleared (cargo terminal, baggage mode, time windows; cite)
- H2 Documents you need (passport, visa/stay proof, packing inventory, Bill of Lading or Air Waybill, baggage declaration)
- H2 Duty and allowances: how they are calculated (link to the current CBIC notification; no numbers without a citation)
- H2 Sea or air: choosing a mode for a move home (link to the CBM explainer and the calculator)
- H2 Step-by-step timeline of a move to India (from survey to delivery; no fixed durations)
- H2 FAQs (vehicles, pets, electronics, gold; each answer cites its source)
- CTA: Relocation quote, prefilled with the destination India

### 3.2 `/insights/cbm-vs-per-kg-shipping-cost`: CBM vs Per Kg: How International Shipping Is Priced
Primary "how to calculate cbm for shipping"; supports the calculator and every service. Why: AIO-prone informational query with tool intent, it feeds calculator completions (a KPI), and it explains why quotes differ.
- H2 The short answer: you pay on weight or space, whichever is greater
- H2 Actual weight vs volumetric (dimensional) weight
- H2 How to calculate CBM (formula, a worked example, a table converting cm/inches)
- H2 CBM to CFT conversion (1 CBM = 35.3147 CFT, the constant used in `pricing.ts`)
- H2 How couriers price: per kg, weight slabs and per box
- H2 How air freight prices: chargeable weight and the volumetric divisor (state that divisors vary by carrier; DHL publishes 1:6 for air as an example)
- H2 How sea freight prices: LCL per CBM vs FCL per container (20ft / 40ft / 40ft HC)
- H2 Pallets and road freight (LTL vs FTL)
- H2 Surcharges and validity dates explained (fuel, peak, remote area; why quotes expire)
- H2 Try it: an embedded calculator link plus 3 prefilled examples (`?from=canada&to=india&service=ocean-lcl` and so on)

### 3.3 `/insights/moving-to-dubai-shipping-household-goods`: Moving to Dubai: Shipping Household Goods to the UAE
Primary "shipping household goods to dubai"; supports `/routes/canada-to-dubai`, `/routes/usa-to-dubai`, `/routes/india-to-dubai`. Why: 3 low-competition relocation routes share one informational parent, and the SERP is mostly single-origin mover blogs.
- H2 How to ship household goods to Dubai: the short answer
- H2 Sea freight vs air freight vs courier for a UAE move
- H2 UAE customs for used personal effects (residence visa status, timing rules, new vs used items; cite Dubai Customs)
- H2 Documents checklist for UAE clearance
- H2 Restricted and prohibited items (cite official lists; flag medicines and e-cigarettes as "check before packing")
- H2 What arrives where: Jebel Ali and Dubai airport, then delivery to Abu Dhabi and Sharjah
- H2 Planning timeline (no fixed durations; link to the route pages for lane-specific details)
- H2 Moving from Canada, the USA or India: what differs by origin (3 short sections, each linking to its route page)
- H2 FAQs
- CTA: Relocation quote, prefilled with the destination Dubai

**Backlog articles** (priority order): India->Canada guide for students (what to send, what to declare to CBSA); moving to Canada as a settler (CBSA BSF186 goods-to-follow list; verify); what you can send by courier to India (prohibited items, gifts); LCL vs FCL for a household move; Canada<->USA cross-border LTL explained; sending documents and medicines internationally.

## 4. Internal linking rules

1. **Route -> both country hubs** (origin and destination), with descriptive anchors ("shipping from Canada", "shipping to India"). Breadcrumb: Home > Countries > {Origin} > {Origin} to {Destination}. The breadcrumb parent is the origin hub, and the BreadcrumbList matches it.
2. **Country hub -> all 6 routes touching it** (3 outbound, 3 inbound) in a "Ship from {country}" / "Ship to {country}" block, plus its office page and the relevant services. `/countries` links all 4 hubs and all 12 routes as a 4x3 matrix.
3. **Route <-> reverse route**: "Shipping the other way? {Destination} to {Origin}".
4. **Route -> relevant services** (3–5, using lane-specific anchors such as "air freight from Canada to India"). Road transportation is linked only from `canada-to-usa` and `usa-to-canada`. E-commerce logistics is linked from India->USA, India->Canada, Canada->USA and USA->Canada.
5. **Service -> the routes it runs on** (top 4–6 routes, then "all routes" -> `/countries`) and back up to `/services`. Services link to each other only where it helps the decision (air <-> ocean, courier <-> e-commerce, commercial <-> air/ocean/road).
6. **Route -> calculator prefilled**: `<a href="/website/indo-canadian-cargo-man/pricing-calculator?from=canada&to=india">`, a real anchor using the `CountryId` keys. Add `&service=` when the CTA is mode-specific. The calculator's canonical stays `/pricing-calculator`, and the prefill links are the only parameter links on the site (12 routes + 4 hubs: bounded, not faceted).
7. **Calculator -> quote**: the "quote" fallback result links to `/quote/{courier|freight|relocation}?from=&to=&service=` carrying the route context. Quote forms read the params and canonicalise to their clean URL.
8. **Route -> quote** form prefilled (the 4 Dubai<->Canada/USA relocation routes go to `/quote/relocation`, the rest to `/quote/courier`, with a secondary link to `/quote/freight`).
9. **Articles -> 3 routes + 1 hub + 1 service + quote** inline in the body, not only in a "related" box. Routes and services link back to the article that answers their FAQ in more depth.
10. **Offices -> country hub + outbound routes from that country**. Hubs link to their office.
11. **Global**: the mega-menu holds the 14 client items. The footer holds the 12-route matrix, the 4 offices and the legal pages. All links are `<a href>` and base-path aware (every href starts with `/website/indo-canadian-cargo-man`). No orphan pages. `/admin/rates` and the quote forms' params are the only intentional exceptions.

## 5. Cannibalisation guards

| Page type | Owns | Must not target | Guard |
|---|---|---|---|
| Route `/routes/a-to-b` | The **pair** query in one direction ("shipping from canada to india", "courier india to canada") | The reverse direction, single-country generics, head service terms | The title and H1 always contain "{A} to {B}" in that order. The reverse page is linked, not summarised. Never two routes with the same pair. |
| Country hub `/countries/x` | Market generics ("international shipping company canada", "cargo company in dubai") | Any "{A} to {B}" pair query | Hubs list routes as cards with a 1-line teaser and **no** route-level content (no lane rules, no lane FAQ). Destination customs content lives on routes and articles; hubs give a 3-line summary plus links. |
| Service `/services/s` | Mode or vertical generics ("air freight services", "international courier services") | Route pairs, market generics | Services mention routes only as links, using route-anchored text. A route modifier (for example "air freight canada to india") is owned by the route page, which has an air row. No service × route pages at launch (they would be thin duplicates of the routes). Revisit only with real lane-specific data. |
| `/services/commercial-cargo` vs air/ocean/road | B2B forwarding, pallets, project cargo | "air freight", "sea freight" heads | Commercial frames by **shipper type**; air/ocean/road frame by **mode**. Cross-link both ways. |
| `/services/courier` vs `/services/ecommerce-logistics` | Courier = individuals' parcels and documents; e-com = sellers, recurring volume | Each other's heads | Distinct audiences in the H1 and intro. |
| `/pricing-calculator` vs `/insights/cbm-vs-per-kg-shipping-cost` | Calculator = "shipping cost calculator" (tool); article = "how to calculate cbm" (how-to) | Swapping | The calculator holds a short explainer that links to the article. The article links "try the calculator". |
| `/offices/x` vs `/countries/x` | Office = brand + local/navigational queries (address, hours) | Market generics | Offices carry NAP, hours and a map. Hubs carry services and routes. |
| `/quote` vs `/quote/*` vs `/contact` | `/quote` = "shipping quote"; `/contact` = brand contact | | Form pages are `noindex,follow` and out of the sitemap. |
| Articles vs routes | Rules and how-to ("transfer of residence india") | Pair commercial queries | Articles never use "{A} to {B} shipping" as their title. They link to routes for "get a price". |

Doorway check: the 12 routes are justified because direction changes the destination customs regime, the documents, the typical cargo and the price tables. A route page that cannot show at least sections 2–5 of the template with lane-specific facts at launch should ship with `noindex` until it can, rather than with templated filler.

## 6. AI-search notes

- No special optimisation exists (Google: AI Overviews and AI Mode use normal ranking). Do the fundamentals: indexable static HTML, direct answers, structure, sources, freshness.
- **Answer-first blocks**: every route, service and article opens with a 1–2 sentence answer under a question-shaped heading, for example "How do I ship from Canada to India?". Comparisons go in tables (modes × what they suit), because AI answers lift tables and lists.
- **Specific, cited facts**: link CBIC, CBSA, CBP and Dubai Customs pages inline. Show "Last reviewed {date}" on customs sections and in `dateModified`.
- **Entity consistency**: one legal name, identical NAP on the site, GBP and directories, and `Organization.sameAs` to verified profiles only. The brand currently has no visible web entity in search results, so this is the biggest AI-citation lever.
- **Prices**: AI answers like quoting numbers. Never publish illustrative sample rates as indexable text. The demo watermark switch stays client-side and off by default, so no crawler or AI reads sample rates as company prices.
- **Crawler policy**: `seo.aiCrawlers` is a client decision. Recommendation: `search-only` (allow `OAI-SearchBot`, `PerplexityBot`, `Bingbot`, `Googlebot`; the client decides on training bots `GPTBot`, `ClaudeBot`, `Google-Extended`, `CCBot`). Demo: everything `noindex` via the proxy's `X-Robots-Tag`. `llms.txt`: skip.
- **Measure**: Search Console (AI features are included in Web performance) and Bing Webmaster Tools AI Performance for Copilot.

## 7. Rendering, indexing and technical requirements (for tech-seo / frontend)

- All 45 pages are `render: ssg` (Astro static). The calculator's explainer, the route tables, the FAQs and all links must be in the server HTML. Only the interactive widget hydrates. No `csr` pages.
- Canonical: absolute, self-referencing, no params, no trailing slash, for example `https://www.kushbatra.com/website/indo-canadian-cargo-man/routes/canada-to-india`.
- Sitemap: the 41 indexable URLs only (exclude `/quote/*` forms and `/admin/rates`). In demo mode the site is `noindex`, so the sitemap is for structure only.
- BreadcrumbList on every page except home, matching the visible breadcrumb.
- LocalBusiness on office pages **only** after NAP is verified. Until then, BreadcrumbList only, with visible "to be confirmed" placeholders. No ratings or reviews markup. FAQ content is visible, and `FAQPage` markup is optional (no rich result expected).
- `Service` schema on routes: `serviceType` = the modes shown, `areaServed` = [origin, destination], `provider` = Organization @id. No `offers`/`price` until approved rates exist.
- Redirects: none at launch (new site). `/routes` -> `/countries` 301 if the host allows it.

### Findings
- major · `astro.config.mjs:8-9` · `trailingSlash: "never"` with `build.format: "directory"` emits `/routes/canada-to-india/index.html`. Many static hosts and proxies then serve the page only at the slash URL, or 301 to it, which conflicts with the no-trailing-slash canonical · use `build.format: "file"` (emits `canada-to-india.html`, served clean by the proxy), or verify that the kushbatra proxy serves `/x` with a 200 and no redirect, and that `/x/` 301s to `/x` · frontend-engineer / tech-seo
- minor · `src/lib/pricing.ts:7` · `CountryId` uses `dubai`, which matches the URL keys chosen here · keep it aligned. Calculator prefill params must use these exact keys · frontend-engineer

## 8. Prioritisation (business value × winnability)

Launch set = all 45 (the client requires the full architecture). Content-depth priority for the real build:
1. **Tier A** (high value, winnable): `/routes/canada-to-india`, `/routes/india-to-canada`, `/routes/dubai-to-india`, `/routes/usa-to-india`, `/routes/india-to-usa`, `/pricing-calculator`, `/insights/transfer-of-residence-india`, `/quote`.
2. **Tier B**: the remaining relocation routes into and out of Dubai (low competition, high ticket), `/routes/india-to-dubai`, the 4 country hubs, `/services/international-relocation`, `/services/courier`, the CBM and Dubai articles.
3. **Tier C** (competitive heads, rank via long tail): `canada-to-usa` and `usa-to-canada` (carrier-dominated; angle on freight and moves), the other services, offices (depend on GBP and NAP).
Backlog: the 6 backlog articles above. City landing pages (for example Brampton or Surrey for Canada, or Punjab cities for India) **only** if a real office or service area exists there. No doorway city pages.

## 9. Open questions
- Client's existing website URL (needed for migration inventory, redirects, `sameAs`, and Search Console data).
- Verified office addresses, cities, phones and hours for Canada, USA, India and Dubai (they drive office H1s and titles, and LocalBusiness markup).
- Which modes and services actually run on each of the 12 lanes (route tables must not list unconfirmed modes).
- A named author or reviewer for the Insights articles (E-E-A-T).
- Google Business Profile status per office. Verified social profiles for `sameAs`.
- AI crawler policy (`seo.aiCrawlers`).
- Real keyword-tool data to replace estimated tiers. Live SERP check for AI Overviews per market.
- Official 2026 Indian Baggage Rules text (TR slabs reported by secondary sources only).

## 10. Handoffs (not written to `forge/handoffs.md`; scope limited to this file)
- to: frontend-engineer · base-path-aware link helper, `build.format` fix, calculator reads `from/to/service` params, quote forms read them and do not canonicalise with params · prefill and canonical rules (sections 4 and 7)
- to: content-writer · final `pages[].meta`, legal page descriptions, route template sections 1–8 with lane-specific facts only, article drafts with citations · sections 2, 3 and 5
- to: tech-seo · canonical, sitemap (41 URLs), noindex on `/quote/*` and `/admin/rates`, BreadcrumbList / Service / Article / Organization JSON-LD, the conditional LocalBusiness rule · section 7
- to: orchestrator · copy the `pages[]` block below into `forge/site-spec.yaml` (no spec file exists yet), and get answers to the open questions

## 11. `pages[]` for `forge/site-spec.yaml` (validates against `site-spec.schema.json`: required keys, enums and meta length limits checked)

```yaml
pages:
  - path: "/"
    template: home
    purpose: "Brand entry; routes users to the 7 services, 4 country hubs, 12 routes, calculator and quote."
    primaryQuery: "international shipping and relocation company"
    secondaryQueries: ["indo canadian cargo man","canada india cargo company","international movers canada india usa dubai"]
    intent: navigational
    indexable: true
    render: ssg
    schema: ["Organization","WebSite"]
    meta: { title: "Global Relocation & Freight | Indo Canadian Cargo Man", description: "Relocation, air and ocean freight, courier and e-commerce logistics across Canada, the USA, India and Dubai. Check indicative pricing or request a quote." }
    cta: "Get a quote"
    linksTo: ["/services","/countries","/routes/canada-to-india","/routes/india-to-canada","/pricing-calculator","/quote","/offices","/insights","/about"]
  - path: "/about"
    template: about
    purpose: "E-E-A-T and entity page: verified company facts, people, offices, partners shown separately."
    primaryQuery: "indo canadian cargo man"
    secondaryQueries: ["indo canadian cargo man reviews","who is indo canadian cargo man"]
    intent: navigational
    indexable: true
    render: ssg
    schema: ["AboutPage","Organization","BreadcrumbList"]
    meta: { title: "About Us | Indo Canadian Cargo Man", description: "Who we are, the four markets we serve and how we handle relocation, freight and courier shipments between Canada, the USA, India and Dubai. Meet the team." }
    cta: "Contact an office"
    linksTo: ["/offices","/services","/countries","/contact"]
  - path: "/services"
    template: services-hub
    purpose: "Hub for the 7 service spokes (not in the client menu as a label; reached via the Services dropdown heading and breadcrumbs)."
    primaryQuery: "international logistics services"
    secondaryQueries: ["freight and relocation services","shipping services canada india usa uae"]
    intent: commercial
    indexable: true
    render: ssg
    schema: ["CollectionPage","BreadcrumbList"]
    meta: { title: "Logistics & Relocation Services | Indo Canadian Cargo Man", description: "Seven services, one partner: relocation, air freight, ocean freight, road, courier, e-commerce logistics and commercial cargo across four markets. Compare them." }
    cta: "Get a quote"
    linksTo: ["/services/international-relocation","/services/air-freight","/services/ocean-freight","/services/road-transportation","/services/courier","/services/ecommerce-logistics","/services/commercial-cargo","/quote"]
  - path: "/services/international-relocation"
    template: service
    purpose: "Service spoke: what it is, modes, how it is priced, which routes it runs on, documents, FAQs."
    primaryQuery: "international relocation services"
    secondaryQueries: ["international movers","overseas moving company","corporate relocation services"]
    intent: commercial
    indexable: true
    render: ssg
    schema: ["Service","BreadcrumbList"]
    meta: { title: "International Relocation & Moving | Indo Canadian Cargo Man", description: "Door-to-door international moves for families, NRIs and corporate transferees between Canada, the USA, India and Dubai: packing, freight, customs and delivery." }
    cta: "Get a quote"
    linksTo: ["/services","/quote/relocation","/routes/canada-to-india","/routes/usa-to-dubai","/routes/india-to-canada","/services/ocean-freight","/insights/transfer-of-residence-india","/insights/moving-to-dubai-shipping-household-goods","/countries"]
  - path: "/services/air-freight"
    template: service
    purpose: "Service spoke: what it is, modes, how it is priced, which routes it runs on, documents, FAQs."
    primaryQuery: "air freight services"
    secondaryQueries: ["international air cargo","air freight forwarder","air cargo to india"]
    intent: commercial
    indexable: true
    render: ssg
    schema: ["Service","BreadcrumbList"]
    meta: { title: "Air Freight Services | Indo Canadian Cargo Man", description: "Air cargo for time-sensitive personal and commercial shipments across Canada, the USA, India and Dubai. Chargeable weight explained, and indicative pricing." }
    cta: "Get a quote"
    linksTo: ["/services","/quote/freight","/pricing-calculator","/insights/cbm-vs-per-kg-shipping-cost","/services/ocean-freight","/services/commercial-cargo","/routes/canada-to-india","/routes/india-to-usa","/countries"]
  - path: "/services/ocean-freight"
    template: service
    purpose: "Service spoke: what it is, modes, how it is priced, which routes it runs on, documents, FAQs."
    primaryQuery: "ocean freight services"
    secondaryQueries: ["sea freight shipping","lcl shipping","fcl container shipping"]
    intent: commercial
    indexable: true
    render: ssg
    schema: ["Service","BreadcrumbList"]
    meta: { title: "Ocean Freight: LCL & FCL Shipping | Indo Canadian Cargo Man", description: "Sea freight for household goods and commercial cargo: shared LCL by the cubic metre or full 20ft and 40ft containers between Canada, the USA, India and Dubai." }
    cta: "Get a quote"
    linksTo: ["/services","/quote/freight","/pricing-calculator","/insights/cbm-vs-per-kg-shipping-cost","/services/air-freight","/services/international-relocation","/routes/canada-to-india","/routes/dubai-to-india","/countries"]
  - path: "/services/road-transportation"
    template: service
    purpose: "Service spoke: what it is, modes, how it is priced, which routes it runs on, documents, FAQs."
    primaryQuery: "cross border trucking canada usa"
    secondaryQueries: ["ltl freight canada to usa","ftl trucking canada usa","cross border freight"]
    intent: commercial
    indexable: true
    render: ssg
    schema: ["Service","BreadcrumbList"]
    meta: { title: "Canada–USA Cross-Border Trucking | Indo Canadian Cargo Man", description: "LTL pallets and full truckloads between Canada and the USA, plus domestic road legs that connect air and ocean shipments to your door. Request a freight quote." }
    cta: "Get a quote"
    linksTo: ["/services","/quote/freight","/routes/canada-to-usa","/routes/usa-to-canada","/services/commercial-cargo","/services/ecommerce-logistics","/countries/canada","/countries/usa","/countries"]
  - path: "/services/courier"
    template: service
    purpose: "Service spoke: what it is, modes, how it is priced, which routes it runs on, documents, FAQs."
    primaryQuery: "international courier services"
    secondaryQueries: ["send parcel to india","international courier for documents","small package shipping international"]
    intent: commercial
    indexable: true
    render: ssg
    schema: ["Service","BreadcrumbList"]
    meta: { title: "International Courier Services | Indo Canadian Cargo Man", description: "Send documents, parcels and boxes between Canada, the USA, India and Dubai. Per-kg and per-box pricing, packing guidance and a courier quote in one form." }
    cta: "Get a quote"
    linksTo: ["/services","/quote/courier","/pricing-calculator","/routes/canada-to-india","/routes/india-to-canada","/routes/india-to-usa","/routes/dubai-to-india","/insights/cbm-vs-per-kg-shipping-cost","/countries"]
  - path: "/services/ecommerce-logistics"
    template: service
    purpose: "Service spoke: what it is, modes, how it is priced, which routes it runs on, documents, FAQs."
    primaryQuery: "cross border ecommerce logistics"
    secondaryQueries: ["international ecommerce shipping","ship from india to usa for online sellers","ecommerce fulfilment canada usa"]
    intent: commercial
    indexable: true
    render: ssg
    schema: ["Service","BreadcrumbList"]
    meta: { title: "Cross-Border E-commerce Logistics | Indo Canadian Cargo Man", description: "Cross-border shipping for online sellers between India, Canada, the USA and Dubai: consolidated freight, parcel injection and customs paperwork." }
    cta: "Get a quote"
    linksTo: ["/services","/quote/freight","/services/courier","/services/air-freight","/routes/india-to-usa","/routes/india-to-canada","/routes/canada-to-usa","/countries"]
  - path: "/services/commercial-cargo"
    template: service
    purpose: "Service spoke: what it is, modes, how it is priced, which routes it runs on, documents, FAQs."
    primaryQuery: "commercial cargo shipping"
    secondaryQueries: ["freight forwarding company","b2b freight forwarding","international pallet shipping"]
    intent: commercial
    indexable: true
    render: ssg
    schema: ["Service","BreadcrumbList"]
    meta: { title: "Commercial Cargo Shipping | Indo Canadian Cargo Man", description: "Freight forwarding for businesses: pallets, machinery, retail stock and project cargo by air, sea and road across Canada, the USA, India and the UAE." }
    cta: "Get a quote"
    linksTo: ["/services","/quote/freight","/services/air-freight","/services/ocean-freight","/services/road-transportation","/countries","/insights/cbm-vs-per-kg-shipping-cost","/countries"]
  - path: "/countries"
    template: countries-hub
    purpose: "Hub for 4 country hubs and the 4x3 route matrix (all 12 routes linked from here)."
    primaryQuery: "shipping between canada usa india and uae"
    secondaryQueries: ["international shipping routes","canada india usa dubai cargo"]
    intent: commercial
    indexable: true
    render: ssg
    schema: ["CollectionPage","BreadcrumbList"]
    meta: { title: "Countries & Shipping Routes | Indo Canadian Cargo Man", description: "Four markets, twelve directional routes. Choose where you are shipping from and to for services, customs guidance, indicative pricing and a quote request." }
    cta: "Pick a route"
    linksTo: ["/countries/canada","/countries/usa","/countries/india","/countries/dubai","/routes/canada-to-india","/routes/canada-to-usa","/routes/canada-to-dubai","/routes/usa-to-canada","/routes/usa-to-india","/routes/usa-to-dubai","/routes/india-to-canada","/routes/india-to-usa","/routes/india-to-dubai","/routes/dubai-to-canada","/routes/dubai-to-usa","/routes/dubai-to-india","/pricing-calculator"]
  - path: "/countries/canada"
    template: country
    purpose: "Market hub: services available in this market, all 6 routes touching it (3 out, 3 in), import basics with official links, office."
    primaryQuery: "international shipping company canada"
    secondaryQueries: ["freight forwarder canada","cargo company brampton","international movers canada"]
    intent: commercial
    indexable: true
    render: ssg
    schema: ["Service","BreadcrumbList"]
    meta: { title: "International Shipping in Canada | Indo Canadian Cargo Man", description: "Shipping, freight and relocation to and from Canada: routes to India, the USA and Dubai, CBSA import basics, our Canada office and a quote request." }
    cta: "Get a quote"
    linksTo: ["/countries","/routes/canada-to-usa","/routes/usa-to-canada","/routes/canada-to-india","/routes/india-to-canada","/routes/canada-to-dubai","/routes/dubai-to-canada","/offices/canada","/services/international-relocation","/services/courier","/services/air-freight","/services/ocean-freight","/services/road-transportation","/pricing-calculator?from=canada"]
  - path: "/countries/usa"
    template: country
    purpose: "Market hub: services available in this market, all 6 routes touching it (3 out, 3 in), import basics with official links, office."
    primaryQuery: "international shipping company usa"
    secondaryQueries: ["freight forwarder usa","international movers usa","ship from usa overseas"]
    intent: commercial
    indexable: true
    render: ssg
    schema: ["Service","BreadcrumbList"]
    meta: { title: "International Shipping in the USA | Indo Canadian Cargo Man", description: "Shipping, freight and relocation to and from the USA: routes to Canada, India and Dubai, US customs basics, our US office and a quote in minutes." }
    cta: "Get a quote"
    linksTo: ["/countries","/routes/usa-to-canada","/routes/canada-to-usa","/routes/usa-to-india","/routes/india-to-usa","/routes/usa-to-dubai","/routes/dubai-to-usa","/offices/usa","/services/international-relocation","/services/courier","/services/air-freight","/services/ocean-freight","/services/road-transportation","/pricing-calculator?from=usa"]
  - path: "/countries/india"
    template: country
    purpose: "Market hub: services available in this market, all 6 routes touching it (3 out, 3 in), import basics with official links, office."
    primaryQuery: "international cargo services india"
    secondaryQueries: ["international courier from india","freight forwarder india","nri relocation services"]
    intent: commercial
    indexable: true
    render: ssg
    schema: ["Service","BreadcrumbList"]
    meta: { title: "International Cargo Services India | Indo Canadian Cargo Man", description: "International cargo, courier and relocation to and from India: routes to Canada, the USA and Dubai, Indian customs and TR basics, office and quotes." }
    cta: "Get a quote"
    linksTo: ["/countries","/routes/india-to-canada","/routes/canada-to-india","/routes/india-to-usa","/routes/usa-to-india","/routes/india-to-dubai","/routes/dubai-to-india","/offices/india","/services/international-relocation","/services/courier","/services/air-freight","/services/ocean-freight","/pricing-calculator?from=india"]
  - path: "/countries/dubai"
    template: country
    purpose: "Market hub: services available in this market, all 6 routes touching it (3 out, 3 in), import basics with official links, office."
    primaryQuery: "international shipping company dubai"
    secondaryQueries: ["cargo company in dubai","international movers dubai","freight forwarder uae"]
    intent: commercial
    indexable: true
    render: ssg
    schema: ["Service","BreadcrumbList"]
    meta: { title: "Dubai & UAE International Shipping | Indo Canadian Cargo Man", description: "Shipping, cargo and relocation to and from Dubai and the UAE: routes to Canada, the USA and India, UAE customs basics, our Dubai office and quotes." }
    cta: "Get a quote"
    linksTo: ["/countries","/routes/dubai-to-canada","/routes/canada-to-dubai","/routes/dubai-to-usa","/routes/usa-to-dubai","/routes/dubai-to-india","/routes/india-to-dubai","/offices/dubai","/services/international-relocation","/services/courier","/services/air-freight","/services/ocean-freight","/pricing-calculator?from=dubai"]
  - path: "/routes/canada-to-india"
    template: route
    purpose: "Directional route Canada -> India: modes, what people ship on this lane, destination import rules (official links), documents, rate-table pricing or quote fallback, FAQs."
    primaryQuery: "shipping from canada to india"
    secondaryQueries: ["courier from canada to india","cargo to india from canada","moving from canada to india"]
    intent: commercial
    indexable: true
    render: ssg
    schema: ["Service","BreadcrumbList"]
    meta: { title: "Canada to India Shipping & Courier | Indo Canadian Cargo Man", description: "Ship parcels, personal effects and household goods from Canada to India by air or sea, door to door. Customs and TR guidance, indicative pricing and a quote." }
    cta: "Calculate / Get a quote"
    linksTo: ["/countries/canada","/countries/india","/routes/india-to-canada","/insights/transfer-of-residence-india","/services/courier","/services/international-relocation","/services/air-freight","/services/ocean-freight","/offices/canada","/offices/india","/pricing-calculator?from=canada&to=india","/quote/courier?from=canada&to=india"]
  - path: "/routes/canada-to-usa"
    template: route
    purpose: "Directional route Canada -> USA: modes, what people ship on this lane, destination import rules (official links), documents, rate-table pricing or quote fallback, FAQs."
    primaryQuery: "shipping from canada to usa"
    secondaryQueries: ["moving from canada to usa","cross border shipping canada to usa","ltl freight canada to usa"]
    intent: commercial
    indexable: true
    render: ssg
    schema: ["Service","BreadcrumbList"]
    meta: { title: "Canada to USA Shipping & Moving | Indo Canadian Cargo Man", description: "Cross-border shipping from Canada to the USA: LTL and full-truckload freight, household moves and parcels. US customs basics and indicative pricing." }
    cta: "Calculate / Get a quote"
    linksTo: ["/countries/canada","/countries/usa","/routes/usa-to-canada","/services/road-transportation","/services/international-relocation","/services/ecommerce-logistics","/services/courier","/offices/canada","/offices/usa","/pricing-calculator?from=canada&to=usa","/quote/courier?from=canada&to=usa"]
  - path: "/routes/canada-to-dubai"
    template: route
    purpose: "Directional route Canada -> Dubai: modes, what people ship on this lane, destination import rules (official links), documents, rate-table pricing or quote fallback, FAQs."
    primaryQuery: "shipping from canada to dubai"
    secondaryQueries: ["moving from canada to dubai","cargo from canada to uae","courier from canada to dubai"]
    intent: commercial
    indexable: true
    render: ssg
    schema: ["Service","BreadcrumbList"]
    meta: { title: "Canada to Dubai Shipping & Moving | Indo Canadian Cargo Man", description: "Moving to Dubai from Canada? Ship household goods by sea, urgent items by air and parcels by courier. UAE customs basics, indicative pricing and a quote." }
    cta: "Calculate / Get a quote"
    linksTo: ["/countries/canada","/countries/dubai","/routes/dubai-to-canada","/insights/moving-to-dubai-shipping-household-goods","/services/international-relocation","/services/ocean-freight","/services/air-freight","/services/courier","/offices/canada","/offices/dubai","/pricing-calculator?from=canada&to=dubai","/quote/relocation?from=canada&to=dubai"]
  - path: "/routes/usa-to-canada"
    template: route
    purpose: "Directional route USA -> Canada: modes, what people ship on this lane, destination import rules (official links), documents, rate-table pricing or quote fallback, FAQs."
    primaryQuery: "shipping from usa to canada"
    secondaryQueries: ["moving from usa to canada","cross border freight usa to canada","courier from usa to canada"]
    intent: commercial
    indexable: true
    render: ssg
    schema: ["Service","BreadcrumbList"]
    meta: { title: "USA to Canada Shipping & Moving | Indo Canadian Cargo Man", description: "Moving or shipping from the USA to Canada: household goods, LTL and truckload freight and parcels. CBSA settler basics, indicative pricing and a quote request." }
    cta: "Calculate / Get a quote"
    linksTo: ["/countries/usa","/countries/canada","/routes/canada-to-usa","/services/road-transportation","/services/international-relocation","/services/ecommerce-logistics","/services/courier","/offices/usa","/offices/canada","/pricing-calculator?from=usa&to=canada","/quote/courier?from=usa&to=canada"]
  - path: "/routes/usa-to-india"
    template: route
    purpose: "Directional route USA -> India: modes, what people ship on this lane, destination import rules (official links), documents, rate-table pricing or quote fallback, FAQs."
    primaryQuery: "shipping from usa to india"
    secondaryQueries: ["courier from usa to india","cargo from usa to india","moving from usa to india"]
    intent: commercial
    indexable: true
    render: ssg
    schema: ["Service","BreadcrumbList"]
    meta: { title: "USA to India Shipping & Courier | Indo Canadian Cargo Man", description: "Send parcels, cargo and household goods from the USA to India by air or sea. Transfer of Residence basics, documents, indicative pricing and a fast quote form." }
    cta: "Calculate / Get a quote"
    linksTo: ["/countries/usa","/countries/india","/routes/india-to-usa","/insights/transfer-of-residence-india","/services/courier","/services/international-relocation","/services/air-freight","/services/ocean-freight","/offices/usa","/offices/india","/pricing-calculator?from=usa&to=india","/quote/courier?from=usa&to=india"]
  - path: "/routes/usa-to-dubai"
    template: route
    purpose: "Directional route USA -> Dubai: modes, what people ship on this lane, destination import rules (official links), documents, rate-table pricing or quote fallback, FAQs."
    primaryQuery: "moving from usa to dubai"
    secondaryQueries: ["shipping from usa to dubai","shipping household goods usa to dubai","cargo from usa to uae"]
    intent: commercial
    indexable: true
    render: ssg
    schema: ["Service","BreadcrumbList"]
    meta: { title: "USA to Dubai Shipping & Moving | Indo Canadian Cargo Man", description: "Relocating from the USA to Dubai: sea freight for household goods, air freight for essentials and courier for documents. UAE customs basics and a quote request." }
    cta: "Calculate / Get a quote"
    linksTo: ["/countries/usa","/countries/dubai","/routes/dubai-to-usa","/insights/moving-to-dubai-shipping-household-goods","/services/international-relocation","/services/ocean-freight","/services/air-freight","/services/commercial-cargo","/offices/usa","/offices/dubai","/pricing-calculator?from=usa&to=dubai","/quote/relocation?from=usa&to=dubai"]
  - path: "/routes/india-to-canada"
    template: route
    purpose: "Directional route India -> Canada: modes, what people ship on this lane, destination import rules (official links), documents, rate-table pricing or quote fallback, FAQs."
    primaryQuery: "courier from india to canada"
    secondaryQueries: ["shipping from india to canada","cargo from india to canada","moving from india to canada"]
    intent: commercial
    indexable: true
    render: ssg
    schema: ["Service","BreadcrumbList"]
    meta: { title: "India to Canada Courier & Cargo | Indo Canadian Cargo Man", description: "Send courier, cargo and household goods from India to Canada: student boxes, family parcels and full moves. CBSA basics, indicative pricing and a quick quote." }
    cta: "Calculate / Get a quote"
    linksTo: ["/countries/india","/countries/canada","/routes/canada-to-india","/services/courier","/services/international-relocation","/services/air-freight","/services/ecommerce-logistics","/services/ocean-freight","/offices/india","/offices/canada","/pricing-calculator?from=india&to=canada","/quote/courier?from=india&to=canada"]
  - path: "/routes/india-to-usa"
    template: route
    purpose: "Directional route India -> USA: modes, what people ship on this lane, destination import rules (official links), documents, rate-table pricing or quote fallback, FAQs."
    primaryQuery: "courier from india to usa"
    secondaryQueries: ["shipping from india to usa","cargo from india to usa","india to usa parcel service"]
    intent: commercial
    indexable: true
    render: ssg
    schema: ["Service","BreadcrumbList"]
    meta: { title: "India to USA Courier & Cargo | Indo Canadian Cargo Man", description: "Courier, cargo and e-commerce shipments from India to the USA: parcels, commercial freight and personal effects. US customs basics and indicative pricing." }
    cta: "Calculate / Get a quote"
    linksTo: ["/countries/india","/countries/usa","/routes/usa-to-india","/services/courier","/services/ecommerce-logistics","/services/air-freight","/services/commercial-cargo","/services/ocean-freight","/offices/india","/offices/usa","/pricing-calculator?from=india&to=usa","/quote/courier?from=india&to=usa"]
  - path: "/routes/india-to-dubai"
    template: route
    purpose: "Directional route India -> Dubai: modes, what people ship on this lane, destination import rules (official links), documents, rate-table pricing or quote fallback, FAQs."
    primaryQuery: "courier from india to dubai"
    secondaryQueries: ["cargo from india to dubai","shipping from india to uae","india to dubai cargo per kg"]
    intent: commercial
    indexable: true
    render: ssg
    schema: ["Service","BreadcrumbList"]
    meta: { title: "India to Dubai Courier & Cargo | Indo Canadian Cargo Man", description: "Send courier and cargo from India to Dubai and the UAE: parcels, commercial freight and relocation shipments. UAE customs basics and indicative pricing." }
    cta: "Calculate / Get a quote"
    linksTo: ["/countries/india","/countries/dubai","/routes/dubai-to-india","/services/courier","/services/commercial-cargo","/services/air-freight","/services/ocean-freight","/services/international-relocation","/offices/india","/offices/dubai","/pricing-calculator?from=india&to=dubai","/quote/courier?from=india&to=dubai"]
  - path: "/routes/dubai-to-canada"
    template: route
    purpose: "Directional route Dubai -> Canada: modes, what people ship on this lane, destination import rules (official links), documents, rate-table pricing or quote fallback, FAQs."
    primaryQuery: "moving from dubai to canada"
    secondaryQueries: ["shipping from dubai to canada","cargo from dubai to canada","courier from uae to canada"]
    intent: commercial
    indexable: true
    render: ssg
    schema: ["Service","BreadcrumbList"]
    meta: { title: "Dubai to Canada Shipping & Moving | Indo Canadian Cargo Man", description: "Moving from Dubai to Canada: household goods by sea, urgent items by air and parcels by courier. CBSA settler and goods-to-follow basics, plus a quote request." }
    cta: "Calculate / Get a quote"
    linksTo: ["/countries/dubai","/countries/canada","/routes/canada-to-dubai","/services/international-relocation","/services/ocean-freight","/services/air-freight","/services/courier","/offices/dubai","/offices/canada","/pricing-calculator?from=dubai&to=canada","/quote/relocation?from=dubai&to=canada"]
  - path: "/routes/dubai-to-usa"
    template: route
    purpose: "Directional route Dubai -> USA: modes, what people ship on this lane, destination import rules (official links), documents, rate-table pricing or quote fallback, FAQs."
    primaryQuery: "shipping from dubai to usa"
    secondaryQueries: ["moving from dubai to usa","cargo from dubai to usa","courier from uae to usa"]
    intent: commercial
    indexable: true
    render: ssg
    schema: ["Service","BreadcrumbList"]
    meta: { title: "Dubai to USA Shipping & Moving | Indo Canadian Cargo Man", description: "Ship cargo, parcels and household goods from Dubai to the USA by air or sea. US customs basics for returning residents, indicative pricing and a quote request." }
    cta: "Calculate / Get a quote"
    linksTo: ["/countries/dubai","/countries/usa","/routes/usa-to-dubai","/services/international-relocation","/services/ocean-freight","/services/air-freight","/services/commercial-cargo","/services/courier","/offices/dubai","/offices/usa","/pricing-calculator?from=dubai&to=usa","/quote/relocation?from=dubai&to=usa"]
  - path: "/routes/dubai-to-india"
    template: route
    purpose: "Directional route Dubai -> India: modes, what people ship on this lane, destination import rules (official links), documents, rate-table pricing or quote fallback, FAQs."
    primaryQuery: "cargo from dubai to india"
    secondaryQueries: ["dubai to india cargo door to door","courier from dubai to india","shipping household goods from dubai to india"]
    intent: commercial
    indexable: true
    render: ssg
    schema: ["Service","BreadcrumbList"]
    meta: { title: "Dubai to India Cargo & Courier | Indo Canadian Cargo Man", description: "Door-to-door cargo and courier from Dubai to India, plus household goods for families moving home. TR and baggage basics, indicative pricing and a quote." }
    cta: "Calculate / Get a quote"
    linksTo: ["/countries/dubai","/countries/india","/routes/india-to-dubai","/insights/transfer-of-residence-india","/services/courier","/services/international-relocation","/services/ocean-freight","/services/air-freight","/offices/dubai","/offices/india","/pricing-calculator?from=dubai&to=india","/quote/courier?from=dubai&to=india"]
  - path: "/pricing-calculator"
    template: calculator
    purpose: "Tool. Server-rendered explainer (per-kg vs CBM vs container, surcharges, validity) plus the interactive widget. Params prefill only."
    primaryQuery: "international shipping cost calculator"
    secondaryQueries: ["canada to india shipping cost calculator","cbm calculator","volumetric weight calculator"]
    intent: transactional
    indexable: true
    render: ssg
    schema: ["WebApplication","BreadcrumbList"]
    meta: { title: "Shipping Cost Calculator | Indo Canadian Cargo Man", description: "Estimate courier, air, sea, pallet and container costs between Canada, the USA, India and Dubai in CAD, USD, INR or AED. Indicative only; confirm with a quote." }
    cta: "Request a confirmed quote"
    linksTo: ["/quote","/insights/cbm-vs-per-kg-shipping-cost","/countries","/services/courier","/services/ocean-freight","/services/air-freight"]
  - path: "/offices"
    template: offices-hub
    purpose: "Hub for 4 office pages; partners clearly separated."
    primaryQuery: "indo canadian cargo man office"
    secondaryQueries: ["indo canadian cargo man address","indo canadian cargo man phone number"]
    intent: navigational
    indexable: true
    render: ssg
    schema: ["CollectionPage","BreadcrumbList"]
    meta: { title: "Office Locations & Hours | Indo Canadian Cargo Man", description: "Find our offices in Canada, the USA, India and Dubai with hours, local time zones, maps and directions. Partners are listed separately from our own offices." }
    cta: "Contact an office"
    linksTo: ["/offices/canada","/offices/usa","/offices/india","/offices/dubai","/contact"]
  - path: "/offices/canada"
    template: office
    purpose: "Local page. City goes in H1/title once confirmed. No LocalBusiness markup with unverified NAP."
    primaryQuery: "indo canadian cargo man canada"
    secondaryQueries: ["cargo company near me (Canadian city TBC)","courier office (city TBC)"]
    intent: local
    indexable: true
    render: ssg
    schema: ["LocalBusiness","BreadcrumbList"]
    meta: { title: "Canada Office: Hours & Directions | Indo Canadian Cargo Man", description: "Visit or call our Canada office: address, opening hours, local time zone, map and directions, plus the services and routes handled from this location." }
    cta: "Call / WhatsApp / directions"
    linksTo: ["/offices","/countries/canada","/routes/canada-to-usa","/routes/canada-to-india","/routes/canada-to-dubai","/quote"]
  - path: "/offices/usa"
    template: office
    purpose: "Local page. City goes in H1/title once confirmed. No LocalBusiness markup with unverified NAP."
    primaryQuery: "indo canadian cargo man usa"
    secondaryQueries: ["cargo company near me (US city TBC)","courier office (city TBC)"]
    intent: local
    indexable: true
    render: ssg
    schema: ["LocalBusiness","BreadcrumbList"]
    meta: { title: "USA Office: Hours & Directions | Indo Canadian Cargo Man", description: "Visit or call our US office: address, opening hours, local time zone, map and directions, plus the services and routes handled from this location." }
    cta: "Call / WhatsApp / directions"
    linksTo: ["/offices","/countries/usa","/routes/usa-to-canada","/routes/usa-to-india","/routes/usa-to-dubai","/quote"]
  - path: "/offices/india"
    template: office
    purpose: "Local page. City goes in H1/title once confirmed. No LocalBusiness markup with unverified NAP."
    primaryQuery: "indo canadian cargo man india"
    secondaryQueries: ["cargo company near me (Indian city TBC)","courier office (city TBC)"]
    intent: local
    indexable: true
    render: ssg
    schema: ["LocalBusiness","BreadcrumbList"]
    meta: { title: "India Office: Hours & Directions | Indo Canadian Cargo Man", description: "Visit or call our India office: address, opening hours, local time zone, map and directions, plus the services and routes handled from this location." }
    cta: "Call / WhatsApp / directions"
    linksTo: ["/offices","/countries/india","/routes/india-to-canada","/routes/india-to-usa","/routes/india-to-dubai","/quote"]
  - path: "/offices/dubai"
    template: office
    purpose: "Local page. City goes in H1/title once confirmed. No LocalBusiness markup with unverified NAP."
    primaryQuery: "indo canadian cargo man dubai"
    secondaryQueries: ["cargo company near me dubai","courier office dubai"]
    intent: local
    indexable: true
    render: ssg
    schema: ["LocalBusiness","BreadcrumbList"]
    meta: { title: "Dubai Office: Hours & Directions | Indo Canadian Cargo Man", description: "Visit or call our Dubai office: address, opening hours, local time zone, map and directions, plus the services and routes handled from this location." }
    cta: "Call / WhatsApp / directions"
    linksTo: ["/offices","/countries/dubai","/routes/dubai-to-canada","/routes/dubai-to-usa","/routes/dubai-to-india","/quote"]
  - path: "/insights"
    template: blog-index
    purpose: "Article hub; paginated with real links once >12 posts."
    primaryQuery: "international shipping guides"
    secondaryQueries: ["moving abroad shipping tips","customs guides canada india uae"]
    intent: informational
    indexable: true
    render: ssg
    schema: ["Blog","BreadcrumbList"]
    meta: { title: "Shipping & Relocation Insights | Indo Canadian Cargo Man", description: "Practical guides to international shipping and relocation between Canada, the USA, India and Dubai: customs, pricing, documents and planning your move." }
    cta: "Read"
    linksTo: ["/insights/transfer-of-residence-india","/insights/cbm-vs-per-kg-shipping-cost","/insights/moving-to-dubai-shipping-household-goods"]
  - path: "/insights/transfer-of-residence-india"
    template: article
    purpose: "Informational spoke feeding routes/services; needs a real named author (Person) and review date."
    primaryQuery: "transfer of residence india"
    secondaryQueries: ["tr baggage rules india","shipping household goods to india from canada","unaccompanied baggage india customs"]
    intent: informational
    indexable: true
    render: ssg
    schema: ["Article","BreadcrumbList"]
    meta: { title: "India Transfer of Residence Guide | Indo Canadian Cargo Man", description: "Returning to India? How Transfer of Residence works for household goods: eligibility, unaccompanied baggage, documents and duty, with links to CBIC rules." }
    cta: "Calculate / Get a quote"
    linksTo: ["/insights","/routes/canada-to-india","/routes/usa-to-india","/routes/dubai-to-india","/countries/india","/services/international-relocation","/quote/relocation"]
  - path: "/insights/cbm-vs-per-kg-shipping-cost"
    template: article
    purpose: "Informational spoke feeding routes/services; needs a real named author (Person) and review date."
    primaryQuery: "how to calculate cbm for shipping"
    secondaryQueries: ["volumetric weight calculation","chargeable weight air freight","cbm to cft"]
    intent: informational
    indexable: true
    render: ssg
    schema: ["Article","BreadcrumbList"]
    meta: { title: "How to Calculate CBM for Shipping | Indo Canadian Cargo Man", description: "Per kg, volumetric weight or CBM? How couriers, air freight and sea freight calculate chargeable weight, with worked examples and a free calculator." }
    cta: "Calculate / Get a quote"
    linksTo: ["/insights","/pricing-calculator","/services/air-freight","/services/ocean-freight","/services/courier","/routes/canada-to-india","/quote/freight"]
  - path: "/insights/moving-to-dubai-shipping-household-goods"
    template: article
    purpose: "Informational spoke feeding routes/services; needs a real named author (Person) and review date."
    primaryQuery: "shipping household goods to dubai"
    secondaryQueries: ["moving to dubai from canada","uae customs personal effects","moving to dubai from usa"]
    intent: informational
    indexable: true
    render: ssg
    schema: ["Article","BreadcrumbList"]
    meta: { title: "Shipping Household Goods to Dubai | Indo Canadian Cargo Man", description: "Planning a move to Dubai? How to ship household goods to the UAE: sea vs air, customs for used personal effects, documents, restricted items and costs." }
    cta: "Calculate / Get a quote"
    linksTo: ["/insights","/routes/canada-to-dubai","/routes/usa-to-dubai","/routes/india-to-dubai","/countries/dubai","/services/international-relocation","/quote/relocation"]
  - path: "/quote"
    template: quote-hub
    purpose: "Menu target for 'Contact Us / Get a Quote'. Three cards -> 3 forms; contact details + WhatsApp link to /contact."
    primaryQuery: "international shipping quote"
    secondaryQueries: ["moving quote international","freight quote","courier quote canada to india"]
    intent: transactional
    indexable: true
    render: ssg
    schema: ["WebPage","BreadcrumbList"]
    meta: { title: "Get a Shipping or Moving Quote | Indo Canadian Cargo Man", description: "Request a quote for an international move, a courier shipment or commercial freight between Canada, the USA, India and Dubai. Choose your form to begin." }
    cta: "Choose a form"
    linksTo: ["/quote/relocation","/quote/courier","/quote/freight","/contact","/pricing-calculator"]
  - path: "/quote/relocation"
    template: quote-form
    purpose: "Form only. noindex,follow; excluded from sitemap; canonical = self without params."
    intent: transactional
    indexable: false
    render: ssg
    schema: ["WebPage"]
    meta: { title: "Request a Relocation Quote | Indo Canadian Cargo Man", description: "Tell us about an international move: origin, destination, contents and dates. Our team replies with a confirmed quote." }
    cta: "Submit / WhatsApp"
    linksTo: ["/quote","/pricing-calculator","/contact"]
  - path: "/quote/courier"
    template: quote-form
    purpose: "Form only. noindex,follow; excluded from sitemap; canonical = self without params."
    intent: transactional
    indexable: false
    render: ssg
    schema: ["WebPage"]
    meta: { title: "Request a Courier Quote | Indo Canadian Cargo Man", description: "Tell us about a courier or small-package shipment: origin, destination, contents and dates. Our team replies with a confirmed quote." }
    cta: "Submit / WhatsApp"
    linksTo: ["/quote","/pricing-calculator","/contact"]
  - path: "/quote/freight"
    template: quote-form
    purpose: "Form only. noindex,follow; excluded from sitemap; canonical = self without params."
    intent: transactional
    indexable: false
    render: ssg
    schema: ["WebPage"]
    meta: { title: "Request a Freight Quote | Indo Canadian Cargo Man", description: "Tell us about air, ocean, road or commercial freight: origin, destination, contents and dates. Our team replies with a confirmed quote." }
    cta: "Submit / WhatsApp"
    linksTo: ["/quote","/pricing-calculator","/contact"]
  - path: "/contact"
    template: contact
    purpose: "Contact channels, office cards, general enquiry form; links to the 3 quote forms."
    primaryQuery: "indo canadian cargo man contact"
    secondaryQueries: ["indo canadian cargo man whatsapp","indo canadian cargo man email"]
    intent: navigational
    indexable: true
    render: ssg
    schema: ["ContactPage","BreadcrumbList"]
    meta: { title: "Contact Us | Indo Canadian Cargo Man", description: "Reach Indo Canadian Cargo Man by phone, WhatsApp or email, or visit an office in Canada, the USA, India or Dubai. Need a price? Request a quote online." }
    cta: "WhatsApp / call"
    linksTo: ["/offices","/quote","/quote/relocation","/quote/courier","/quote/freight"]
  - path: "/privacy"
    template: legal
    purpose: "Legal; indexable but not optimised. Footer only."
    intent: navigational
    indexable: true
    render: ssg
    schema: ["WebPage"]
    meta: { title: "Privacy Policy | Indo Canadian Cargo Man" }
    cta: "-"
    linksTo: ["/contact"]
  - path: "/terms"
    template: legal
    purpose: "Legal; indexable but not optimised. Footer only."
    intent: navigational
    indexable: true
    render: ssg
    schema: ["WebPage"]
    meta: { title: "Terms of Service | Indo Canadian Cargo Man" }
    cta: "-"
    linksTo: ["/contact"]
  - path: "/admin/rates"
    template: admin
    purpose: "Browser-local rate editor. noindex,nofollow, not linked, not in sitemap (real build: behind auth)."
    intent: navigational
    indexable: false
    render: ssg
    schema: []
    meta: { title: "Rate admin | Indo Canadian Cargo Man" }
    cta: "-"
    linksTo: []

```

## 12. Summary: URL scheme decisions
1. Base `https://www.kushbatra.com/website/indo-canadian-cargo-man`, lowercase, hyphenated, no trailing slash, no dates, no IDs. A client-domain move is a 1:1 path-preserving 301.
2. Services sit under `/services/<head-term>`: 7 short slugs (`courier`, not `courier-small-packages`), with a `/services` hub as the breadcrumb parent.
3. Country hubs are `/countries/{canada,usa,india,dubai}`, and `/countries` holds the full 4x3 route matrix.
4. Routes are flat and directional: `/routes/<from>-to-<to>`, so the slug equals the query phrasing. 12 pages, never merged, no `/routes` index.
5. `dubai`, not `uae`, as the key everywhere (searcher phrasing, plus it matches `CountryId` in `pricing.ts`). "UAE" appears in titles and copy.
6. Offices are `/offices/<country>`: country keys stay stable while cities are unconfirmed, and the city goes in the H1.
7. The calculator is `/pricing-calculator`. `?from=&to=&service=` only prefills it, and the canonical is the clean URL.
8. `/quote` is the indexable chooser (the menu target). `/quote/{relocation,courier,freight}` are `noindex,follow` forms that take route params. `/contact` is a separate page.
9. Insights live at `/insights/<slug>` with no dates or categories. 3 launch articles: TR India, CBM vs per kg, moving to Dubai.
10. Every page is SSG and at most 2 clicks from home (mega-menu plus footer route matrix). `/admin/rates` is noindex and unlinked. 45 pages, 41 indexable.
