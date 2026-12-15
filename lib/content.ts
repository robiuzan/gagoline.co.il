/**
 * content.ts — display content for the site, derived from brief.md (Parts C, D, B).
 * Business data (NAP, slugs, cities) stays in site-config.ts; this file holds the
 * Hebrew marketing copy and per-section content.
 *
 * 🔶 = assumption from the brief; confirm with client (esp. prices, stats, testimonials).
 */
import { services, siteConfig, type RegionId, type ServiceSlug } from "@/lib/site-config";
import type { RichText } from "@/lib/service-depth";

export type IconName =
  | "ShieldCheck"
  | "Brush"
  | "Layers"
  | "Building2"
  | "Search"
  | "Building"
  | "Sun"
  | "Waves";

interface ServiceMeta {
  tagline: string;
  description: string;
  icon: IconName;
}

/** Per-service display copy, keyed by the slugs in site-config. */
const serviceMeta: Record<ServiceSlug, ServiceMeta> = {
  "roof-sealing": {
    tagline: "גג בטון · מרוצף · רעפים · איסכורית",
    description:
      "איטום מקצועי לכל סוגי הגגות. מאתרים את מקור הנזילה ואוטמים בחומרים מתקדמים כדי שהגג יישאר יבש לאורך שנים.",
    icon: "ShieldCheck",
  },
  "roof-tarring": {
    tagline: "איטום ביטומני חם",
    description:
      "זיפות גג בביטומן חם עם רשת לחיזוק — פתרון יעיל וכלכלי לחידוש שכבת ההגנה של הגג.",
    icon: "Brush",
  },
  "bituminous-sheets": {
    tagline: "יריעות עמידות במיוחד",
    description:
      "הלחמת יריעות ביטומניות איכותיות — שכבת איטום עמידה במיוחד לגגות בטון ולמרתפים.",
    icon: "Layers",
  },
  "balcony-sealing": {
    tagline: "כולל מרפסת מרוצפת",
    description:
      "פתרון לנזילות ורטיבות שחודרות לדירה שמתחת — איטום מרפסות עם או בלי הרמת ריצוף.",
    icon: "Building2",
  },
  "leak-detection": {
    tagline: "אבחון מדויק של המקור",
    description:
      "מאתרים את המקור המדויק של הנזילה (כולל בדיקת הצפה) ומתקנים נקודתית — בלי לפרק חצי בית.",
    icon: "Search",
  },
  "exterior-wall-sealing": {
    tagline: "כולל עבודות בגובה",
    description:
      "איטום קירות חוץ וסדקים שדרכם חודרת רטיבות — כולל עבודות בגובה בסנפלינג בעת הצורך.",
    icon: "Building",
  },
  "roof-whitening": {
    // Was "בידוד תרמי לקיץ" — which the page's own copy contradicts ("אינה תחליף לבידוד תרמי
    // מלא", lib/service-depth.ts). The tagline now says what whitening does.
    tagline: "להורדת חום הגג בקיץ",
    description:
      "הלבנת הגג להחזרת קרינת השמש — מורידה את חום הבית בקיץ ומאריכה את חיי שכבת האיטום.",
    icon: "Sun",
  },
  "basement-sealing": {
    tagline: "כולל איטום שלילי",
    description:
      "איטום מרתפים וקירות תת-קרקעיים למניעת חדירת מים ורטיבות — לרבות איטום שלילי.",
    icon: "Waves",
  },
};

export interface ServiceCard {
  slug: ServiceSlug;
  name: string;
  tagline: string;
  description: string;
  icon: IconName;
}

/** Service cards (name from site-config + display copy here), most important first. */
export const serviceCards: ServiceCard[] = services.map((s) => ({
  slug: s.slug,
  name: s.name,
  ...serviceMeta[s.slug],
}));

/** Brand positioning — top 3 differentiators (brief B2). */
export const differentiators = [
  {
    title: "אבחון לפני איטום",
    body: "קודם מאתרים את מקור הנזילה האמיתי, ורק אז אוטמים — פתרון לשורש הבעיה, לא טלאי שמחזיק עד הגשם הבא.",
  },
  {
    title: "אחריות בכתב ומחיר שקוף",
    body: "הצעת מחיר מפורטת מראש, בלי הפתעות — ואחריות כתובה על העבודה לאורך שנים.",
  },
  {
    title: "צוות שלנו, עבודה נקייה",
    body: "צוות מקצועי משלנו בלי קבלני משנה, עבודה מסודרת ומענה מהיר — כולל חירום נזילות בחורף.",
  },
] as const;

/** End-to-end process (brief C2). */
export const processSteps = [
  { title: "פנייה ושיחת ייעוץ", body: "מתקשרים, מבינים את הבעיה ומתאמים ביקור." },
  { title: "ביקור ואבחון", body: "בדיקת הצפה ואיתור מקור הנזילה בשטח." },
  { title: "הצעת מחיר שקופה", body: "הצעה מפורטת וברורה — בלי אותיות קטנות." },
  { title: "ביצוע האיטום", body: "עבודה נקייה ומתועדת בחומרים מתקדמים." },
  { title: "בדיקת איכות + אחריות", body: "בדיקה סופית ואחריות בכתב על העבודה." },
] as const;

/**
 * Trust stats for the trust bar.
 *
 * Every value here must be free to state per docs/content-standards.md §6. Two former rows were
 * removed 2026-08-17: "מאות גגות יבשים" (an unsourced volume claim — business-facts §B) and
 * "עד 10 שנים אחריות" (a warranty term the FAQ on the same page explicitly declines to state —
 * business-facts §D). Do not reinstate a number here without a confirmed source.
 */
export const trustStats = [
  { value: "2014", label: "פעילים מאז" },
  { value: "אבחון", label: "לפני כל איטום" },
  { value: "בכתב", label: "אחריות על כל עבודה" },
  { value: "תל אביב והמרכז", label: "אזור שירות" },
] as const;

/**
 * The entity line and the trust row that sit directly under the page header of every core
 * commercial page (the service pages, the city pages, both hubs, the price page).
 *
 * WHY IT EXISTS. Measured on the 2026-11-02 export: the brand name was absent from the body text of
 * 8/8 service pages and 23/23 city pages — it lived only in `<title>` and the footer copyright — and
 * no inner page carried a single trust statement above the fold. An answer engine deciding who
 * "איטום גגות בתל אביב" refers to found the three things it needs (who, what, where) together on
 * one page only: /about/. This row states them once, near the top, in visible text.
 *
 * It is CHROME, not copy: the same row on 33 pages adds no unique words and must never be counted
 * toward a page's depth floor or the doorway test (docs/content-standards.md §1, §2).
 *
 * Every badge is a confirmed fact:
 *   - "פעילים מאז 2014" — the manifest's foundedYear;
 *   - "ביטוח צד ג׳" and the same-day winter visit — confirmed by the owner in chat on 2026-11-13
 *     (docs/business-facts.md §C/§E);
 *   - NOT "קבלן רשום". It shipped on 2026-11-13 and came off the same day: asked for the
 *     registration number, the owner answered "i dont have one". Registration in פנקס הקבלנים always
 *     comes with a number, so the two answers cannot both stand — and the title is a legal status
 *     (the register kept under the contractors' registration law), not a description. It returns
 *     only with the number (§C);
 *   - "אחריות בכתב" — free to state, and the owner chose on 2026-11-13 that no length is published;
 *   - "אבחון לפני כל איטום" — the described method (content-standards §6).
 * The same-day line is worded exactly as the owner confirmed it — an ACTIVE leak, in the RAINY
 * season, a visit the SAME DAY — with no hour and nothing wider.
 */
export const entityLine = `${siteConfig.name} — ${services[0].name} בתל אביב והמרכז`;

export type BadgeIcon =
  | "CalendarCheck"
  | "ShieldCheck"
  | "FileCheck"
  | "Search"
  | "Clock";

