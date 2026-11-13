import Link from "next/link";
import {
  Brush,
  Building,
  Building2,
  ChevronLeft,
  Layers,
  Search,
  ShieldCheck,
  Sun,
  Waves,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import {
  serviceCards,
  serviceClusters,
  type IconName,
  type ServiceCard,
} from "@/lib/content";

const iconMap: Record<IconName, typeof ShieldCheck> = {
  ShieldCheck,
  Brush,
  Layers,
  Building2,
  Search,
  Building,
  Sun,
  Waves,
};

/** One service tile. The whole card is the link, so "למידע נוסף" is never a standalone anchor. */
function ServiceTile({ card }: { card: ServiceCard }) {
  const Icon = iconMap[card.icon];
  return (
    <Link
      href={`/services/${card.slug}/`}
      className="group flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
    >
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-secondary-50 text-secondary-600">
        <Icon className="h-6 w-6" aria-hidden />
      </span>
      <h3 className="mt-4 font-heading text-lg font-bold text-primary">{card.name}</h3>
      {/* accent-700 (5.12:1), not accent-600 (3.41:1) — this is 12px text, which is
          nowhere near the "large text" exemption. */}
      <p className="mt-0.5 text-xs font-medium text-accent-700">{card.tagline}</p>
      <p className="mt-2 flex-1 text-sm text-gray-600">{card.description}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-secondary-600 group-hover:gap-2">
        {serviceClusters.cardCta}
        <ChevronLeft className="h-4 w-4" aria-hidden />
      </span>
    </Link>
  );
}

/**
 * The service section.
 *
 * `grid` (the /services/ hub) is the flat set of eight tiles it has always been — that page has
 * its own symptom-to-service chooser under it.
 *
 * `cluster` (the homepage) shows the same eight services as what they are: one core service and
 * the jobs around it. The grouping is declared in `serviceClusters` (lib/content.ts); this
 * component only lays it out. All eight still get a link from the homepage, which
 * docs/link-graph.md §2 requires and `links:check` measures.
 */
export function ServicesGrid({ variant = "grid" }: { variant?: "grid" | "cluster" }) {
  if (variant === "grid") {
    return (
      <Section id="services" tone="muted">
        <SectionHeading
          eyebrow="מה אנחנו עושים"
          title="פתרונות איטום לכל סוג של גג ובעיה"
          subtitle="מאיתור נזילות ועד איטום מלא — צוות אחד, אחריות אחת, ראש שקט."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {serviceCards.map((card, i) => (
            <Reveal key={card.slug} delay={(i % 4) * 0.05}>
              <ServiceTile card={card} />
            </Reveal>
          ))}
        </div>
      </Section>
    );
  }

  const core = serviceCards.find((c) => c.slug === serviceClusters.core);
  const CoreIcon = core ? iconMap[core.icon] : ShieldCheck;

  return (
    <Section id="services" tone="muted">
      <SectionHeading
        eyebrow={serviceClusters.eyebrow}
        title={serviceClusters.title}
        subtitle={serviceClusters.subtitle}
      />

      {core && (
        <Reveal>
          <Link
            href={`/services/${core.slug}/`}
            className="group mt-10 flex flex-col gap-5 rounded-2xl border border-secondary-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:flex-row sm:items-center sm:p-8"
          >
            <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
              <CoreIcon className="h-7 w-7" aria-hidden />
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold text-accent-700">
                {serviceClusters.coreLabel}
              </p>
              <h3 className="mt-0.5 font-heading text-2xl font-bold text-primary">
                {core.name}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-gray-600">{core.tagline}</p>
              <p className="mt-2 text-gray-700">{core.description}</p>
            </div>
            <div className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-secondary-600 group-hover:gap-2">
              {serviceClusters.coreCta}
              <ChevronLeft className="h-4 w-4" aria-hidden />
            </div>
          </Link>
        </Reveal>
      )}

      {serviceClusters.groups.map((group) => {
        const cards = group.slugs.flatMap((slug) => {
          const card = serviceCards.find((c) => c.slug === slug);
          return card ? [card] : [];
        });
        return (
          <div key={group.title} className="mt-10">
            {/* A label, not a heading: the tiles' own names are the h3s under the section's h2,
                and a heading here would push them to a level the flat grid does not use. */}
            <p className="font-heading text-base font-bold text-primary">{group.title}</p>
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {cards.map((card, i) => (
                <Reveal key={card.slug} delay={(i % 4) * 0.05}>
                  <ServiceTile card={card} />
                </Reveal>
              ))}
            </div>
          </div>
        );
      })}
    </Section>
  );
}
