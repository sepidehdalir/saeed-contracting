# SEO and qualified-enquiry progress log

This log records verified observations, changes, editorial decisions and outreach preparation. No customer-level information, paid promotions or invented performance data.

## 2026-12-27 — baseline review and repair-intent improvement

### Verified production and checks before this PR

- Crawled all **17** sitemap entries on https://saeedcontracting.ca: 17 returned HTTP 200; 17 had one H1, a matching apex canonical and `index, follow`. Titles and descriptions were present and distinct. Each page contained quote and phone links. This verifies crawl readiness, not Google's actual indexing.
- https://saeedcontracting.ca/robots.txt permits public crawling and excludes /api/; sitemap is specified. The existing guide at /guides/home-repair-quote-north-vancouver is live.
- Live quote pages with `?service=general-repairs` and `?service=property-maintenance` returned 200, displayed the form in direct-send mode and preselected the corresponding service. Public phone/email links remain unchanged. No live form was submitted, so delivery, actual calls and completed leads were not verified. Mobile browser smoke test could not run locally because the Chromium executable was absent; CI browser checks must pass.
- Previous main commit [028ede9](https://github.com/sepidehdalir/saeed-contracting/commit/028ede980e4ede435a81b123b53e98d638239489), [PR #1](https://github.com/sepidehdalir/saeed-contracting/pull/1): GitHub Actions [run 52067711737](https://github.com/sepidehdalir/saeed-contracting/actions/runs/52067711737) passed lint, typecheck, tests, build, e2e and delivery tests; Vercel GitHub status succeeded. Direct Vercel API listed no authorized projects and returned project/deployment permission/not-found errors; dashboard logs and analytics remain unavailable through that connector.
- GSC Wizard returned `payment_required`. No subscription was purchased. Search Console clicks, impressions, CTR, average position, Google indexing counts, analytics sessions, qualified form submissions, phone enquiries and booked work remain **unknown**, not zero. Previous SEO plan records uncertainty about receipt at the public mailbox; preserve public email and existing Resend routing and do not validate by sending an unsolicited test.

### Low-risk change (published via PR #2)

Expanded the existing general-repairs service page with distinct decision support for sticking interior doors and hardware, and small drywall/trim damage. It helps visitors describe specific symptoms and distinguish straightforward work from cases needing assessment; it does not add a thin location or service page, pricing promises, regulated trade claims or new tracking. Existing service-specific quote path and all routes remain unchanged.

Research observed 2026-12-27 (qualitative search visibility, no verified demand volumes or positions):
- [Formex local handyman page](https://formexconstructions.com/handyman-north-vancouver/): symptom-based door and drywall scope and specific pricing. Our response: useful scope guidance, no invented pricing.
- [Carlton Home Services](https://www.carltonhomeservices.ca/): local repairs and maintenance for homeowners and property managers.
- [Northstead Home Co.](https://northsteadhome.ca/services/home-repairs-maintenance): local repair vs replacement assessment and small repair lists.
- [Moodyville Construction](https://moodyvilleconstruction.ca/services/): local general contracting and carpentry/door services.
- Search themes seen: home repairs North Vancouver, handyman North Vancouver, drywall patching, door adjustment, maintenance. Broad service pages already cover these topics; existing general-repairs page is the intent owner, not a new page. Search results are evidence of competitor coverage, not market-volume measurements.

### Weekly editorial review (Dec 21–27, Vancouver)

| Topic | URL / destination | Status |
| --- | --- | --- |
| How to get a home repair quote in North Vancouver | /guides/home-repair-quote-north-vancouver | Live; published through PR #1 on Dec 26 local time, verified Dec 27. One guide this week. |
| Repair-specific page improvements | /services/general-repairs | Live; PR #2 merged and the added headings verified on Dec 28. Not a new article. |
| Local guest editorial / directory opportunity | docs/SEO-OUTREACH-2026-12-27.md | Draft only; nothing submitted. |

### Next editorial week: Dec 28–Jan 3

At most three original guides, only if research and preview checks justify publication. No need to use the entire allowance. Do not repeat the quote-cost guide.

| Priority | Proposed customer guide | Evidence / unique focus | Conversion and visual |
| --- | --- | --- | --- |
| 1 | Rental turnover repairs: a room-by-room handover checklist | Current property-maintenance scope and competitor property-manager positioning; check current BC tenancy/strata guidance before writing. Distinguish condition recording from repair work and approval. | Link property maintenance, painting, general repairs and prefilled quote; original printable room checklist (no customer data). |
| 2 | Wet-weather deck and fence repair: what to document before a visit | North Vancouver's frequent rain according to the [City's heavy rainfall guidance](https://www.cnv.org/home-property/emergency-preparedness/heavy-rainfall); existing deck/fence service. Focus on visible symptoms and when to stop using an unsafe area; not DIY structural repair. | Deck/fence prefilled CTA; simple labeled illustration or original checklist, not presented as project photographs. |
| 3 (conditional) | Condo installation planning: wall mounting, furniture anchoring and building access | Existing TV mounting and furniture assembly services; confirm strata approval guidance and relevance. Not generic quote advice or a city-specific doorway. | Relevant service links and prefilled CTA; original planning diagram clearly illustrative. |

Next priorities: verify PR and production; analyze authorized GSC/analytics if access becomes available; prioritize the rental-turnover guide using first-party evidence if possible; check directory eligibility without submitting or disclosing a private address. Compare aggregated qualified enquiries by service and source only when reliable measurement exists. Keep a baseline of actual successful form requests, answered qualified calls, booked work and source where already collected lawfully. Never treat quote-page visits, call-link clicks or emails prepared as enquiries. No tracking changes without consent/authorization.


## 2026-12-28 — rental turnover service guide and referral research

### Production baseline and measurement

- Rechecked the live sitemap and all 17 URLs using the included free Firecrawl basic-scrape allowance: 17/17 returned 200, each had one H1, self-matching canonical, index/follow, unique title/description, quote and phone links. The robots file allows public pages, excludes /api/ and links to the sitemap. These are crawl-readiness observations, not a Google index count.
- The general-repairs additions from [PR #2](https://github.com/sepidehdalir/saeed-contracting/pull/2) are live. Main commit [5c0b758](https://github.com/sepidehdalir/saeed-contracting/commit/5c0b7583b79ee23985d57b2afbc65553583fca9c), [GitHub Actions run 52129320205](https://github.com/sepidehdalir/saeed-contracting/actions/runs/52129320205), passed lint, typecheck, tests, build, browser E2E and delivery tests; GitHub reported Vercel success. No failed checks in that verified run. Direct Vercel project API still returned 404; dashboard logs unavailable through connector.
- Live /request-a-quote?service=property-maintenance returned 200, showed the direct-send form and preselected Property Maintenance. Existing telephone and public email links inspected; no live request/call was made. Actual delivery and lead count remain unverified.
- GSC Wizard returned payment_required; did not subscribe. Authorized first-party Search Console or analytics property data was not available this run. Actual clicks, impressions, average position, Google indexed URL count, form submissions, calls, conversion rates and enquiries remain unknown. Do not infer zero from absence of access or search results. No new tracking or spending.

### Evidence and change — published via PR #3 on Dec 29

- Existing intent owner: /services/property-maintenance. No new near-duplicate location page. Improved the metadata description and added a practical rental-turnover room checklist, sequencing before final touch-ups, a service-specific quote checklist and a FAQ in the existing page's content data. This is this week's first substantive guide, integrated into the service page rather than a new route. Scope remains minor repair and maintenance; no cleaning, regulated trade, pricing, scheduling or credential promises added. No framework/template, brand, routing, quote recipients, tracking or settings changes.
- A printable original checklist is included as an internal draft in [RENTAL-TURNOVER-CHECKLIST.md](RENTAL-TURNOVER-CHECKLIST.md); it is not a public download or a customer record. No invented project photographs.
- Local-intent evidence: searches for North Vancouver rental turnover repairs/property maintenance and handyman/property manager services showed local repair providers (North Van Handyman and Phalanx) alongside regional turnover-service businesses. [AVM turnover positioning](https://avmbuildingservices.ca/property-management-cleaning/turnovers-without-the-hassle-one-coordinated-service-for-metro-vancouver-rentals/) and [Eddy Property Services](https://eddyproperty.net/) illustrate coordinated rental work. Their offerings are not claims about Saeed or proof of local query volume. Focus on the existing approved repair scope, clear handover and a quote rather than broad cleaning or full-service promises.
- Reference for separating condition inspection from repair scope: [BC Residential Tenancy Branch condition inspection report RTB-27](https://www2.gov.bc.ca/assets/gov/housing-and-tenancy/residential-tenancies/forms/rtb27.pdf), [Residential Tenancy Act](https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/02078_01), and [Residential Tenancy Regulation](https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/477_2003). No legal interpretation of responsibility, deposits or notices is offered to customers.

### Dec 28–Jan 3 editorial and referral plan

| Priority | Destination | Status |
| --- | --- | --- |
| 1 Rental turnover repair checklist | Existing property-maintenance page | Live Dec 29 after successful preview verification and merge. |
| 2 Wet-weather deck and fence damage documentation | Existing deck/fence service or a guide only if non-duplicative | Research next; prioritize safety/access and the decision to assess. |
| 3 Condo wall mounting and furniture anchoring planning | Existing installation services or a guide, conditional on evidence | Research only if distinct from current pages and capacity permits. |
| Industry editorial pitch | [SEO-OUTREACH-2026-12-28.md](SEO-OUTREACH-2026-12-28.md) | Original draft; eligibility/interest and free editorial opportunity not confirmed; nothing sent or published externally. |

Next: inspect authorized Vercel preview for the new sections and prefilled quote path before merging, then check production. Free referral candidate Bing Places; verify existing listing and user approval before any external changes. Prioritize qualified aggregated enquiries by service/source when access exists, not raw visits. Keep all outreach drafts internal until explicit authorization.


## 2026-12-29 — rental guide published; wet-weather repair guide and local directories

- Resolved yesterday's preview blocker using the already authorized browser session. Vercel deployment [EsGyRc2…](https://vercel.com/celinadalir-stacks-projects/saeed-contracting/EsGyRc2hpVwpcGw9V6u6Nvybx3P7) was Ready for commit aab7d77. Rendered property-maintenance page showed the three new sections and FAQ; the service-specific link opened the quote form with Property Maintenance selected. The preview used the existing email-preparation fallback, while the production form already used direct send. No form sent. All six validation stages (lint, typecheck, unit tests, build, E2E, delivery) passed in [GitHub Actions 52330711028](https://github.com/sepidehdalir/saeed-contracting/actions/runs/52330711028).
- [PR #3](https://github.com/sepidehdalir/saeed-contracting/pull/3) merged today, squash commit [793d72a](https://github.com/sepidehdalir/saeed-contracting/commit/793d72a9b9c2f347c4e5d3dfb8e6fe770b9515bc); [production Vercel deployment](https://vercel.com/celinadalir-stacks-projects/saeed-contracting/4HJ2VjGnFgcT9YikoBviCkyCNVAN) reported success. Re-fetched all 17 sitemap URLs live after deployment: 17/17 HTTP 200, one H1 each, 17 matching canonicals, 17 index/follow, 17 distinct titles and descriptions, all quote+phone links. Robots and sitemap returned 200, public crawling permitted, /api/ excluded. No Google index count implied. The three new rental headings and new description are live, and /request-a-quote?service=property-maintenance returned 200, preselected Property Maintenance, displayed direct-send mode and correct public phone/email. No real submission or call; no lead count inferred.
- Authorized Search Console browser session showed welcome/Add a website with no existing accessible property; GSC Wizard previously required a paid subscription; no subscribe or setup changes. Vercel dashboard showed Web Analytics and Speed Insights not enabled. Clicks/impressions/CTR/positions, actual indexing and aggregated enquiries remain unknown. Direct Vercel connector still returned 404, but browser dashboard and rendered preview worked. No cost incurred; limited public crawling used existing free allowance.
- Research: [City of North Vancouver heavy rainfall](https://www.cnv.org/Home-Property/Emergency-Preparedness/Heavy-Rainfall) establishes local rain/drainage relevance. [CHOA balcony maintenance advisory](https://choa.bc.ca/wp-content/uploads/pdf/200/200-040%20Balconies.pdf) discusses drainage and escalation of suspected railing or structural issues; original copy directs safe reporting, not inspection by force or DIY repairs. Competitor [North Shore Fences](https://www.northshorefences.com/services) covers repair and rot prevention; [Fix-It-Pros](https://fix-it-pros.ca/deck-fence-repair/) covers wet-weather deck/fence repair, including posts and gates. Public results show relevant intent; no demand volume or ranking data. Avoid competitor-specific claims, full rebuild promises or duplicating the other business's fence repair guide.
- Today's proposed improvement: existing /services/deck-fence-repairs metadata, weather-specific photo/reporting guide, assessment boundary, service quote details and FAQ, not a new route. An original practical visual checklist remains an internal editorial asset: [WET-WEATHER-REPAIR-CHECKLIST.md](WET-WEATHER-REPAIR-CHECKLIST.md). No project photos claimed. No framework, template, routing, contact, brand, DNS, analytics or credentials changes. Published Dec 29 via PR #4 after successful CI and rendered preview; final verification is in the PR discussion.
- Free referral review: [Yellow Pages official free listing](https://solutions.yp.ca/post/free-business-listing-yp-ca) confirms a free public business profile, but request form includes an agreement and address visibility is not confirmed. [ContractorMatch provider page](https://enticmedia.com/contractormatch/) confirms no-cost listing/claim with paid CRM upsell and no independent credential verification. Prioritize Bing Places and YP only if existing profile/deduplication, privacy/address visibility and owner authorization are established. ContractorMatch lower priority until actual North Vancouver category activity and referral merit are verified. No listing, claim, paid subscription, disclosure of private address or external contact. Nothing sent; weekly LandlordBC pitch already prepared Dec 28; do not duplicate it.

### Editorial week (Dec 28–Jan 3)
| Item | Status |
| --- | --- |
| 1 Rental turnover | Published Dec 29 on Property Maintenance page via PR #3. |
| 2 Wet-weather deck and fence | Published Dec 29 on the existing deck/fence repairs page via PR #4. |
| 3 Condo installation planning | Conditional; research distinct questions and avoid repeating TV mounting or furniture service pages. |
| Industry pitch | LandlordBC draft complete; unsent, eligibility unconfirmed. |


## 2026-12-30 — condo installation planning and directory due diligence

- Main remained at [a29bc83](https://github.com/sepidehdalir/saeed-contracting/commit/a29bc831cf77ac75e615fa67e38a4866cd471a00), [PR #4](https://github.com/sepidehdalir/saeed-contracting/pull/4), which was merged and verified yesterday. Today's [production deployment](https://vercel.com/celinadalir-stacks-projects/saeed-contracting/3EKFzGSmW213MSUrvVEbG5TpnP3F) was Ready/Current in Vercel browser dashboard; GitHub status success. [Main CI run 52551211445](https://github.com/sepidehdalir/saeed-contracting/actions/runs/52551211445) completed all lint, typecheck, unit tests, build, E2E and delivery steps successfully. Direct Vercel connector still returned 404; authorized browser dashboard accessible. No failed checks in the verified latest run.
- Fresh public crawl, within existing free allowance: sitemap and robots 200; 17/17 sitemap URLs 200, one H1 each, 17 canonical matches and index/follow, unique titles/descriptions, and quote/phone links on all. The rental and wet-weather sections remained live. This establishes crawl readiness only; Google indexing count is unknown.
- Mobile-mode live public HTML inspection of /request-a-quote?service=tv-mounting-installations and /request-a-quote?service=furniture-assembly returned 200, correct selected service, direct-send form and unchanged public phone/email. No real form submitted or call made. This checks the conversion path, not successful live delivery or a completed lead; no full visual mobile layout or device performance claimed.
- Search Console in the existing authorized browser session again showed welcome/Add a website and no accessible property; Vercel dashboard showed Web Analytics and Speed Insights not enabled. No new subscriptions, tracking setup, consent change, DNS or verification changes. Clicks, impressions, search positions, actual indexed URLs, enquiries, call count and conversion rate remain unknown. Free GSC data would require access to the correct verified property; aggregated lead reporting requires existing authorized measurements.
- Local evidence: [North Shore Odd Jobs](https://www.northshoreoddjobs.ca/) and [Mt Seymour Handyman](https://www.mtseymourhandyman.com/) market TV mounting and furniture assembly; [iHost](https://services.ihost604.ca/expert-tv-wall-mount-installation-safe-secure-mounting/) targets installation and unit turnover across North Vancouver. The observations support relevant local search intent, not verified volume, position or lead counts. Distinguish Saeed's approved minor-installation scope through preparation and coordination, not borrowed credentials, price, speed or service claims. No electrical work advertised.
- [Health Canada furniture and television tip-over guidance](https://www.canada.ca/en/health-canada/services/household-products/furniture-appliance-television-tip-overs.html) supports securing furniture appropriately and following manufacturer instructions; [BC Strata Property Act Schedule of Standard Bylaws](https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/98043_18) supports checking applicable approvals, not assuming every wall or drilling task is allowed. Not individualized safety, legal or building-code advice.
- Proposed third substantive guide this week: integrated on /services/tv-mounting-installations rather than a duplicate route. Specific combined move-in preparation (whole-wall layout, furniture/TV fixing readiness, timing and list for quote) plus one FAQ and improved description. Existing page already had links to Furniture Assembly and General Repairs and a prefilled service CTA; retain these and avoid duplicated content on the assembly page. An original planning visual/checklist is stored in [CONDO-INSTALLATION-CHECKLIST.md](CONDO-INSTALLATION-CHECKLIST.md), internal asset only, not a claim about a client project. Changes pending CI, rendered preview and merge.
- Free referral due diligence: [North Shore Business Network registration](https://nsbn.ca/registration/) says a listing can be free, but [membership](https://nsbn.ca/membership/) offers directory inclusion with a $60 annual subscription and networking dues; [terms page](https://nsbn.ca/terms-conditions/) contains placeholder text rather than meaningful terms. Actual free standalone eligibility, data handling and ongoing referral value are unverified despite evidence of local directory listings. **Hold / do not register**. Keep Bing Places and Yellow Pages candidates ahead of it; no external publication, account signup, agreement, customer contact or spend. Weekly LandlordBC pitch remains prepared and unsent; no second pitch needed.

### Editorial pace (Dec 28–Jan 3)
| Item | Status |
| --- | --- |
| 1 Rental turnover | Live, verified again today. |
| 2 Wet-weather deck and fence | Live, verified again today. |
| 3 Condo installation planning | Drafted in this PR, pending validation/production. |
| Guest editorial / partnership | LandlordBC unsent educational pitch; eligibility unknown. |
After three guides, concentrate on conversion clarity, internal links, measurement access and qualified local referral opportunities rather than more articles this week. Continue only evidence-backed edits and no tracking or outreach without scope and authorization.