export const trustBadges: readonly { icon: BadgeIcon; label: string }[] = [
  { icon: "CalendarCheck", label: `פעילים מאז ${siteConfig.founded}` },
  { icon: "ShieldCheck", label: "ביטוח צד ג׳" },
  { icon: "FileCheck", label: "אחריות בכתב" },
  { icon: "Search", label: "אבחון לפני כל איטום" },
  { icon: "Clock", label: "נזילה פעילה בחורף: ביקור באותו יום" },
];

/**
 * Homepage hero copy. It was typed into components/marketing/Hero.tsx; it lives here now because
 * copy never belongs in JSX (CLAUDE.md §2 rule 6).
 *
 * `title`, `lead`, `points` and the form strings are the owner-era wording, moved unchanged.
 * "הצעת מחיר חינם" is confirmed: the owner said in chat on 2026-11-13 that the quote visit is free
 * (business-facts §D); leak detection is a separate, priced service, and /pricing/ says so.
 * "צוות מקצועי משלנו" is still 🔶 (§B) and is deliberately neither expanded nor repeated anywhere new.
 *
 * `eyebrow` is new: brand + core service + area in the first visible line of the page, which the
 * H1 does not carry.
 *
 * `urgent` is the "emergency option" the framework asked for. Its promise is the one the owner
 * confirmed on 2026-11-13 — an active leak in the rainy season gets a visit the same day
 * (business-facts §E) — and nothing wider: no hour, no "24/7", no "חירום". The temporary-fix
 * sentence is the roof-sealing weather note, already on the site. It invites a call without
 * telling anyone not to use the form right under it.
 */
export const heroContent = {
  eyebrow: `${siteConfig.name} · ${services[0].name} בתל אביב והמרכז · מאז ${siteConfig.founded}`,
  title: "איטום גגות מקצועי שמחזיק שנים",
  lead: "מאתרים את מקור הנזילה, אוטמים בחומרים מתקדמים ונותנים אחריות בכתב — מחיר שקוף, עבודה נקייה, בלי הפתעות.",
  points: ["אבחון מקור הנזילה", "אחריות בכתב", "צוות מקצועי משלנו"],
  callLabel: "חייגו עכשיו:",
  whatsappLabel: "וואטסאפ",
  whatsappMessage: "היי, אני מעוניין/ת בהצעת מחיר לאיטום גג",
  urgent: {
    title: "נזילה פעילה עכשיו?",
    body: "בעונת הגשמים, לנזילה פעילה מגיעים באותו יום — ומהיר יותר פשוט להתקשר. גם באמצע החורף אפשר לעצור נזילה פעילה בפתרון זמני, ואת האיטום המלא מבצעים בחלון ללא גשם.",
    cta: "התקשרו",
  },
  formTitle: "קבלו הצעת מחיר חינם",
  formIntro: "השאירו פרטים ונחזור אליכם עם פתרון — ללא התחייבות.",
} as const;

/**
 * Indicative price ranges.
 *
 * CONFIRMED by the owner in chat on 2026-11-13 ("Yes, all four are right" — docs/business-facts.md
 * §D). Until that day every number here was an assumption from the brief, and nothing outside the
 * price table was allowed to repeat one. Now they are the single source for every price the site
 * states: the table, the service pages, the answer blocks, the FAQ, llms.txt and the Offer JSON-LD
 * all read these rows, so a corrected number changes everywhere at once.
 *
 * `slug` is the join key the rows never had — without it a service page could not find its own
 * range. `min` / `max` feed the table, the sentences and the schema alike — there is no separate
 * display string to keep in step with them.
 *
 * STILL NOT CONFIRMED, and therefore absent: a range for איטום גגות as a whole (it is priced by
 * method — see `priceRefs`), for balcony, exterior-wall and basement sealing, and whether the
 * diagnosis fee is credited against the job. Do not add a row without the owner's number.
 */
export interface PriceRow {
  slug: ServiceSlug;
  /** The label in the price table. */
  service: string;
  min: number;
  /** `null` = an open-ended "from" price. */
  max: number | null;
  per: "sqm" | "visit";
}

export const priceRows: readonly PriceRow[] = [
  {
    slug: "bituminous-sheets",
    service: "איטום ביריעות ביטומניות",
    min: 80,
    max: 120,
    per: "sqm",
  },
  {
    slug: "roof-tarring",
    service: "זיפות גגות",
    min: 40,
    max: 60,
    per: "sqm",
  },
  {
    slug: "roof-whitening",
    service: "סיוד והלבנת גגות",
    min: 14,
    max: 18,
    per: "sqm",
  },
  {
    slug: "leak-detection",
    service: "איתור נזילות (ביקור ואבחון)",
    min: 250,
    max: null,
    per: "visit",
  },
];

export function priceFor(slug: ServiceSlug): PriceRow | undefined {
  return priceRows.find((r) => r.slug === slug);
}

/**
 * The date the ranges were last confirmed, shown under every price table. A real date, moved only
 * when the owner confirms or changes a number — a price with no date is the kind of figure both a
 * reader and an answer engine have learned to discount.
 */
export const pricesConfirmedISO = "2026-11-13";

/** Strings of the price table itself (components/ui/PriceTable.tsx). */
export const priceTableContent = {
  caption: "מחירים לפי שירות",
  serviceHead: "שירות",
  rangeHead: "מחיר",
  // Number-neutral: the same label sits under a one-row table and a four-row one.
  updatedLabel: "עדכון אחרון:",
  /** The words around the numbers in a table cell. The numbers themselves come from the row. */
  fromPrefix: "החל מ-",
  currency: "₪",
  perSqm: "למ״ר",
} as const;

/**
 * A price as it reads inside a Hebrew sentence: "בין 40 ל-60 ₪ למ״ר", "החל מ-250 ₪".
 *
 * Deliberately NOT the table's "40–60": two numbers joined by a dash are reordered by the bidi
 * algorithm inside right-to-left text, and a plain string (an answer block, a FAQ answer, JSON-LD,
 * llms.txt) has no `dir="ltr"` island to protect it. "בין … ל-…" reads the same everywhere.
 */
export function pricePhrase(row: PriceRow): string {
  const unit = row.per === "sqm" ? " למ״ר" : "";
  return row.max === null
    ? `החל מ-${row.min} ₪${unit}`
    : `בין ${row.min} ל-${row.max} ₪${unit}`;
}

/**
 * Which price rows a service page may quote.
 *
 * Four services have a row of their own. איטום גגות has none because it is not one job: it is
 * priced by the method the roof needs, so its page quotes the two method rows. The other three
 * (balcony, exterior wall, basement) have no confirmed range, and their pages say how the price is
 * built instead of naming a number.
 */
export const priceRefs: Record<ServiceSlug, readonly ServiceSlug[]> = {
  "roof-sealing": ["roof-tarring", "bituminous-sheets"],
  "roof-tarring": ["roof-tarring"],
  "bituminous-sheets": ["bituminous-sheets"],
  "balcony-sealing": [],
  "leak-detection": ["leak-detection"],
  "exterior-wall-sealing": [],
  "roof-whitening": ["roof-whitening"],
  "basement-sealing": [],
};

/** The rows behind `priceRefs`, in the order declared there. */
export function pricesForService(slug: ServiceSlug): readonly PriceRow[] {
  return priceRefs[slug].flatMap((ref) => {
    const row = priceFor(ref);
    return row ? [row] : [];
  });
}

/**
 * The price sentence for a service, built from the rows — never typed. Empty when the service has
 * no confirmed range, so the caller falls back to the cost model alone.
 */
