import Link from "next/link";
import { manifest } from "@/lib/site-config";
import { faqs, homeAnswers } from "@/lib/content";
import { stripFor } from "@/lib/images";
import { webSiteJsonLd, faqJsonLd, jsonLdScript } from "@ishub/site-kit/seo";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Prose } from "@/components/ui/Prose";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Hero } from "@/components/marketing/Hero";
import { FieldStrip } from "@/components/marketing/FieldStrip";
import { TrustBar } from "@/components/marketing/TrustBar";
import { ServicesGrid } from "@/components/marketing/ServicesGrid";
import { WhyUs } from "@/components/marketing/WhyUs";
import { TeamTeaser } from "@/components/marketing/TeamTeaser";
import { Process } from "@/components/marketing/Process";
import { PricingTeaser } from "@/components/marketing/PricingTeaser";
import { ServiceAreas } from "@/components/marketing/ServiceAreas";
import { Faq } from "@/components/marketing/Faq";
import { LiveUpdates } from "@/components/live/Live";
import { FinalCta } from "@/components/marketing/FinalCta";

/**
 * The business node now lives in app/layout.tsx (every page carries it). What is unique to the
 * home page: WebSite, which drives Google's site-name feature, and the FAQPage for the six FAQs
 * rendered below.
 *
 * The FAQPage is legitimate because Faq.tsx uses `hidden={!isOpen}` rather than conditional
 * rendering, so all six answers ship in the DOM at first paint. If that accordion is ever
 * refactored to `{isOpen && …}`, this node becomes a violation — schema must match what the user
 * can see (docs/schema-graph.md §4.2).
 *
 * Both are built from the SAME slice the component renders, so they cannot drift.
 */
const HOME_FAQS = faqs.slice(0, 6);
const homeJsonLd = [webSiteJsonLd(manifest), faqJsonLd(HOME_FAQS)];

export default function HomePage() {
  /**
   * The field strip (owner decision 6: three snapshots directly under the hero; the hero stays
   * text + lead form) is the page's priority image when it renders. It renders nothing below two
   * images, in which case the team figure further down becomes the first content image and takes
   * the single `priority` — one LCP candidate per page, enforced by the images gate.
   */
  const stripShown = stripFor("/").length >= 2;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(homeJsonLd) }}
      />
      <Hero />
      <FieldStrip route="/" cols={3} band />
      <TrustBar />

      {/*
       * Answer blocks (backlog §6.2). 44 of 53 routes already opened with a question-form H2 and a
       * self-contained answer; the homepage was one of the nine that did not — and it is the page
       * most likely to be retrieved for the head term. Placed directly under the trust bar so they
       * are the first prose an extractor meets.
       *
       * Two since 2026-11-13: what the service includes, costs and takes (with the confirmed
       * ranges), then how to choose a contractor. See `homeAnswers` in lib/content.ts.
       */}
      <section className="bg-white pt-12 sm:pt-16">
        <Container>
          <div className="mx-auto max-w-3xl space-y-8">
            {homeAnswers.map((block) => (
              <div key={block.q}>
                <h2 className="font-heading text-xl font-bold text-primary">{block.q}</h2>
                <p className="mt-3 text-lg leading-relaxed text-gray-700">{block.a}</p>
                {block.more && (
                  <Prose parts={block.more} className="mt-3 text-gray-700" />
                )}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* The updates strip (fleet live-kit): after the answer blocks, never between them and the trust bar. */}
      <LiveUpdates />

      <ServicesGrid variant="cluster" />
      <WhyUs />
      <TeamTeaser priority={!stripShown} />
      <Process />
      <PricingTeaser />
      <ServiceAreas />

      <Section id="faq" tone="white">
        <SectionHeading eyebrow="שאלות נפוצות" title="כל מה שרציתם לדעת על איטום גגות" />
        <Faq items={HOME_FAQS} />
        <p className="mt-6 text-center text-sm text-gray-500">
          יש לכם שאלה נוספת?{" "}
          <Link href="/faq/" className="font-semibold text-secondary-600 hover:underline">
            לכל השאלות והתשובות
          </Link>
        </p>
      </Section>

      <FinalCta />
    </>
  );
}
