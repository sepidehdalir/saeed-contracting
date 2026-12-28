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

### Evidence and change — pending PR checks and rendered preview

- Existing intent owner: /services/property-maintenance. No new near-duplicate location page. Improved the metadata description and added a practical rental-turnover room checklist, sequencing before final touch-ups, a service-specific quote checklist and a FAQ in the existing page's content data. This is this week's first substantive guide, integrated into the service page rather than a new route. Scope remains minor repair and maintenance; no cleaning, regulated trade, pricing, scheduling or credential promises added. No framework/template, brand, routing, quote recipients, tracking or settings changes.
- A printable original checklist is included as an internal draft in [RENTAL-TURNOVER-CHECKLIST.md](RENTAL-TURNOVER-CHECKLIST.md); it is not a public download or a customer record. No invented project photographs.
- Local-intent evidence: searches for North Vancouver rental turnover repairs/property maintenance and handyman/property manager services showed local repair providers (North Van Handyman and Phalanx) alongside regional turnover-service businesses. [AVM turnover positioning](https://avmbuildingservices.ca/property-management-cleaning/turnovers-without-the-hassle-one-coordinated-service-for-metro-vancouver-rentals/) and [Eddy Property Services](https://eddyproperty.net/) illustrate coordinated rental work. Their offerings are not claims about Saeed or proof of local query volume. Focus on the existing approved repair scope, clear handover and a quote rather than broad cleaning or full-service promises.
- Reference for separating condition inspection from repair scope: [BC Residential Tenancy Branch condition inspection report RTB-27](https://www2.gov.bc.ca/assets/gov/housing-and-tenancy/residential-tenancies/forms/rtb27.pdf), [Residential Tenancy Act](https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/02078_01), and [Residential Tenancy Regulation](https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/477_2003). No legal interpretation of responsibility, deposits or notices is offered to customers.

### Dec 28–Jan 3 editorial and referral plan

| Priority | Destination | Status |
| --- | --- | --- |
| 1 Rental turnover repair checklist | Existing property-maintenance page | Written in this PR; not live until preview and merge. |
| 2 Wet-weather deck and fence damage documentation | Existing deck/fence service or a guide only if non-duplicative | Research next; prioritize safety/access and the decision to assess. |
| 3 Condo wall mounting and furniture anchoring planning | Existing installation services or a guide, conditional on evidence | Research only if distinct from current pages and capacity permits. |
| Industry editorial pitch | [SEO-OUTREACH-2026-12-28.md](SEO-OUTREACH-2026-12-28.md) | Original draft; eligibility/interest and free editorial opportunity not confirmed; nothing sent or published externally. |

Next: inspect authorized Vercel preview for the new sections and prefilled quote path before merging, then check production. Free referral candidate Bing Places; verify existing listing and user approval before any external changes. Prioritize qualified aggregated enquiries by service/source when access exists, not raw visits. Keep all outreach drafts internal until explicit authorization.