export function priceSentence(slug: ServiceSlug): string {
  const rows = pricesForService(slug);
  if (rows.length === 0) return "";
  const name = services.find((s) => s.slug === slug)?.name ?? "";
  const own = rows.length === 1 && rows[0]?.slug === slug ? rows[0] : undefined;
  // The sentence names its own subject, so it still makes sense when an answer engine lifts it
  // without the heading above it (docs/content-standards.md §5: "self-contained").
  if (own) {
    return own.per === "visit"
      ? `ביקור ואבחון לאיתור נזילה: ${pricePhrase(own)}.`
      : `מחיר ${name}: ${pricePhrase(own)}.`;
  }
  // Several rows = the core service, priced by method. The two methods with a confirmed range are
  // not the whole service: the closing clause says so, so an engine lifting this sentence cannot
  // read "40–120 ₪" as the price of every roof (audit, 2026-11-13).
  const parts = rows.map((r) => `${r.service} — ${pricePhrase(r)}`);
  return `מחיר ${name} תלוי בשיטה: ${parts.join("; ")}. ${unpricedMethodsNote}`;
}

/** The methods and roof types the core service covers that have no published range. */
export const unpricedMethodsNote =
  "לציפוי אלסטומרי, לגג רעפים ולגג איסכורית המחיר נקבע בביקור.";

/**
 * Testimonials — REMOVED 2026-08-17.
 *
 * Three invented five-star quotes attributed to "לקוח/ה — להחלפה 🔶" were rendering live on `/`
 * and `/reviews/`. A fabricated review is a Google policy violation and a consumer-protection
 * exposure, not a placeholder (docs/content-standards.md §6, backlog §7.1).
 *
 * When real reviews arrive (docs/business-facts.md §A), reinstate them with this shape — note
 * `sourceUrl` is NOT optional, so an unverifiable entry cannot be added:
 *
 *   export interface Review {
 *     author: string;
 *     dateISO: string;
 *     text: string;
 *     rating: number;
 *     sourceUrl: string; // public, resolvable — required by design
 *   }
 *
 * `Review` / `AggregateRating` JSON-LD ships only once these exist (docs/schema-graph.md §4.1).
 */

/**
 * General FAQs (brief D5).
 *
 * The first answer carried no number until 2026-11-13, because every range was unconfirmed. It now
 * quotes the confirmed method ranges, interpolated from `priceRows` (never typed) — it is the
 * answer the homepage and /faq/ FAQPage JSON-LD give for "כמה עולה איטום גג".
 */
export const faqs = [
  {
    q: "כמה עולה איטום גג?",
    a: `${priceSentence("roof-sealing")} הטווחים הם להתרשמות, וכוללים הסרת שכבות ישנות. בתוך כל טווח, המחיר נקבע לפי שטח הגג וכמות פרטי הקצה. המחיר המחייב ניתן בהצעה כתובה אחרי ביקור, והביקור להצעת מחיר ללא תשלום.`,
  },
  {
    q: "כמה זמן מחזיק איטום גג ומה האחריות?",
    a: "איטום מקצועי בחומרים מתאימים מחזיק שנים רבות. אנחנו מעניקים אחריות בכתב על העבודה, ומפרטים בה בדיוק מה מכוסה ולכמה זמן — לפני שמתחילים.",
  },
  {
    q: "מתי הכי נכון לאטום — לפני החורף?",
    a: "כן. הזמן האידיאלי לאיטום ולחידוש הוא לקראת סוף הקיץ, כדי להיכנס לחורף עם גג יבש ומוגן. אבל אנחנו פותרים נזילות גם באמצע החורף.",
  },
  {
    q: "מה ההבדל בין זיפות, יריעות ביטומניות ואיטום אקרילי?",
    a: "לכל שיטה יתרונות לפי סוג הגג ומצבו: זיפות הוא פתרון כלכלי לחידוש, יריעות ביטומניות נותנות שכבה עמידה במיוחד, ואיטום אקרילי/פוליאוריטן מתאים לגגות מסוימים. בביקור נמליץ על השיטה הנכונה עבורכם.",
  },
  {
    q: "אפשר לאטום גג מרוצף בלי להרים את הריצוף?",
    a: "בהרבה מקרים כן — קיימות שיטות איטום שמבוצעות מעל הריצוף הקיים. נבחן את המצב בביקור ונציע את הפתרון המתאים.",
  },
  {
    q: "איך מאתרים מאיפה הנזילה מגיעה?",
    a: "אנחנו מבצעים בדיקה שיטתית, כולל בדיקת הצפה, כדי לאתר את המקור המדויק — וכך מתקנים את הבעיה בשורש ולא רק את הסימפטום.",
  },
  {
    q: "אתם עובדים גם עם ועדי בתים?",
    a: "בהחלט. אנחנו מלווים ועדי בתים ובניינים משותפים — כולל אבחון, הצעת מחיר מסודרת לוועד וביצוע מקצועי.",
  },
  {
    q: "באילו אזורים אתם נותנים שירות?",
    a: "תל אביב והמרכז, עד רדיוס של כ-50 ק״מ. אם אתם לא בטוחים שאתם בטווח — התקשרו ונבדוק.",
  },
] as const;

/**
 * Header / footer navigation.
 *
 * "המלצות" and "גלריה" were removed 2026-08-17: both routes are noindexed and hold no real content
 * yet (backlog §7.1–7.2), and pointing sitewide navigation at them spent the site's strongest
 * internal signal on the two pages that best demonstrated it was unfinished.
 *
 * "גלריה" was restored 2026-08-27 with the four owner-supplied images (AI-made per the owner,
 * 2026-10-28 — see `imagesNote`). "המלצות" stays out until real reviews land — inventing them is
 * what got the originals deleted.
 */
export const navItems = [
  { label: "השירותים שלנו", href: "/services/" },
  { label: "אזורי שירות", href: "/areas/" },
  { label: "גלריה", href: "/gallery/" },
  { label: "אודות", href: "/about/" },
  { label: "מחירון", href: "/pricing/" },
  { label: "מדריכים", href: "/blog/" },
  { label: "שאלות נפוצות", href: "/faq/" },
  { label: "צור קשר", href: "/contact/" },
] as const;

/**
 * Copy for the `/areas/` hub.
 *
 * Everything here is free to state per docs/content-standards.md §6: the service area and radius
 * come from the manifest, and the roof-stock notes are statements about the **built environment**
 * — publicly verifiable architecture, not claims about work this business has done. That
 * distinction is what lets the hub carry real local substance while the owner questions in
 * docs/business-facts.md §E are still open.
 *
 * Deliberately absent, and must stay absent until §E is answered: per-city response times, any
 * availability promise, and any "we have worked in X".
 */
