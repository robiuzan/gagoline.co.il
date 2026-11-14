/**
 * The article registry.
 *
 * Adding an article means importing it here — `generateStaticParams`, the `/blog/` index and
 * `app/sitemap.ts` all read from this one array, so a new piece cannot ship half-wired. That is a
 * deliberate response to the sitemap being hand-maintained (backlog §1.3): articles at least are
 * registered once.
 *
 * Ordered newest-first for display. `getArticle` returns `undefined` for an unknown slug, which the
 * route turns into a 404 — with `noUncheckedIndexedAccess` on, that is enforced by the compiler.
 */
import type { Article } from "./types";
import { article as findRoofLeakSource } from "./find-roof-leak-source";
import { article as whyRoofSealingFailed } from "./why-roof-sealing-failed";
import { article as tarringVsBituminousSheets } from "./tarring-vs-bituminous-sheets";
import { article as howLongRoofSealingLasts } from "./how-long-roof-sealing-lasts";
import { article as sealTiledRoofWithoutLifting } from "./seal-tiled-roof-without-lifting";
import { article as roofSealingBeforeWinter } from "./roof-sealing-before-winter";
import { article as dampWallOrRoof } from "./damp-wall-or-roof";
import { article as roofSealingCostByRoofType } from "./roof-sealing-cost-by-roof-type";
import { article as activeLeakInWinter } from "./active-leak-in-winter";
import { article as floodTestAfterRoofSealing } from "./flood-test-after-roof-sealing";
import { article as spotRepairOrFullResealing } from "./spot-repair-or-full-resealing";
import { article as whyTiledRoofLeaks } from "./why-tiled-roof-leaks";
import { article as whoPaysRoofSealingSharedBuilding } from "./who-pays-roof-sealing-shared-building";
import { article as bituminousSheets4mmOr5mm } from "./bituminous-sheets-4mm-or-5mm";

export const articles: readonly Article[] = [
  // Registered 2026-11-13, once their `lead` and `mid` images were rendered (CLAUDE.md §14).
  activeLeakInWinter,
  floodTestAfterRoofSealing,
  spotRepairOrFullResealing,
  whyTiledRoofLeaks,
  whoPaysRoofSealingSharedBuilding,
  bituminousSheets4mmOr5mm,
  roofSealingCostByRoofType,
  findRoofLeakSource,
  whyRoofSealingFailed,
  roofSealingBeforeWinter,
  tarringVsBituminousSheets,
  howLongRoofSealingLasts,
  sealTiledRoofWithoutLifting,
  dampWallOrRoof,
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

/**
 * Topic clusters — the map of the knowledge hub (added 2026-11-13).
 *
 * `/blog/` was a flat, newest-first list and no guide linked another guide, so the hub read as
 * eight unrelated posts. The clusters say what the hub covers: how to find where the water comes
 * from, which method suits which roof, what the work costs, and what to do in which season. They
 * drive two things: the grouping of the `/blog/` index, and the "more on this" links between
 * guides — the guide↔guide edge that did not exist.
 *
 * Declared HERE rather than as a field on each article, so regrouping the hub is one edit and a
 * guide's own file stays about its content. The price is that a new guide could be registered
 * above and forgotten here — so the check below makes that a build failure, not a silent omission.
 *
 * `slugs` is display order within the cluster.
 */
export const clusters: readonly {
  id: string;
  title: string;
  slugs: readonly string[];
}[] = [
  {
    id: "diagnosis",
    title: "סימנים ואבחון — מאיפה המים באמת מגיעים",
    slugs: [
      "find-roof-leak-source",
      "damp-wall-or-roof",
      "why-roof-sealing-failed",
      "spot-repair-or-full-resealing",
    ],
  },
  {
    id: "methods",
    title: "שיטות וחומרים — מה מתאים לאיזה גג",
    slugs: [
      "tarring-vs-bituminous-sheets",
      "seal-tiled-roof-without-lifting",
      "why-tiled-roof-leaks",
      "how-long-roof-sealing-lasts",
    ],
  },
  {
    id: "checks",
    title: "בדיקת העבודה וההצעה — איך יודעים שהאיטום נעשה נכון",
    slugs: ["flood-test-after-roof-sealing", "bituminous-sheets-4mm-or-5mm"],
  },
  {
    id: "cost",
    title: "מחיר והצעות מחיר",
    slugs: ["roof-sealing-cost-by-roof-type"],
  },
  {
    id: "shared",
    title: "בניין משותף — מי אחראי ומי משלם",
    slugs: ["who-pays-roof-sealing-shared-building"],
  },
  {
    id: "season",
    title: "עונות ותחזוקה",
    slugs: ["active-leak-in-winter", "roof-sealing-before-winter"],
  },
];

// Every registered guide sits in exactly one cluster, and every cluster slug is a real guide.
// Evaluated when the module loads, i.e. during `next build` — the same place lib/images.ts
// validates the manifest.
{
  const clustered = clusters.flatMap((c) => c.slugs);
  const problems = [
    ...articles
      .filter((a) => clustered.filter((s) => s === a.slug).length !== 1)
      .map((a) => `"${a.slug}" must appear in exactly one cluster`),
    ...clustered
      .filter((s) => !articles.some((a) => a.slug === s))
      .map((s) => `cluster slug "${s}" is not a registered guide`),
  ];
  if (problems.length) {
    throw new Error(`content/articles/index.ts — clusters: ${problems.join("; ")}`);
  }
}

/** The clusters with their guides resolved, in display order — what `/blog/` renders. */
export function clusteredArticles(): readonly {
  id: string;
  title: string;
  articles: readonly Article[];
}[] {
  return clusters.map((c) => ({
    id: c.id,
    title: c.title,
    articles: c.slugs.flatMap((slug) => {
      const a = getArticle(slug);
      return a ? [a] : [];
    }),
  }));
}

/**
 * Up to `max` other guides to read next: the rest of this guide's cluster first, then guides that
 * share a related service, in registry order. Never the guide itself.
 */
export function relatedGuides(slug: string, max = 3): readonly Article[] {
  const self = getArticle(slug);
  if (!self) return [];
  const cluster = clusters.find((c) => c.slugs.includes(slug));
  const sameCluster = (cluster?.slugs ?? [])
    .filter((s) => s !== slug)
    .flatMap((s) => {
      const a = getArticle(s);
      return a ? [a] : [];
    });
  const byService = articles.filter(
    (a) =>
      a.slug !== slug &&
      !sameCluster.includes(a) &&
      a.relatedServices.some((s) => self.relatedServices.includes(s)),
  );
  return [...sameCluster, ...byService].slice(0, max);
}

/**
 * Reverse indexes — the edge that keeps a new article from shipping as a near-orphan.
 *
 * The first attempt at this wave linked articles ONLY from the /blog/ index, which put all seven at
 * inbound degree 1 and failed `npm run links:check` (docs/link-graph.md §3 floor of 4). That is the
 * check doing its job: an article nothing links to contextually is a page the site does not vouch
 * for. `relatedServices` / `relatedCities` are declared on each article, so the links can be
 * generated in both directions from one source instead of being hand-maintained on 31 pages.
 */
export function articlesForService(slug: string): readonly Article[] {
  return articles.filter((a) => (a.relatedServices as readonly string[]).includes(slug));
}

export function articlesForCity(slug: string): readonly Article[] {
  return articles.filter((a) => (a.relatedCities ?? []).some((c) => c === slug));
}

export type { Article, Block } from "./types";
