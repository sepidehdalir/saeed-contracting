import Link from "next/link";
import { Arrow } from "@/components/brand";
import { Cta, Faq, PageIntro } from "@/components/shared";
import { metadata as makeMetadata, site } from "@/lib/site";

const path = "/guides/home-repair-quote-north-vancouver";

export const metadata = makeMetadata(
  "Home Repair Costs & Quotes in North Vancouver",
  "Planning home repairs in North Vancouver? Understand what affects the price, prepare photos and a work list, and request a quote for your property.",
  path,
);

const faqs = [
  [
    "Can I get a home repair quote without a site visit?",
    "For straightforward tasks, clear photographs and measurements may be enough for an initial estimate. Concealed damage, unusual materials or uncertain access can make a site assessment necessary.",
  ],
  [
    "Can I combine multiple small repairs in one appointment?",
    "Yes, subject to scope and availability. Include every task when requesting a quote so travel, setup, materials and time can be planned together.",
  ],
  [
    "What if more damage is found during the work?",
    "Review the newly discovered condition with the contractor before authorizing additional work. Ask for the revised scope and any price changes to be explained.",
  ],
] as const;

export default function RepairQuoteGuide() {
  return (
    <>
      <PageIntro
        eyebrow="NORTH VANCOUVER HOME REPAIR GUIDE"
        title="How to get a home repair quote in North Vancouver"
        description="Understand what affects repair costs, prepare the right details and compare the scope before booking work."
        crumbs={[{ name: "Home repair quote guide", href: path }]}
      />
      <section className="section">
        <div className="container content-grid">
          <article className="prose">
            <h2>What affects the cost of a home repair?</h2>
            <p>
              Two jobs that look similar can need different materials, tools and
              time. A cabinet hinge that needs adjusting is different from one
              whose mounting screws have torn out. A worn deck board may also
              need assessment of the supporting material beneath it.
            </p>
            <ul className="check-list">
              <li>Labour: number of tasks, setup, complexity and access.</li>
              <li>Materials: replacement hardware, finishes and compatible parts.</li>
              <li>Existing condition: concealed damage or unsuitable surfaces.</li>
              <li>Site requirements: parking, elevator access and work hours.</li>
              <li>Finishing, cleanup and agreed disposal arrangements.</li>
            </ul>
            <p>
              Request a project-specific quote. Confirm which materials, taxes,
              preparation and cleanup are included, and whether a site
              assessment is necessary before agreeing to the work.
            </p>
            <h2>Prepare a repair list that saves time</h2>
            <p>
              Start with the problem that matters most. For each task, write
              down where it is, what has changed and what outcome you want.
              Take a close-up photograph and a wider photograph showing the
              surrounding area. Include rough dimensions and any product model
              or replacement part you already have.
            </p>
            <h2>Common jobs to group into one visit</h2>
            <ul>
              <li>
                <Link href="/services/general-repairs" className="text-link">
                  Door adjustments, cabinet hardware and small drywall repairs
                </Link>
              </li>
              <li>
                <Link href="/services/tv-mounting-installations" className="text-link">
                  TV mounting, mirrors and shelving
                </Link>
              </li>
              <li>
                <Link href="/services/painting-finishing" className="text-link">
                  Paint touch-ups, trim and surface preparation
                </Link>
              </li>
              <li>
                <Link href="/services/deck-fence-repairs" className="text-link">
                  Deck boards, fence panels and gate hardware
                </Link>
              </li>
            </ul>
            <p>
              Grouping tasks can simplify scheduling. The number of items that
              can be completed depends on their condition, materials and access.
            </p>
            <h2>North Shore condos, houses and rental properties</h2>
            <p>
              For condos in Lonsdale, confirm drilling restrictions, elevator
              bookings and work hours with your building. For houses in Lynn
              Valley, Edgemont or Deep Cove, describe parking, stairs, gates and
              exterior access. Outdoor repairs may need to be scheduled around
              rain and material drying conditions.
            </p>
            <p>
              Landlords and strata representatives can include the authorised
              contact, work-order reference and access arrangements. See our{" "}
              <Link href="/services/property-maintenance" className="text-link">
                property maintenance service
              </Link>{" "}
              for coordinated work lists.
            </p>
            <h2>Before you approve a quote</h2>
            <p>
              Check that the description matches the work you requested. Ask
              how unexpected conditions will be handled, which materials are
              included, and whether any specialist work or approval is needed.
              Avoid comparing prices without first comparing the scope.
            </p>
          </article>
          <aside className="panel">
            <p className="eyebrow">REQUEST A QUOTE</p>
            <h2>Tell us what needs fixing.</h2>
            <p>
              Include your neighbourhood, a short list of tasks and preferred
              timing. Saeed Contracting will review the details and discuss
              the appropriate next step.
            </p>
            <Link href="/request-a-quote?service=general-repairs" className="button button-dark">
              Request a quote <Arrow diagonal />
            </Link>
            <p style={{ marginTop: 22, marginBottom: 0 }}>
              Prefer to talk? <a href={`tel:${site.tel}`}>{site.phone}</a>
            </p>
          </aside>
        </div>
      </section>
      <section className="section area-section">
        <div className="container faq-layout">
          <div><p className="eyebrow">REPAIR QUOTE QUESTIONS</p><h2>Before booking.</h2></div>
          <Faq items={faqs} />
        </div>
      </section>
      <Cta />
    </>
  );
}