export const areasContent = {
  /** 40–60 word answer block (content-standards §5), under a question-form H2. */
  answerQ: "באילו אזורים אנחנו נותנים שירות?",
  answerA:
    "אנחנו עובדים בתל אביב ובכל אזור המרכז, ברדיוס של עד כ-50 ק״מ — מגוש דן, דרך השרון ועד דרום המרכז והשפלה. השירות כולל איטום גגות, זיפות, יריעות ביטומניות ואיתור נזילות, לבתים פרטיים, לבניינים משותפים ולעסקים. לא בטוחים שאתם בטווח? התקשרו ונבדוק יחד.",

  intro: [
    "לגג בתל אביב ולגג בכפר סבא קוראים אותו דבר, אבל הם כמעט אף פעם לא אותה עבודה. סוג הגג, הגיל שלו, ומה שכבר נעשה עליו בעבר — כל אלה משתנים מאזור לאזור, והם שקובעים איזו שיטת איטום בכלל מתאימה.",
    "לכן הביקור הראשון אצלנו הוא תמיד אבחון ולא הצעת מחיר בטלפון. אנחנו עולים לגג, מבינים מאיפה המים באמת נכנסים, ורק אז אומרים מה צריך לעשות וכמה זה עולה.",
  ],

  /** A paragraph with an in-copy link, rendered after `intro` (RichText, anchor policy §9). */
  featured: [
    "בתל אביב ויפו רוב הגגות הם גגות בטון שטוחים, ובבניינים משותפים ההחלטה על העבודה עוברת בדרך כלל דרך ועד הבית. את הפרטים ראו בעמוד ",
    { text: "איטום גגות בתל אביב ויפו", href: "/areas/tel-aviv/" },
    ".",
  ] as RichText,

  /** One line of built-environment character per sub-region. Public architectural fact. */
  regionNotes: {
    "gush-dan":
      "המגוון הגדול ביותר: גגות בטון שטוחים מתקופת הבנייה הבינלאומית בלב תל אביב, שנושאים לא פעם שכבות זיפות שנצברו לאורך עשורים; שיכונים משנות ה-50 וה-60 עם גגות מרוצפים ברמת גן, בבני ברק ובפתח תקווה; מגדלים חדשים עם מערכות יריעות; ואזורי תעשייה עם גגות איסכורית סביב אזור וקרית אריה.",
    sharon:
      "כאן בולטת הבנייה של שנות ה-80 וה-90 — הרבה גגות רעפים משופעים ברעננה, בהוד השרון ובכפר סבא, שבהם הבעיות הן בדרך כלל רעפים שזזו, חיפוי רכס שהתבלה ויריעת תת-רעף שהתייבשה. הרצליה ונתניה מוסיפות את קרבת הים, שמאיצה בלאי של שכבות איטום חשופות.",
    "south-center":
      "שילוב של שיכונים ותיקים עם גגות מרוצפים בחולון, בבת ים ובראשון לציון, לצד אזורי תעשייה עם גגות פח ואיסכורית. בבת ים, כמו בכל קו החוף, מלח ולחות הם גורם שחיקה שצריך לקחת בחשבון כשבוחרים שכבה עליונה.",
  } satisfies Record<RegionId, string>,

  /** Closing note. States the radius, and explicitly does NOT promise per-city timing. */
  outro:
    "אם העיר שלכם לא ברשימה אבל אתם באזור המרכז — עדיין שווה להתקשר. אנחנו בודקים כל פנייה לפי המיקום המדויק ולפי סוג העבודה, ואומרים מראש אם זה בטווח שלנו.",
} as const;

/**
 * Copy for `/pricing/` (was 87 words — the thinnest commercial page on the site).
 *
 * THE CONSTRAINT THAT SHAPED THIS PAGE: until 2026-11-13 all four ranges in `priceRows` were
 * unconfirmed, so the page could not be deepened by saying more about the numbers. It was deepened
 * by explaining what DRIVES a price and what a written quote must contain, which is trade-general,
 * and which is also what someone typing "כמה עולה איטום גג" actually needs. That structure stays.
 *
 * Since the owner confirmed the four ranges (business-facts §D), the answer block leads with them —
 * content-standards §5 asks for the concrete number where one exists — and the page carries Offer
 * JSON-LD built from the same rows.
 *
 * Still absent, deliberately: whether the diagnosis fee is credited against the job (the doc calls
 * it the #1 pre-purchase question), any warranty term in years (the owner chose "no number"), any
 * discount, and any claim about being cheaper than anyone. The FAQ below asks what to check with
 * ANY contractor rather than stating this business's policy — the difference between advice and a
 * claim.
 */
export const pricingContent = {
  /** The /pricing/ quote block (backlog §8.8). Promises nothing the site does not already promise. */
  formTitle: "רוצים מחיר מדויק לגג שלכם?",
  formIntro:
    "הטווחים למעלה נותנים סדר גודל. המספר האמיתי תלוי בשטח, במצב המשטח ובכמה פרטי קצה יש — ואת זה רואים רק על הגג. השאירו פרטים ונחזור אליכם לתיאום ביקור.",
  formPoints: [
    "ביקור ואבחון בשטח — איתור מקור הנזילה לפני שמדברים על פתרון",
    "הצעה בכתב, מפורטת לפי שלבים",
    "ללא התחייבות",
  ],
  answerQ: "כמה עולה איטום גג?",
  answerA: `${priceSentence("roof-sealing")} הטווחים כוללים הסרת שכבות ישנות. בתוך כל טווח, המחיר נקבע לפי שטח הגג, כמות פרטי הקצה, מצב המשטח והנגישות. המחיר המחייב ניתן בכתב אחרי ביקור, והביקור להצעת מחיר ללא תשלום.`,

  intro: [
    "הטווחים שבטבלה נועדו לתת סדר גודל לפני שמזמינים ביקור, לא להיות הצעת מחיר. הם משתנים לפי מצב הגג בפועל, ואנחנו מעדיפים להגיד את זה מראש מאשר לתת מספר בטלפון ולתקן אותו אחר כך.",
  ],

  /**
   * What actually moves the number. Trade-general, with one business fact: removing old layers is
   * inside the tarring and sheet ranges (the owner, in chat, 2026-11-13 — business-facts §D).
   */
  factorsTitle: "מה קובע את המחיר בפועל",
  factors: [
    {
      title: "שטח הגג",
      body: "הבסיס לחישוב ברוב שיטות האיטום, אבל לא הגורם היחיד — ולעיתים קרובות לא הדומיננטי.",
    },
    {
      title: "כמה שכבות צריך להסיר",
      body: "גג שחודש כמה פעמים נושא ערימת שכבות ישנות. בזיפות ובאיטום ביריעות ההסרה כלולה בטווח המחיר למ״ר, אבל היא מהגורמים העיקריים שמזיזים גג מקצה אחד של הטווח לקצה השני.",
    },
    {
      title: "כמות פרטי הקצה",
      body: "מעקות, נקזים, מעברי צנרת, עיגונים של דודים ומזגנים וחיבורים לקירות. גג קטן עם הרבה פרטים יכול לדרוש יותר עבודה מגג גדול וחלק.",
    },
    {
      title: "מצב המשטח והשיפועים",
      body: "בטון מתפורר, סדקים או שיפוע שמחזיק שלוליות דורשים תיקון לפני האיטום. בלעדיו השכבה החדשה תיכשל באותה נקודה, ולכן זה לא סעיף שאפשר לוותר עליו.",
    },
    {
      title: "סוג הגג והשיטה",
      body: "יריעות, זיפות וציפוי אלסטומרי אינם באותו מחיר ואינם מתאימים לאותם גגות. השיטה נקבעת לפי הגג — לא לפי התקציב.",
    },
    {
      title: "נגישות",
      body: "גובה, אופן הגישה לגג והאם אפשר להביא חומרים בקלות. גג שדורש הנפה או סחיבה ידנית ארוכה מייקר את העבודה בלי קשר לשטח.",
    },
  ],

  /** A checklist the reader can use against ANY contractor. Advice, not a policy claim. */
  quoteTitle: "מה צריכה לכלול הצעת מחיר כתובה",
  quoteIntro:
    "הצעה שאפשר להשוות היא הצעה שכתוב בה מה נעשה, לא רק כמה זה עולה. לפני שאתם מחליטים — בין אם אצלנו ובין אם אצל כל קבלן אחר — כדאי לוודא שההצעה מפרטת את הסעיפים האלה:",
  quoteChecklist: [
    "השטח המדויק שעליו מדובר, במטרים רבועים",
    "שיטת האיטום והחומר שבו משתמשים",
    "האם הסרת שכבות קיימות ופינוי הפסולת כלולים",
    "טיפול בפרטי הקצה — מעקות, נקזים ומעברי צנרת — ולא רק במשטח",
    "תיקוני שיפועים או סדקים, אם נדרשים",
    "מה לא כלול, במפורש",
    "תנאי האחריות בכתב",
  ],

  /** The counter-intuitive section: a cheap quote that grows is the expensive one. */
  warningTitle: "סימנים להצעה שתגדל אחר כך",
  warnings: [
    "מחיר שנמסר בטלפון בלי לראות את הגג",
    "הצעה שלא מזכירה הסרת שכבות קיימות בגג שכבר טופל בעבר",
    "אין שום התייחסות לפרטי קצה, למרות שרוב הנזילות מתחילות שם",
    "אחריות שנאמרת בעל פה ולא נכתבת",
    "הצעה שמורכבת ממספר אחד, בלי פירוט מה הוא כולל",
  ],

  faqs: [
    {
      q: "למה אי אפשר לקבל מחיר בטלפון?",
      a: "כי המשתנים שקובעים את המחיר לא נראים מהטלפון: כמה שכבות ישנות יש על הגג, מה מצב השיפועים, כמה פרטי קצה יש ומה מצב הבטון. מספר שנמסר בלי לראות אותם הוא ניחוש — ובדרך כלל הוא מתברר כנמוך מדי בדיוק אחרי שהעבודה כבר התחילה.",
    },
    // Confirmed by the owner in chat on 2026-11-13 (business-facts §D): the quote visit is free.
    // Whether the leak-detection fee is credited against the job is still open, so it is not said.
    {
      q: "הביקור להצעת מחיר עולה כסף?",
      a: `לא. ביקור שבו בודקים את הגג ונותנים הצעת מחיר כתובה לעבודת איטום הוא ללא תשלום. כשצריך קודם לאתר מאיפה נכנסת נזילה, זה שירות נפרד, איתור נזילה, שמחפש את מקור המים. ${priceSentence("leak-detection")}`,
    },
    {
      q: "מה כדאי לשאול לפני שמזמינים ביקור?",
      a: "שאלו האם הביקור והאבחון כרוכים בתשלום, וכמה; האם הסכום מקוזז מהעבודה אם היא מתבצעת; והאם תקבלו הצעה כתובה בסיום. שלוש השאלות האלה מונעות את רוב אי-ההבנות, וכדאי לשאול אותן כל קבלן שאתם שוקלים.",
    },
    {
      q: "למה שתי הצעות לאותו גג יכולות להיות רחוקות כל כך זו מזו?",
      a: "כמעט תמיד מפני שהן לא מתארות את אותה עבודה. הצעה אחת כוללת הסרת שכבות, תיקון שיפועים וטיפול בפרטי הקצה, והשנייה מציעה שכבה חדשה מעל הקיים. שתיהן נכונות כתיאור של מה שהן מציעות — אבל רק אחת מהן תחזיק. השוו סעיפים, לא סכומים.",
    },
  ],
} as const;

