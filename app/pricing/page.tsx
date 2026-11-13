import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, Check } from "lucide-react";
import { faqJsonLd, jsonLdScript } from "@ishub/site-kit/seo";
import { manifest } from "@/lib/site-config";
import { pricingContent, priceRows } from "@/lib/content";
import { imageFor } from "@/lib/images";
import { offerCatalogJsonLd } from "@/lib/offer-jsonld";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { Figure } from "@/components/ui/Figure";
import { PricingTeaser } from "@/components/marketing/PricingTeaser";
import { FinalCta } from "@/components/marketing/FinalCta";
import { LeadForm } from "@/components/forms/LeadForm";

export const metadata: Metadata = {
  alternates: { canonical: "/pricing/" },
  title: "מחירון איטום גגות",
  description:
    "מה קובע את מחיר איטום הגג, מה חייבת לכלול הצעת מחיר כתובה, ואיך משווים בין הצעות. טווחי מחיר להתרשמות — המחיר הסופי לפי ביקור ואבחון.",
};

/**
 * Offer JSON-LD, since 2026-11-13.
 *
 * It was withheld on purpose while all four ranges in `priceRows` were unconfirmed
 * (docs/business-facts.md §D): a machine-readable price is a published commitment, and the note
 * that stood here read "Ship Offer the day §D is answered, not before." The owner confirmed the
 * four ranges on 2026-11-13, so this is that day.
 *
 * The catalog is built from the SAME rows the visible table renders (lib/offer-jsonld.ts), as
 * ranges — `minPrice` / `maxPrice`, never a single `price` — so the markup cannot state a number
 * the page does not show.
 */
const jsonLd = [
  offerCatalogJsonLd(manifest, priceRows, "מחירון איטום גגות"),
  faqJsonLd(pricingContent.faqs),
];

export default function PricingPage() {
  // `survey` (a tape measure on a roof, no readable digits) under the intro; `layers` (a cut edge
  // showing old coating layers) after the factors. The first one that renders is the priority
  // image. Neither is a price fact, and neither enters the Offer markup above.
  const survey = imageFor("/pricing/", "survey");
  const layers = imageFor("/pricing/", "layers");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />
      <PageHeader
        title="מחירון איטום גגות"
        subtitle="טווחי מחיר להתרשמות. המחיר הסופי נקבע אחרי ביקור ואבחון בשטח — תמיד שקוף ומפורט מראש."
        crumbs={[{ label: "בית", href: "/" }, { label: "מחירון" }]}
        trust
      />

      <Section tone="white">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-heading text-xl font-bold text-primary">
            {pricingContent.answerQ}
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-gray-700">
            {pricingContent.answerA}
          </p>
          {pricingContent.intro.map((p) => (
            <p key={p} className="mt-4 text-gray-700">
              {p}
            </p>
          ))}
          {survey && <Figure image={survey} priority className="mt-8" />}
        </div>
      </Section>

      <PricingTeaser />

      <Section tone="white">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-heading text-xl font-bold text-primary">
            {pricingContent.factorsTitle}
          </h2>
          <dl className="mt-5 space-y-4">
            {pricingContent.factors.map((f) => (
              <div key={f.title}>
                <dt className="font-semibold text-primary">{f.title}</dt>
                <dd className="mt-1 text-gray-700">{f.body}</dd>
              </div>
            ))}
          </dl>
          {layers && <Figure image={layers} priority={!survey} className="mt-8" />}

          <h2 className="mt-12 font-heading text-xl font-bold text-primary">
            {pricingContent.quoteTitle}
          </h2>
          <p className="mt-3 text-gray-700">{pricingContent.quoteIntro}</p>
          <ul className="mt-4 space-y-2">
            {pricingContent.quoteChecklist.map((c) => (
              <li key={c} className="flex items-start gap-2 text-gray-700">
                <Check className="mt-1 h-4 w-4 shrink-0 text-green-600" aria-hidden />
                {c}
              </li>
            ))}
          </ul>

          <div className="mt-12 rounded-2xl border border-accent-200 bg-accent-50 p-6">
            <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-primary">
              <AlertTriangle className="h-5 w-5 shrink-0 text-accent-700" aria-hidden />
              {pricingContent.warningTitle}
            </h2>
            <ul className="mt-4 space-y-2">
              {pricingContent.warnings.map((w) => (
                <li key={w} className="flex items-start gap-2 text-gray-700">
                  <span
                    aria-hidden
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-700"
                  />
                  {w}
                </li>
              ))}
            </ul>
          </div>

          <h2 className="mt-12 font-heading text-xl font-bold text-primary">
            שאלות נפוצות על מחירי איטום
          </h2>
          <dl className="mt-4 space-y-5">
            {pricingContent.faqs.map((f) => (
              <div key={f.q}>
                <dt className="font-semibold text-primary">{f.q}</dt>
                <dd className="mt-1 text-gray-700">{f.a}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-10 text-sm text-gray-500">
            הטווחים מובאים להתרשמות בלבד ועשויים להשתנות לפי סוג הגג, שטחו, מצבו והנגישות
            אליו. המחיר המחייב יינתן רק לאחר ביקור ואבחון. לפירוט השיטות ראו{" "}
            <Link
              href="/services/"
              className="font-medium text-secondary-600 underline underline-offset-2"
            >
              את השירותים שלנו
            </Link>
            .
          </p>
        </div>
      </Section>

      {/*
       * A form on the highest buying-intent page on the site (backlog §8.8). /pricing/ offered four
       * price ranges, an explanation of what drives them, and no way to act on any of it — the
       * reader had to scroll back to the header or navigate out to /contact/. Someone who has read
       * this far has already decided to ask for a quote.
       *
       * Placed AFTER the ranges and the "what a written quote must contain" checklist rather than
       * before them: the page earns the ask by explaining the pricing first.
       */}
      <Section tone="muted">
        <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-2 lg:items-start">
          <div>
            <h2 className="font-heading text-2xl font-bold text-primary">
              {pricingContent.formTitle}
            </h2>
            <p className="mt-3 text-gray-700">{pricingContent.formIntro}</p>
            <ul className="mt-5 space-y-2">
              {pricingContent.formPoints.map((t) => (
                <li key={t} className="flex items-start gap-2 text-gray-700">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-green-600" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <LeadForm />
          </div>
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
