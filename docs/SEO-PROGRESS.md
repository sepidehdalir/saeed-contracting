# SEO and qualified-enquiry progress log

This log records verified observations, changes, editorial decisions and outreach preparation. No customer-level information, paid promotions or invented performance data.

## 2026-12-27 — baseline review and repair-intent improvement

### Verified production and checks before this PR

- Crawled all **17** sitemap entries on https://saeedcontracting.ca: 17 returned HTTP 200; 17 had one H1, a matching apex canonical and `index, follow`. Titles and descriptions were present and distinct. Each page contained quote and phone links. This verifies crawl readiness, not Google's actual indexing.
- https://saeedcontracting.ca/robots.txt permits public crawling and excludes /api/; sitemap is specified. The existing guide at /guides/home-repair-quote-north-vancouver is live.
- Live quote pages with `?service=general-repairs` and `?service=property-maintenance` returned 200, displayed the form in direct-send mode and preselected the corresponding service. Public phone/email links remain unchanged. No live form was submitted, so delivery, actual calls and completed leads were not verified. Mobile browser smoke test could not run locally because the Chromium executable was absent; CI browser checks must pass.
- Previous main commit [028ede9](https://github.com/sepidehdalir/saeed-contracting/commit/028ede980e4ede435a81b123b53e98d638239489), [PR #1](https://github.com/sepidehdalir/saeed-contracting/pull/1): GitHub Actions [run 52067711737](https://github.com/sepidehdalir/saeed-contracting/actions/runs/52067711737) passed lint, typecheck, tests, build, e2e and delivery tests; Vercel GitHub status succeeded. Direct Vercel API listed no authorized projects and returned project/deployment permission/not-found errors; dashboard logs and analytics remain unavailable through that connector.
- GSC Wizard returned `payment_required`. No subscription was purchased. Search Console clicks, impressions, CTR, average position, Google indexing counts, analytics sessions, qualified form submissions, phone enquiries and booked work remain **unknown**, not zero. Previous SEO plan records uncertainty about receipt at the public mailbox; preserve public email and existing Resend routing and do not validate by sending an unsolicited test.

### Today's low-risk change (pending PR checks and preview)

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
| Repair-specific page improvements | /services/general-repairs | Proposed in this PR; not a new article. |
| Local guest editorial / directory opportunity | docs/SEO-OUTREACH-2026-12-27.md | Draft only; nothing submitted. |

### Next editorial week: Dec 28–Jan 3

At most three original guides, only if research and preview checks justify publication. No need to use the entire allowance. Do not repeat the quote-cost guide.

| Priority | Proposed customer guide | Evidence / unique focus | Conversion and visual |
| --- | --- | --- | --- |
| 1 | Rental turnover repairs: a room-by-room handover checklist | Current property-maintenance scope and competitor property-manager positioning; check current BC tenancy/strata guidance before writing. Distinguish condition recording from repair work and approval. | Link property maintenance, painting, general repairs and prefilled quote; original printable room checklist (no customer data). |
| 2 | Wet-weather deck and fence repair: what to document before a visit | North Vancouver's frequent rain according to the [City's heavy rainfall guidance](https://www.cnv.org/home-property/emergency-preparedness/heavy-rainfall); existing deck/fence service. Focus on visible symptoms and when to stop using an unsafe area; not DIY structural repair. | Deck/fence prefilled CTA; simple labeled illustration or original checklist, not presented as project photographs. |
| 3 (conditional) | Condo installation planning: wall mounting, furniture anchoring and building access | Existing TV mounting and furniture assembly services; confirm strata approval guidance and relevance. Not generic quote advice or a city-specific doorway. | Relevant service links and prefilled CTA; original planning diagram clearly illustrative. |

Next priorities: verify PR and production; analyze authorized GSC/analytics if access becomes available; prioritize the rental-turnover guide using first-party evidence if possible; check directory eligibility without submitting or disclosing a private address. Compare aggregated qualified enquiries by service and source only when reliable measurement exists. Keep a baseline of actual successful form requests, answered qualified calls, booked work and source where already collected lawfully. Never treat quote-page visits, call-link clicks or emails prepared as enquiries. No tracking changes without consent/authorization.