/**
 * Copy for `/about/` (was 149 words).
 *
 * WHAT THIS PAGE MAY AND MAY NOT SAY. Confirmed and free to use: founded 2014, roof waterproofing,
 * Tel Aviv and the centre within ~50 km, and the diagnosis-first positioning from brief.md.
 * Everything below describes METHOD — how the work is sequenced and why — which is a description of
 * practice, not an unverifiable credential.
 *
 * NOT added here, and must not be until docs/business-facts.md §B/§C is answered: the owner's name
 * or years in the trade, team size, licences, insurance, any project count, and any response-time
 * number. Those are the E-E-A-T assets the site is missing, and inventing them would be the exact
 * failure CLAUDE.md §2 rule 1 exists to prevent.
 *
 * NOTE for whoever edits this next: two claims already live on the page — "צוות מקצועי משלנו, בלי
 * קבלני משנה" and the winter-emergency line — are owner-drafted but still tagged 🔶 in brief.md:52
 * and business-facts.md §B/§E. They were left exactly as the owner wrote them and deliberately NOT
 * expanded on. Do not build further copy on top of them until they are confirmed.
 */
export const aboutContent = {
  answerQ: "מי אנחנו ואיך אנחנו עובדים?",
  answerA:
    "גגוליין עוסקת באיטום גגות בתל אביב ובאזור המרכז מאז 2014. שיטת העבודה שלנו מתחילה באבחון: לפני שבוחרים חומר, אנחנו מאתרים מאיפה המים נכנסים בפועל. רק אחר כך נקבעת השיטה, ניתנת הצעה כתובה, ומתבצעת העבודה — עם אחריות בכתב.",

  storyTitle: "למה אנחנו מתחילים באבחון",
  story: [
    "רוב הנזילות שאנחנו נקראים אליהן כבר טופלו קודם. מישהו הגיע, מרח שכבה, וזה החזיק עד הגשם הבא. זה קורה מפני שמים בגג לא נעים בקו ישר: הם זורמים על השיפועים ובין השכבות, והכתם שמופיע בתקרה כמעט לעולם לא נמצא מתחת לנקודת החדירה.",
    "המשמעות המעשית פשוטה — אפשר לאטום גג שלם, בחומר מצוין ובעבודה טובה, ושהנזילה תימשך. לא בגלל שהאיטום נכשל, אלא בגלל שהוא נעשה במקום הלא נכון. לכן הביקור הראשון שלנו הוא בדיקה ולא הצעת מחיר, וכולל בדיקת הצפה כשצריך.",
    "זה גם מה שמאפשר לנו לומר לפעמים שהעבודה קטנה ממה שחשבתם — שמרזב סתום, שעיגון של דוד שמש הוא כל הבעיה, או שהליקוי עדיין באחריות הקבלן שבנה. אמירה כזו מקטינה את העבודה שלנו, ואנחנו אומרים אותה בכל זאת.",
  ],

  principlesTitle: "העקרונות שאנחנו עובדים לפיהם",
  principles: [
    {
      title: "אבחון לפני חומר",
      body: "אף עבודה לא מתחילה לפני שידוע מאיפה המים נכנסים. שיטה נבחרת לפי הגג, לא לפי מה שנוח לספק.",
    },
    {
      title: "הצעה כתובה ומפורטת",
      body: "מה נכלל, מה לא נכלל ובאיזו שיטה — לפני שמתחילים. הצעה שמורכבת ממספר אחד היא הצעה שאי אפשר להשוות.",
    },
    {
      title: "הכנת משטח, לא רק שכבה",
      body: "רוב כשלי האיטום שאנחנו רואים הם כשלי הכנה ולא כשלי חומר. שכבה חדשה על משטח מתקלף תיכשל גם אם החומר מצוין.",
    },
    {
      title: "אחריות בכתב",
      body: "מה מכוסה ולכמה זמן — כתוב, ונמסר לפני תחילת העבודה ולא אחריה.",
    },
    {
      title: "לומר גם כשזה לא הפתרון",
      body: "כשגג במצב מבני ירוד, איטום הוא טלאי יקר. במקרה כזה נסביר מה באמת צריך לעשות, גם אם זו לא העבודה שלנו.",
    },
  ],

  whoTitle: "עם מי אנחנו עובדים",
  who: "בעלי בתים פרטיים, ועדי בתים ובניינים משותפים, מנהלי נכסים ובתי עסק. בבניין משותף אנחנו מוסרים הצעה כתובה שהוועד יכול להציג לדיירים, ומפרטים בה במיוחד את הטיפול בפרטי הקצה ובנקזים — שם מתחילות רוב הנזילות שמופיעות בדירות העליונות.",

  areaTitle: "איפה אנחנו עובדים",
  area: "תל אביב וכל אזור המרכז, ברדיוס של עד כ-50 ק״מ — מגוש דן, דרך השרון ועד דרום המרכז והשפלה. אנחנו בודקים כל פנייה לפי המיקום המדויק ואומרים מראש אם היא בטווח.",

  /**
   * Scope, stated as what we do NOT do. This is a statement about the boundary of the trade, not a
   * credential, so it is free to state — and it saves both sides a wasted visit. It matches the
   * `excluded` lists already on every service page in lib/service-depth.ts.
   */
  notUsTitle: "מה אנחנו לא עושים",
  notUs: [
    "עבודות בנייה כלליות, שיפוצים או שינוי מבני של הגג",
    "החלפת צנרת, מערכות מיזוג או דודים — אנחנו אוטמים סביבם ומטפלים בנקודות החדירה שלהם",
    "טיפול מבני בבטון מתפורר או בברזל זיון חשוף. במקרה כזה נגיד לכם שזה מה שנדרש, ושאיטום לבדו יהיה טלאי יקר",
    "הצעות מחיר בטלפון, בלי לראות את הגג",
  ],
  notUsOutro:
    "הגבולות האלה הם לא סייג באותיות קטנות — הם מה שמאפשר לנו להתמחות בדבר אחד ולעשות אותו כמו שצריך.",
} as const;

