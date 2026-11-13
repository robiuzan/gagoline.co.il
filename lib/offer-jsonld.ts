/**
 * `Offer` JSON-LD, built from the price table.
 *
 * Lives here rather than in `@ishub/site-kit/seo` for the same reason `lib/article-jsonld.ts` does:
 * the kit is vendored and must not be edited. The shape is kit-compatible — same `SiteManifest`,
 * same `JsonLd` return type, same `#business` and `#service` `@id`s the kit's builders emit.
 *
 * WHY IT SHIPS NOW AND DID NOT BEFORE. docs/schema-graph.md has listed Offer on /pricing/ as a
 * target since August, and backlog §4.8 kept it blocked: every range in `priceRows` was an
 * assumption, and a machine-readable price is a published commitment. The owner confirmed the four
 * ranges on 2026-11-13 (docs/business-facts.md §D), so the block is lifted.
 *
 * TWO RULES THIS FILE EXISTS TO KEEP:
 *   - The numbers come from `PriceRow`, never from an argument or a literal, so the markup cannot
 *     state a price the visible table does not (schema-graph §4 rule 2).
 *   - A row is a RANGE, not a price. It is expressed as `minPrice` / `maxPrice` on a
 *     PriceSpecification — never as a single `price`, which would turn "from 40" into "40".
 */
import type { SiteManifest } from "@ishub/site-kit/types";
import type { JsonLd } from "@ishub/site-kit/seo";
import { services } from "@/lib/site-config";
import type { PriceRow } from "@/lib/content";

function priceSpecification(row: PriceRow): JsonLd {
  const spec: JsonLd = {
    "@type": row.per === "sqm" ? "UnitPriceSpecification" : "PriceSpecification",
    priceCurrency: "ILS",
    minPrice: row.min,
  };
  if (row.max !== null) spec.maxPrice = row.max;
  if (row.per === "sqm") {
    // MTK is the UN/CEFACT code for a square metre; unitText is what a person reads.
    spec.unitCode = "MTK";
    spec.unitText = "מ״ר";
  }
  return spec;
}

/**
 * One Offer. Its `name` is the price row's own label — "איתור נזילות (ביקור ואבחון)" — because
 * that is what the number buys. The Service it belongs to can be broader: the leak-detection
 * service covers detection AND repair, and only the visit has a published price. Without the name
 * the markup would attach "from 250 ₪" to the whole service.
 */
function offer(m: SiteManifest, row: PriceRow): JsonLd {
  return {
    "@type": "Offer",
    name: row.service,
    url: `${m.url}/services/${row.slug}/`,
    priceCurrency: "ILS",
    priceSpecification: priceSpecification(row),
  };
}

/** The `offers` value for a Service node that has a row of its own. */
export function offerFor(m: SiteManifest, row: PriceRow): JsonLd {
  return offer(m, row);
}

/**
 * The price page's node: one `OfferCatalog` listing an Offer per row. Each `itemOffered` carries
 * the same `@id` the service page gives its own Service node, so the two pages describe one entity
 * instead of two — and it is typed and named here too, so the reference resolves on this page
 * without a fetch (schema-graph §4 rule 4: no dangling `@id`).
 */
export function offerCatalogJsonLd(
  m: SiteManifest,
  rows: readonly PriceRow[],
  name: string,
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "@id": `${m.url}/pricing/#offers`,
    name,
    itemListElement: rows.map((row) => ({
      ...offer(m, row),
      itemOffered: {
        "@type": "Service",
        "@id": `${m.url}/services/${row.slug}/#service`,
        // The service's own name, exactly as its page's Service node states it — one `@id` must
        // not carry two names. The row's label is the Offer's name, above.
        name: services.find((s) => s.slug === row.slug)?.name ?? row.service,
        provider: { "@id": `${m.url}/#business` },
      },
    })),
  };
}
