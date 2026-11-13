import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { Check, ChevronLeft, MapPin, MessageCircle, Phone, X } from "lucide-react";
import { serviceJsonLd, faqJsonLd, jsonLdScript } from "@ishub/site-kit/seo";
import {
  services,
  manifest,
  siteConfig,
  telHref,
  whatsappHref,
  cities,
  regions,
  citiesInRegion,
  inCity,
  type ServiceSlug,
} from "@/lib/site-config";
import {
  serviceCards,
  processSteps,
  relatedServices,
  servicesContent,
  serviceTemplate,
  priceFor,
  priceNoteFor,
  pricesForService,
  priceSentence,
} from "@/lib/content";
import { galleryServiceNames, imageFor } from "@/lib/images";
import { serviceDepth } from "@/lib/service-depth";
import { offerFor } from "@/lib/offer-jsonld";
import { articlesForService } from "@/content/articles";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Figure } from "@/components/ui/Figure";
import { Prose } from "@/components/ui/Prose";
import { PriceTable } from "@/components/ui/PriceTable";
import { FinalCta } from "@/components/marketing/FinalCta";

/**
 * The core service — the head term, the first entry in `services`, and the hub of the service
 * silo. Its page links every other service and all 23 city pages in its body; the other seven
 * service pages link all their siblings and a rotating four cities.
 */
const HUB: ServiceSlug = "roof-sealing";

export function generateStaticParams(): { service: ServiceSlug }[] {
  return services.map((s) => ({ service: s.slug }));
}

export function generateMetadata({ params }: { params: { service: string } }): Metadata {
  const card = serviceCards.find((c) => c.slug === params.service);
  if (!card) return {};
  return {
    alternates: { canonical: `/services/${card.slug}/` },
    title: `${card.name} בתל אביב והמרכז`,
    // The formula in docs/keyword-map.md §5: what it is, then one true differentiator, then the
    // action. The card description alone measured 76–105 characters and named neither.
    description: `${card.description} אחריות בכתב. חייגו ${siteConfig.phone}.`,
  };
}

/**
 * Four cities linked from each service page, offset by the service's position in the array so the
 * pages spread across the 23 cities instead of all pointing at the same four. Deterministic, so
 * the build stays reproducible.
 *
 * This is the service↔city edge — previously zero in both directions (backlog §9.3). It is also
 * the only honest way to express the `{service} ב{city}` intent WITHOUT building the 184-cell
 * matrix that docs/keyword-map.md §6 forbids. The hub page does not use it: it lists all 23.
 */
function citiesForService(slug: ServiceSlug) {
  const idx = services.findIndex((s) => s.slug === slug);
  const start = (Math.max(idx, 0) * 4) % cities.length;
  return Array.from({ length: 4 }, (_, i) => cities[(start + i) % cities.length]!);
}

const inlineLink =
  "font-medium text-secondary-600 underline decoration-secondary-200 underline-offset-2 hover:decoration-secondary-600";
const h2 = "mt-10 font-heading text-xl font-bold text-primary";