/**
 * Copy for the `/services/` hub (was 242 words, and every one of them came from the shared
 * ServicesGrid — the page had no prose of its own at all).
 *
 * Its job is to help someone choose, which the grid of eight tiles does not do. Everything here is
 * trade-general: which service answers which symptom. No business fact, no price, no warranty term.
 */
export const servicesContent = {
  answerQ: "איזה שירות איטום מתאים לגג שלכם?",
  answerA:
    "זה תלוי בשאלה אחת: האם ידוע מאיפה המים נכנסים. אם לא — מתחילים באיתור מקור הנזילה, כי איטום במקום הלא נכון לא יעצור אותה. אם כן, השיטה נקבעת לפי סוג הגג ומצב השכבה הקיימת: יריעות, זיפות או ציפוי אלסטומרי.",

  intro: [
    "שמונה השירותים שלמטה אינם שמונה מוצרים מתחרים — הם תשובות לבעיות שונות. גג בטון שטוח, מרפסת מרוצפת, קיר חיצוני ומרתף נכשלים בדרכים שונות, וכל אחד מהם דורש שיטה אחרת.",
  ],

  /** Symptom → service. The routing the tile grid cannot express. */
  chooseTitle: "לפי מה לבחור",
  choose: [
    {
      symptom: "יש נזילה ולא ברור מאיפה",
      answer: "מתחילים באיתור מקור הנזילה, כולל בדיקת הצפה כשצריך",
      slug: "leak-detection",
    },
    {
      symptom: "כתם רטיבות בתקרת הקומה העליונה",
      answer: "בדרך כלל איטום גג — אחרי שמאתרים את נקודת החדירה",
      slug: "roof-sealing",
    },
    {
      symptom: "הגג טופל בעבר והשכבה התבלתה",
      answer: "זיפות הוא לרוב החידוש הכלכלי, אם המשטח עצמו תקין",
      slug: "roof-tarring",
    },
    {
      symptom: "נדרשת שכבה עמידה במיוחד",
      answer: "יריעות ביטומניות בהלחמה",
      slug: "bituminous-sheets",
    },
    {
      symptom: "רטיבות בתקרה מתחת למרפסת מרוצפת",
      answer: "איטום מרפסת — לרוב בלי להרים את הריצוף",
      slug: "balcony-sealing",
    },
    {
      symptom: "רטיבות בקיר, בעיקר אחרי גשם עם רוח",
      answer: "איטום קירות חיצוניים — הבעיה איננה בגג",
      slug: "exterior-wall-sealing",
    },
    {
      symptom: "רטיבות במרתף או בקיר תת-קרקעי",
      answer: "איטום מרתפים — לחץ מים מהקרקע, לא מלמעלה",
      slug: "basement-sealing",
    },
    {
      symptom: "הדירה העליונה חמה מאוד בקיץ",
      answer: "סיוד והלבנת גגות — מוריד חום, אך אינו תחליף לאיטום",
      slug: "roof-whitening",
    },
  ],

  /** The sentence that links the service hub to the area hub, split around the link. */
  areasLead: "את כל השירותים האלה אנחנו מבצעים בתל אביב ובכל אזור המרכז — ראו את ",
  areasLinkLabel: "אזורי השירות והערים שאנחנו עובדים בהן",
  areasTail: ".",
} as const;

/**
 * The site-wide disclosure for renderings — the exact texts of the page-images contract §7. The
 * images gate (scripts/images/check-images-out.mjs) asserts the markers
 * `data-images-notice="gallery" | "footer" | "about"` around these strings, so edit them here and
 * nowhere else.
 *
 * WHY ONE NOTE AND NOT A LABEL PER IMAGE (owner decision 2026-10-28): a label on some images
 * implies the others are photographs, and none are — the four supplied gallery images were AI-made
 * too. The rule therefore moved from the pixels to the words: alt and captions describe what is in
 * frame and never claim a job, a city, a date, a customer, an area or a rating
 * (scripts/images/lib/manifest-rules.mjs enforces the stems), and renderings never feed JSON-LD
 * or og:image. The images themselves live in content/images/manifest.json, written by the fleet
 * toolkit; the history of the supplied set and the six rejected files is in assets/images/README.md.
 */
export const imagesNote = {
  /** Under the supplied group on /gallery/ (and the gallery intro's twin on /about/ is `about`). */
  gallery:
    "כדי להראות איך נראית כל עבודת איטום גם כשאין צילום מהשטח, חלק מהתמונות באתר הן הדמיות שנוצרו בכלי בינה מלאכותית, בהשתתפות אנשי הצוות שלנו. הן ממחישות שיטות עבודה וחומרים, ואינן תיעוד של עבודה, לקוח או כתובת מסוימים.",
  /**
   * Every page's footer once a rendering is approved. `footerLinkLabel` is the part that links to
   * /gallery/ — a plain href, no fragment (seo-assert rejects fragments on internal hrefs).
   */
  footer: "חלק מהתמונות באתר הן הדמיות להמחשה — פרטים בגלריה.",
  footerLinkLabel: "פרטים בגלריה",
  /** Under the team figure on /about/ — the only place a first name appears (owner decision 2). */
  about:
    "בתמונה: ניסים ושימי מצוות גגוליין. התמונות באתר שבהן הם מופיעים הן הדמיות להמחשת העבודה, לא צילומים מעבודה מסוימת.",
} as const;

/** Copy for `/gallery/`. Deliberately free of counts, locations and dates — none are sourced. */
export const galleryContent = {
  intro:
    "תמונות והדמיות של עבודות איטום — יריעות ביטומניות על גגות שטוחים, איטום נוזלי סביב חדירות, איטום מרפסות וקירות, ואיטום שנפרס מתחת לרעפים. לכל גג יש נקודת תורפה משלו, ורוב הנזילות מתחילות בדיוק במקומות שנראים כאן: פתחי ניקוז, צינורות חודרים וחיבורים.",
  /** H2 over the generated group, rendered only once a generated entry is approved. */
  generatedTitle: "הדמיות — כך נראית העבודה",
  cta: "רוצים לדעת מה מתאים לגג שלכם? התקשרו אלינו ונסביר בדיוק מה נדרש.",
} as const;

/**
 * Copy for the lead form (backlog §8.4, §8.5).
 *
 * The errors are PER FIELD. The form used to render one generic "נא למלא שם וטלפון" at the bottom
 * for every failure, which told a visitor whose phone number was malformed nothing about what to
 * change — and told a screen-reader user nothing about which field to go back to.
 *
 * The consent line is a plain statement rather than a checkbox: a required checkbox is friction on
 * the site's third-priority conversion path, and the wording only restates what `/privacy/` already
 * commits to ("לצורך מתן מענה והצעת מחיר בלבד"). Do not widen it beyond what that page says.
 * Since the 2026-12-15 lead-app rollout it also names the two places the details go (Web3Forms
 * e-mail, the WebSquad lead system) and the Turnstile bot check — each is real code in LeadForm.
 */
export const leadFormContent = {
  /**
   * The triage checkbox (docs/growth-plan.md §7 planned it as the "נזילה פעילה עכשיו" field). It is
   * the visitor describing their own situation, not a promise from us: it flags the lead in the
   * inbox so an active leak is read first. No response time is attached to it anywhere.
   */
  urgentLabel: "יש נזילה פעילה עכשיו",
  errors: {
    name: "נשמח לדעת איך לפנות אליכם.",
    phoneMissing: "בלי מספר טלפון לא נוכל לחזור אליכם.",
    phoneInvalid: "המספר לא נראה שלם. אפשר לכתוב 050-0000000 או 03-0000000.",
    send: "השליחה נכשלה — פתחנו לכם וואטסאפ עם הפרטים, כדי שהפנייה לא תלך לאיבוד.",
  },
  /** Split around the `/privacy/` link, which is rendered between `lead` and `tail`. */
  consent: {
    lead: "בשליחת הטופס אתם מאשרים שנחזור אליכם בטלפון או בוואטסאפ. הפרטים נשלחים אלינו בדוא״ל, דרך שירות הטפסים Web3Forms, ונשמרים במערכת ניהול הפניות שלנו, WebSquad. בטופס פועלת בדיקת הגנה מרובוטים של Cloudflare, Turnstile. הפרטים משמשים למתן מענה והצעת מחיר בלבד, בהתאם ל",
    linkLabel: "מדיניות הפרטיות",
    tail: ".",
  },
} as const;

/**
 * Copy for `/thank-you/` — the post-submission route the form navigates to on a CONFIRMED send
 * (backlog §8.6, §13.6). Its whole reason to exist is that a URL can be counted and an inline state
 * swap cannot.
 *
 * ⚠️ NO RESPONSE TIME APPEARS HERE, deliberately. "Real response time per distance band" is 🔶 in
 * docs/business-facts.md §E — the site claims "מענה מהיר" sitewide with no number behind it, and a
 * thank-you page is exactly where a fabricated "תוך שעה" would feel natural and be a promise the
 * business never made. Add one only when §E is filled in.
 *
 * The three steps restate the diagnosis-first positioning already live in `FinalCta`; they add no
 * commitment the site does not already make.
 */
export const thankYouContent = {
  intro: "הפרטים הגיעו אלינו. נחזור אליכם כדי לשמוע מה קורה בגג ולתאם ביקור אבחון.",
  stepsHeading: "מה קורה עכשיו",
  steps: [
    {
      title: "שיחת טלפון",
      body: "נתקשר כדי להבין מה בדיוק קורה — איפה מופיעה הרטיבות, מתי היא התחילה, ומה כבר ניסיתם.",
    },
    {
      title: "ביקור ואבחון בשטח",
      body: "מגיעים לגג ומאתרים את מקור הנזילה. לפני שאנחנו אוטמים — אנחנו מבינים מאיפה הנזילה מגיעה.",
    },
    {
      title: "הצעת מחיר שקופה",
      body: "מפרטים מה נדרש, באיזו שיטה ולמה, בלי הפתעות. ללא התחייבות.",
    },
  ],
  urgentHeading: "צריכים מענה מיידי?",
  urgentBody: "אם יש נזילה פעילה עכשיו, אל תחכו לשיחה חוזרת — התקשרו או שלחו וואטסאפ.",
  // Links to /gallery/, so it says how the work LOOKS — never "work we did" (the gallery holds
  // renderings, and the images contract keeps that claim away from every /gallery/ link).
  meanwhile:
    "בינתיים אפשר לראות איך נראות עבודות איטום בגלריה, או לקרוא מדריכים על הכנת הגג לחורף.",
} as const;

/**
 * Which services genuinely relate to which (backlog §9.4).
 *
 * `app/services/[service]/page.tsx` used to pick related services with
 * `serviceCards.filter(c => c.slug !== card.slug).slice(0, 4)` — which always returns the first four
 * entries of the array. So the four services that happen to sit at the top of `services` were linked
 * from all eight pages, and `leak-detection`, `exterior-wall-sealing`, `roof-whitening` and
 * `basement-sealing` were linked from almost none. Internal equity followed declaration order, and
 * so did the reader.
 *
 * Every pairing below is a real relationship a customer would recognise — the method used, the
 * cheaper alternative, the diagnosis that comes first, or the place the leak turns out to actually
 * be. `roof-sealing` and `leak-detection` appear most often, and that is correct rather than
 * accidental: one is the head service and the other is the step that precedes almost everything.
 */
export const relatedServices: Record<ServiceSlug, readonly ServiceSlug[]> = {
  // The head service: the method, the diagnosis before it, the cheaper alternative, the finish after.
  "roof-sealing": [
    "bituminous-sheets",
    "leak-detection",
    "roof-tarring",
    "roof-whitening",
  ],
  // Tarring is chosen against sealing, so it links to what it is being compared with.
  "roof-tarring": [
    "roof-sealing",
    "bituminous-sheets",
    "leak-detection",
    "roof-whitening",
  ],
  // The material. Same material at smaller scale is a balcony.
  "bituminous-sheets": [
    "roof-sealing",
    "roof-tarring",
    "balcony-sealing",
    "leak-detection",
  ],
  // Detection ends in one of four places — the roof, a wall, a balcony or a basement.
  "leak-detection": [
    "roof-sealing",
    "exterior-wall-sealing",
    "balcony-sealing",
    "basement-sealing",
  ],
  "balcony-sealing": [
    "leak-detection",
    "bituminous-sheets",
    "exterior-wall-sealing",
    "roof-sealing",
  ],
  // The "it isn't the roof" answer, so detection is its most relevant neighbour.
  "exterior-wall-sealing": [
    "leak-detection",
    "balcony-sealing",
    "basement-sealing",
    "roof-sealing",
  ],
  // Whitening is NOT a substitute for sealing — linking to sealing first is the honest ordering.
  "roof-whitening": [
    "roof-sealing",
    "roof-tarring",
    "bituminous-sheets",
    "leak-detection",
  ],
  // Water under pressure from the ground, not falling from above — closer to walls than to roofs.
  "basement-sealing": [
    "leak-detection",
    "exterior-wall-sealing",
    "balcony-sealing",
    "roof-sealing",
  ],
};

/**
 * The homepage answer block (backlog §6.2).
 *
 * 44 of the site's 53 routes already open with a question-form H2 and a self-contained answer; the
 * homepage was one of the nine that did not — and it is the page most likely to be retrieved for the
 * head term. An answer engine quoting this site for "איטום גגות תל אביב" had nothing short and
 * self-contained to lift.
 *
 * Every claim here is on the "free to state" list in docs/content-standards.md §6: the
 * diagnosis-first method as a described process, a written quote, and "אחריות בכתב" as an
 * unqualified statement that a written warranty is given. NO warranty duration and NO volume —
 * both are still 🔶.
 *
 * TWO BLOCKS SINCE 2026-11-13. The first is new and is the one an answer engine needs for the head
 * term: what the service includes, how the method is chosen and how long it takes, with the brand
 * and the area in the same span. Its duration is the hedged range the roof-sealing page already
 * states. It names NO price on purpose: the homepage already states the confirmed ranges twice —
 * in the price table and in the first FAQ — and a third copy of the same sentence made this block
 * a near-duplicate of the core service page's. The second block is the original, unchanged.
 */
export const homeAnswers: readonly { q: string; a: string; more?: RichText }[] = [
  {
    q: "מה כולל איטום גגות בתל אביב ובמרכז?",
    a: `איטום גגות ב${siteConfig.name}, בתל אביב ובאזור המרכז, מתחיל באיתור מקור הנזילה וממשיך בהכנת המשטח, בפריסת שכבת האיטום ובטיפול במעקות, בנקזים ובמעברי הצנרת. השיטה — זיפות, יריעות ביטומניות או ציפוי אלסטומרי — נקבעת לפי סוג הגג ומצב השכבה הקיימת, והמחיר נקבע לפי השיטה. איטום גג פרטי טיפוסי נמשך בין יום אחד לשלושה ימי עבודה, בחלון ללא גשם, ומסתיים באחריות בכתב.`,
    /** A follow-on paragraph with an in-copy link (RichText), rendered under the answer. */
    more: [
      "הגגות בתל אביב מרכזים שכבות בנייה משנות השלושים ועד ימינו, ורובם גגות בטון שטוחים. על מה שמאפיין את העבודה בעיר, בבניינים משותפים ובנזילה פעילה בחורף, אפשר לקרוא בעמוד ",
      { text: "איטום גגות בתל אביב", href: "/areas/tel-aviv/" },
      ".",
    ],
  },
  {
    q: "איך בוחרים קבלן לאיטום גג?",
    a: "לפני שאוטמים צריך לדעת מאיפה המים נכנסים. קבלן שנוקב במחיר בטלפון, בלי לראות את הגג, מנחש — ולכן גם טועה. אנחנו מגיעים לגג, מאתרים את נקודת החדירה, ומסבירים איזו שיטה מתאימה למשטח שלכם. ההצעה נמסרת בכתב, מפורטת לפי שלבים, ועם אחריות בכתב.",
  },
];