export default function ServicePage({ params }: { params: { service: string } }) {
  const card = serviceCards.find((c) => c.slug === params.service);
  if (!card) notFound();

  const depth = serviceDepth[card.slug];
  const isHub = card.slug === HUB;

  /**
   * EVERY sibling, not four of them (2026-11-13). The relevance map still decides the ORDER — the
   * four services a customer would recognise as related come first — and the remaining ones
   * follow in array order, so the grid reads the same way it did and no service is left out of
   * the body of any service page. Measured before this: each page linked 4 of its 7 siblings, and
   * basement sealing and roof whitening were linked from only two service pages each.
   *
   * `.flatMap` rather than `.map` because `noUncheckedIndexedAccess` makes the lookup
   * `ServiceCard | undefined`, and a slug that no longer resolves should silently drop out rather
   * than render an empty card.
   */
  const related = relatedServices[card.slug];
  const siblingSlugs = [
    ...related,
    ...services.map((s) => s.slug).filter((s) => s !== card.slug && !related.includes(s)),
  ];
  const siblings = siblingSlugs.flatMap((slug) => {
    const match = serviceCards.find((c) => c.slug === slug);
    const when = servicesContent.choose.find((c) => c.slug === slug)?.symptom;
    return match ? [{ ...match, when }] : [];
  });
  const nearbyCities = citiesForService(card.slug);
  const relatedArticles = articlesForService(card.slug);

  /**
   * The three service slots (contract §2): `main` under the answer block (an overview of the
   * method), `detail` after the prep paragraph (one detail done right), `work` after the
   * duration/weather paragraphs (the finished result). Every one comes from
   * content/images/manifest.json through lib/images.ts; the page only says where each belongs.
   * The first that renders is the page's single priority image. Nothing here reaches the JSON-LD
   * below — renderings are illustrations, never evidence.
   */
  const route = `/services/${card.slug}/`;
  const main = imageFor(route, "main");
  const detail = imageFor(route, "detail");
  const work = imageFor(route, "work");
  const first = main ?? detail ?? work;
  const galleryNames = galleryServiceNames();

  /**
   * Prices. `rows` are the rows this page may quote (its own row, or for the hub the two method
   * rows — `priceRefs` in lib/content.ts); `priceLine` is the same thing as a sentence. Both are
   * empty for the three services with no confirmed range, and the page then explains how the
   * price is built instead of naming a number. Nothing here is typed: change a row and the table,
   * the sentence and the Offer below all move together.
   */
  const rows = pricesForService(card.slug);
  const priceLine = priceSentence(card.slug);
  const ownPrice = priceFor(card.slug);

  /**
   * The quick-facts block — four short questions and answers directly under the answer block:
   * what the job includes, what it costs, how long it takes and what the warranty is, who does it
   * and where. It is what the framework calls the "direct answer block", kept SEPARATE from the
   * 40–60 word answer above it rather than merged into it: that paragraph is also the Service
   * node's description and, on the whitening page, a sentence the live announcement bar quotes.
   *
   * The last row is built from the manifest. It is the one place in the body of a service page
   * that names the brand and the area — measured before this, neither appeared in the text of
   * any of the eight pages.
   */
  const glance = [
    { q: serviceTemplate.includesQ(card.name), a: depth.glance.includes },
    {
      q: serviceTemplate.costQ(card.name),
      a: priceLine ? `${priceLine} ${priceNoteFor(rows)}` : depth.costNote,
    },
    {
      q: serviceTemplate.timeQ(card.name),
      a: `${depth.glance.time} ${depth.glance.warranty ?? serviceTemplate.warranty}`,
    },
    { q: serviceTemplate.whoQ, a: serviceTemplate.whoWhere(card.name) },
  ];

  // Service node binds this page to the RoofingContractor node; FAQPage covers the per-service
  // questions rendered below (all visible, so the markup matches what the user sees).
  // PageHeader emits the BreadcrumbList. No image: renderings never enter structured data.
  // `offers` only where the service has a row of its own — the hub is priced by method and the
  // three unpriced services have nothing to state, so none of them gets one.
  const service = serviceJsonLd(manifest, {
    name: card.name,
    description: depth.answerA,
    slug: card.slug,
  });
  if (ownPrice) service.offers = offerFor(manifest, ownPrice);
  const jsonLd = [service, faqJsonLd(depth.faqs)];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />
      <PageHeader
        title={card.name}
        subtitle={card.tagline}
        crumbs={[
          { label: "בית", href: "/" },
          { label: "השירותים שלנו", href: "/services/" },
          { label: card.name },
        ]}
        trust
      />

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            {/* Answer block — question-form H2 + a self-contained 40–60 word answer. */}
            <h2 className="font-heading text-xl font-bold text-primary">
              {depth.answerQ}
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-gray-700">{depth.answerA}</p>

            {/* Quick facts. A <dl>, so each question is tied to its answer for a screen reader
                and for anything that parses the page. */}
            <h3 className="mt-8 font-heading text-base font-bold text-primary">
              {serviceTemplate.glanceTitle}
            </h3>
            <dl className="mt-3 divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-gray-50">
              {glance.map((row) => (
                <div key={row.q} className="px-5 py-4">
                  <dt className="font-semibold text-primary">{row.q}</dt>
                  <dd className="mt-1 text-gray-700">{row.a}</dd>
                </div>
              ))}
            </dl>

            {main && <Figure image={main} priority={main === first} className="mt-8" />}

            {depth.intro.map((p, i) => (
              <Prose key={i} parts={p} className="mt-4 text-gray-700" />
            ))}

            <h2 className={h2}>לאיזה גג זה מתאים</h2>
            <p className="mt-3 text-gray-700">{depth.substrates}</p>

            <h2 className={h2}>במה עובדים ואיך מכינים את המשטח</h2>
            <p className="mt-3 text-gray-700">{depth.materials}</p>
            <p className="mt-3 text-gray-700">{depth.prep}</p>
            {detail && (
              <Figure image={detail} priority={detail === first} className="mt-6" />
            )}
            {/*
             * The contextual link /gallery/ never had. It sat at 52 inbound links and ZERO
             * contextual ones — every single link to it came from the footer — while remaining
             * exempt in link-graph-check (backlog §9.8). Placed here because this is the paragraph
             * about materials and surface preparation, which is what the gallery shows.
             *
             * DERIVED, not typed (images contract §7): the list names the services that have an
             * approved rendering in the gallery's generated group, so the sentence can never
             * promise a picture the gallery does not hold — and it never says the work was ours.
             * Empty list → the bare link.
             */}
            <p className="mt-3 text-gray-700">
              איך זה נראה —{" "}
              <Link href="/gallery/" className={inlineLink}>
                בגלריה
              </Link>
              {galleryNames.length > 0 ? `: ${galleryNames.join(", ")}.` : "."}
            </p>

            {/* PER SERVICE. Was a hardcoded array shared by all 8 pages, so ceiling-damp advice
                rendered on the basement-sealing and roof-whitening pages (backlog §3.3). */}
            <h2 className={h2}>מתי כדאי לפנות אלינו?</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {depth.whenToCall.map((t) => (
                <li key={t} className="flex items-start gap-2 text-gray-700">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-accent-700" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>

            <h2 className={h2}>מה כלול ומה לא</h2>
            <div className="mt-4 grid gap-6 sm:grid-cols-2">
              <ul className="space-y-2">
                {depth.included.map((t) => (
                  <li key={t} className="flex items-start gap-2 text-gray-700">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-green-600" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
              <ul className="space-y-2">
                {depth.excluded.map((t) => (
                  <li key={t} className="flex items-start gap-2 text-gray-600">
                    <X className="mt-1 h-4 w-4 shrink-0 text-gray-400" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/*
             * The price section. It replaces one sentence that was identical on all eight pages
             * and talked about "שטח הגג" even on the wall and basement pages. Where a range is
             * confirmed the page shows its own rows and says what moves the price inside them;
             * where none is, the quick-facts block above already explained how the price is
             * built, and this is only the way through to the price page.
             */}
            {/* The heading renders on all eight pages, so the link sentence never sits orphaned
                under the "not included" list. A page whose only row is the diagnosis visit says
                so in its heading; a page with no row links to the price page by a neutral name. */}
            <h2 className={h2}>
              {rows.length === 1 && rows[0]?.per === "visit"
                ? serviceTemplate.priceTitleVisit
                : serviceTemplate.priceTitle(card.name)}
            </h2>
            {rows.length > 0 && (
              <>
                <PriceTable rows={rows} className="mt-4 max-w-xl" />
                <p className="mt-4 text-gray-700">{depth.costNote}</p>
              </>
            )}
            <p className="mt-3 text-gray-700">
              {serviceTemplate.priceLinkLead}
              <Link href="/pricing/" className={inlineLink}>
                {rows.length > 0
                  ? serviceTemplate.priceLinkLabel
                  : serviceTemplate.priceLinkLabelGeneric}
              </Link>
              {serviceTemplate.priceLinkTail}
            </p>

            <h2 className={h2}>כמה זמן זה לוקח ומתי אפשר לבצע</h2>
            <p className="mt-3 text-gray-700">{depth.duration}</p>
            <p className="mt-3 text-gray-700">{depth.weather}</p>
            {work && <Figure image={work} priority={work === first} className="mt-6" />}

            {/*
             * The work itself, per service (content-standards §3: the process "must add at least
             * one service-specific step"). Until 2026-11-13 every page showed only the shared
             * five commercial steps, so the basement page described a flood test and the
             * whitening page described "ביצוע האיטום".
             */}
            <h2 className={h2}>{serviceTemplate.stepsTitle(card.name)}</h2>
            <ol className="mt-4 space-y-3">
              {depth.workSteps.map((step, i) => (
                <li key={step.title} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="text-gray-700">
                    <strong className="text-primary">{step.title}.</strong> {step.body}
                  </span>
                </li>
              ))}
            </ol>

            {/* The commercial process — shared by every service, and shorter for it. */}
            <h3 className="mt-8 font-heading text-base font-bold text-primary">
              {serviceTemplate.processTitle}
            </h3>
            <ol className="mt-3 space-y-2 text-sm">
              {processSteps.map((step, i) => (
                <li key={step.title} className="flex gap-2 text-gray-700">
                  <span className="font-bold text-primary" aria-hidden>
                    {i + 1}.
                  </span>
                  <span>
                    <strong className="text-primary">{step.title}.</strong> {step.body}
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-gray-700">
              {serviceTemplate.processOutroLead}
              <Link href="/about/" className={inlineLink}>
                {serviceTemplate.processOutroLinkLabel}
              </Link>
              {serviceTemplate.processOutroTail}
            </p>

            <h2 className={h2}>מה גורם לאיטום להיכשל</h2>
            <dl className="mt-4 space-y-4">
              {depth.failureModes.map((f) => (
                <div key={f.title}>
                  <dt className="font-semibold text-primary">{f.title}</dt>
                  <dd className="mt-1 text-gray-700">{f.body}</dd>
                </div>
              ))}
            </dl>

            {/* The counter-intuitive section: when this service is the wrong answer. */}
            <div className="mt-10 rounded-2xl border border-accent-200 bg-accent-50 p-6">
              <h2 className="font-heading text-lg font-bold text-primary">
                מתי זה לא הפתרון
              </h2>
              <p className="mt-2 text-gray-700">{depth.notFor}</p>
            </div>

            {/*
             * The buyer's guide: what to check with ANY contractor before ordering this service.
             * Advice, never a claim — the same distinction the price page's quote checklist
             * rests on. Deliberately silent on licences and insurance: both are unconfirmed for
             * this business (docs/business-facts.md §C), and a checklist that told the reader to
             * demand them would imply an answer we cannot give.
             */}
            <h2 className={h2}>{serviceTemplate.buyerTitle(card.name)}</h2>
            <p className="mt-3 text-gray-700">{serviceTemplate.buyerIntro}</p>
            <dl className="mt-4 space-y-4">
              {depth.buyerChecks.map((c) => (
                <div key={c.title} className="flex gap-3">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-accent-700" aria-hidden />
                  <div>
                    <dt className="font-semibold text-primary">{c.title}</dt>
                    <dd className="mt-1 text-gray-700">{c.body}</dd>
                  </div>
                </div>
              ))}
            </dl>

            <h2 className={h2}>שאלות נפוצות על {card.name}</h2>
            <dl className="mt-4 space-y-5">
              {depth.faqs.map((f) => (
                <div key={f.q}>
                  <dt className="font-semibold text-primary">{f.q}</dt>
                  <dd className="mt-1 text-gray-700">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Sticky CTA card */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 rounded-2xl border border-gray-100 bg-gray-50 p-6 shadow-sm">
              <p className="font-heading text-lg font-bold text-primary">
                רוצים הצעת מחיר ל{card.name}?
              </p>
              <p className="mt-1 text-sm text-gray-600">
                ביקור, אבחון והצעה שקופה — ללא התחייבות.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <Button href={telHref} data-cta="service-call" variant="accent" size="lg">
                  <Phone className="h-5 w-5" aria-hidden />
                  <span dir="ltr">{siteConfig.phone}</span>
                </Button>
                <Button
                  href={whatsappHref(`היי, אני מעוניין/ת בהצעת מחיר ל${card.name}`)}
                  data-cta="service-whatsapp"
                  variant="whatsapp"
                  size="lg"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden />
                  וואטסאפ
                </Button>
              </div>
            </div>
          </aside>
        </div>

        {/*
         * Service → city edge. The hub lists all 23 cities, grouped by sub-region exactly as the
         * /areas/ hub groups them — it is the page the head term lands on, and every location
         * page should be one click from it. The other seven keep the rotating four: 7 × 23
         * service-city links in body copy would be the matrix docs/keyword-map.md §6 forbids,
         * written as anchors instead of pages.
         */}
        {isHub ? (
          <div className="mt-14 border-t border-gray-100 pt-10">
            <h2 className="font-heading text-xl font-bold text-primary">
              {serviceTemplate.hubCitiesTitle}
            </h2>
            <p className="mt-3 max-w-3xl text-gray-700">
              {serviceTemplate.hubCitiesIntro}
            </p>
            {regions.map((region) => (
              <div key={region.id} className="mt-6">
                <h3 className="flex items-center gap-2 font-heading text-base font-bold text-primary">
                  <MapPin className="h-4 w-4 text-accent-700" aria-hidden />
                  {region.name}
                </h3>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  {citiesInRegion(region.id).map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={`/areas/${c.slug}/`}
                        className="flex items-center justify-between gap-2 rounded-xl border border-gray-100 bg-white px-4 py-3 text-sm font-medium text-gray-700 hover:border-secondary hover:text-secondary-600"
                      >
                        {card.name} {inCity(c)}
                        <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="mt-5 text-sm text-gray-600">
              <Link
                href="/areas/"
                className="font-medium text-secondary-600 underline underline-offset-2"
              >
                לכל אזורי השירות
              </Link>
            </p>
          </div>
        ) : (
          <div className="mt-14 border-t border-gray-100 pt-10">
            <h2 className="font-heading text-xl font-bold text-primary">
              {card.name} בכל אזור המרכז
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {nearbyCities.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/areas/${c.slug}/`}
                    className="flex items-center justify-between gap-2 rounded-xl border border-gray-100 bg-white px-4 py-3 text-sm font-medium text-gray-700 hover:border-secondary hover:text-secondary-600"
                  >
                    {card.name} {inCity(c)}
                    <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-gray-600">
              <Link
                href="/areas/"
                className="font-medium text-secondary-600 underline underline-offset-2"
              >
                לכל אזורי השירות
              </Link>
            </p>
          </div>
        )}

        {/* Service → article edge. Without it the article wave shipped at inbound degree 1. */}
        {relatedArticles.length > 0 && (
          <div className="mt-14 border-t border-gray-100 pt-10">
            <h2 className="font-heading text-xl font-bold text-primary">מדריכים בנושא</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {relatedArticles.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/blog/${a.slug}/`}
                    className="group flex items-start justify-between gap-3 rounded-xl border border-gray-100 bg-gray-50 px-4 py-4 hover:border-secondary"
                  >
                    <span className="text-sm font-medium text-gray-700 group-hover:text-secondary-600">
                      {a.title}
                    </span>
                    <ChevronLeft
                      className="mt-0.5 h-4 w-4 shrink-0 text-gray-400 group-hover:text-secondary-600"
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Service → service: all seven siblings, each with the symptom that leads to it. */}
        <div className="mt-14 border-t border-gray-100 pt-10">
          <h2 className="font-heading text-xl font-bold text-primary">
            {isHub ? serviceTemplate.hubSiblingsTitle : serviceTemplate.siblingsTitle}
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {siblings.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/services/${o.slug}/`}
                  className="group flex h-full items-start justify-between gap-2 rounded-xl border border-gray-100 bg-white px-4 py-3 hover:border-secondary"
                >
                  <span>
                    <span className="block text-sm font-medium text-gray-700 group-hover:text-secondary-600">
                      {o.name}
                    </span>
                    {o.when && (
                      <span className="mt-1 block text-xs text-gray-600">{o.when}</span>
                    )}
                  </span>
                  <ChevronLeft
                    className="mt-0.5 h-4 w-4 shrink-0 text-gray-400 group-hover:text-secondary-600"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