/**
 * The homepage service section, as a cluster instead of eight equal tiles.
 *
 * The flat grid put איטום מרתפים at the same weight as איטום גגות and told neither a visitor nor a
 * crawler which service the business is about. The cluster says it in the layout: the core service
 * first and larger, the roof methods under it, and the jobs that turn out not to be the roof after
 * that. All eight services still get a link — docs/link-graph.md §2 requires it.
 *
 * Trade-general wording only. No price, no warranty term, no capability claim beyond the eight
 * service names the site already publishes.
 */
export const serviceClusters = {
  eyebrow: "מה אנחנו עושים",
  title: "איטום גגות — והשירותים שסביבו",
  subtitle:
    "הכול מתחיל באיתור מקור הנזילה. רק אז נקבעת השיטה — לפי סוג הגג, מצב השכבה הקיימת ונקודת החדירה של המים.",
  core: "roof-sealing" as ServiceSlug,
  coreLabel: "השירות המרכזי",
  coreCta: "לכל הפרטים על איטום גגות",
  groups: [
    {
      title: "לגג עצמו — שיטות איטום והגנה",
      slugs: ["roof-tarring", "bituminous-sheets", "roof-whitening"],
    },
    {
      title: "אבחון, ואיטום כשהמים לא מגיעים מהגג",
      slugs: [
        "leak-detection",
        "balcony-sealing",
        "exterior-wall-sealing",
        "basement-sealing",
      ],
    },
  ] as readonly { title: string; slugs: readonly ServiceSlug[] }[],
  cardCta: "למידע נוסף",
} as const;

/**
 * Shared strings of the service-page template that are not per-service copy.
 *
 * The per-service text lives in lib/service-depth.ts. What is here is the scaffolding around it:
 * the questions of the quick-facts block, the warranty sentence every sealing job shares, and the
 * headings of the buyer's guide, the work steps and the link grids.
 *
 * `warranty` says exactly what the site may say: a written warranty is given, and its length and
 * scope are written into the quote. The owner chose "no number" on 2026-11-13 (business-facts §D).
 * `whoWhere` is built from the manifest, not typed: the brand, the area and the founding year.
 */
export const serviceTemplate = {
  glanceTitle: "בקצרה",
  includesQ: (name: string) => `מה כולל ${name}?`,
  costQ: (name: string) => `כמה עולה ${name}?`,
  timeQ: (name: string) => `כמה זמן נמשך ${name} ומה האחריות?`,
  whoQ: "מי מבצע את העבודה ובאילו אזורים?",
  warranty:
    "העבודה מסתיימת באחריות בכתב; מה היא מכסה ולכמה זמן — כתוב ונמסר לכם לפני שמתחילים.",
  whoWhere: (name: string) =>
    `${siteConfig.name} מבצעת ${name} בתל אביב ובכל אזור המרכז, ברדיוס של עד כ-50 ק״מ — לבתים פרטיים, לבניינים משותפים ולעסקים. ${siteConfig.name} עוסקת באיטום גגות מאז ${siteConfig.founded}.`,

  priceTitle: (name: string) => `מחיר ${name}`,
  /** The price heading when the page's only row is the diagnosis visit, not the repair. */
  priceTitleVisit: "מחיר הביקור והאבחון",
  /**
   * The caveat next to every price. Three forms, because one sentence cannot be right for all
   * three cases: a single range, several ranges, and the diagnosis fee — which is not a range and
   * is not the price of the repair. Chosen by `priceNoteFor()` below; never picked by hand.
   */
  priceNoteOne: "הטווח מובא להתרשמות. המחיר המחייב ניתן בכתב, אחרי ביקור ואבחון.",
  priceNoteMany: "המחירים מובאים להתרשמות. המחיר המחייב ניתן בכתב, אחרי ביקור ואבחון.",
  priceNoteVisit:
    "זה מחיר הביקור והאבחון בלבד. מחיר התיקון נקבע לפי מה שמתגלה בבדיקה, ונמסר בכתב לפני שמתחילים.",
  priceLinkLead: "מה קובע את המחיר ומה צריכה לכלול הצעה כתובה — בעמוד ",
  priceLinkLabel: "טווחי המחיר לאיטום גג",
  /** The same link on a page with no price of its own — a roof-price label would mislead there. */
  priceLinkLabelGeneric: "המחירון",
  priceLinkTail: ".",

  stepsTitle: (name: string) => `${name}: שלבי העבודה בשטח`,
  processTitle: "מהפנייה ועד האחריות",
  /** The sentence under the shared process, split around its link to /about/. */
  processOutroLead:
    "אותו תהליך חוזר בכל עבודה שאנחנו מבצעים — אבחון לפני חומר, והצעה כתובה לפני התחלה. ",
  processOutroLinkLabel: "עוד עלינו ועל שיטת העבודה",
  processOutroTail: ".",

  buyerTitle: (name: string) => `מה לבדוק לפני שמזמינים ${name}`,
  buyerIntro:
    "הבדיקות האלה תקפות מול כל קבלן, גם מולנו. הן מה שמבדיל בין הצעה שאפשר להשוות לבין מספר על דף.",

  siblingsTitle: "כל שירותי האיטום שלנו",
  /** Only on the core service page — the hub of the service silo. */
  hubSiblingsTitle: "השיטות והשירותים שסביב איטום גגות",
  hubCitiesTitle: "איטום גגות לפי עיר",
  hubCitiesIntro:
    "אנחנו עובדים בתל אביב ובכל אזור המרכז. לכל עיר עמוד משלה, עם סוגי הגגות שמאפיינים אותה ומה שנכשל בהם בדרך כלל.",
} as const;

/**
 * The caveat for a set of price rows: the diagnosis fee has its own, one range reads in the
 * singular, several in the plural.
 */
export function priceNoteFor(rows: readonly PriceRow[]): string {
  if (rows.length === 1 && rows[0]?.per === "visit")
    return serviceTemplate.priceNoteVisit;
  return rows.length > 1 ? serviceTemplate.priceNoteMany : serviceTemplate.priceNoteOne;
}

/**
 * "In {region}" — the region names need their own inflection, because Hebrew folds the article
 * into the preposition: השרון → בשרון, not "בהשרון". Used by the city pages' cluster grid.
 */
export const regionIn: Record<RegionId, string> = {
  "gush-dan": "בגוש דן",
  sharon: "בשרון",
  "south-center": "בדרום המרכז",
};

export const cityTemplate = {
  clusterTitle: (inRegion: string, count: number) =>
    count === 1 ? `עיר נוספת ${inRegion}` : `ערים נוספות ${inRegion}`,
} as const;

/**
 * Copy for `/404/` (backlog §1.9).
 *
 * The page was a scaffold: an H1 reading "404", one line of Hebrew and a link home. In season, a
 * visitor who lands here has a leak and no patience — sending them to the homepage to start the
 * navigation again is the expensive option. The recovery routes are the three things they could
 * plausibly have been looking for, plus the phone.
 */
export const notFoundContent = {
  title: "הדף לא נמצא",
  intro:
    "הכתובת שהגעתם אליה לא קיימת — ייתכן שהיא הוסרה או שנפלה טעות בהקלדה. אם יש נזילה עכשיו, מהיר יותר פשוט להתקשר.",
  linksHeading: "אולי חיפשתם",
} as const;

/** Headings of the guide page that are not part of any one guide (app/blog/[slug]/page.tsx). */
export const articleTemplate = {
  moreGuidesTitle: "מדריכים נוספים בנושא",
} as const;

/**
 * /faq/ — the heading over the list. Without it the page went from its <h1> straight to the
 * accordion's <h3> questions, the one skipped heading level on the site.
 */
export const faqPageContent = {
  listTitle: "שאלות נפוצות על איטום גגות",
} as const;
