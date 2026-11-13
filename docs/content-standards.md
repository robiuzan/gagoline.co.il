# Content standards — the acceptance bar for Hebrew copy

`hebrew-copywriter`, `new-city`, `new-service` and `new-article` all write against this file.
`seo-auditor` and `eeat-trust-auditor` audit against it.

---

## 1. The depth bar

| Page type                             | Minimum unique body words | Today                    |
| ------------------------------------- | ------------------------- | ------------------------ |
| Homepage                              | 800                       | ~700 (sections + FAQ) 🔧 |
| Service page (×8)                     | 450                       | ~80 unique ❌            |
| Location page (×23)                   | 350                       | ~90 unique ❌            |
| Article                               | 900                       | no articles exist        |
| Index page (`/services/`)             | 250                       | grid only, no prose ❌   |
| Pricing                               | 400                       | table + note ❌          |
| About                                 | 500                       | ~180 ❌                  |
| Legal (privacy, accessibility, terms) | no minimum                | fine as-is               |

**"Unique" excludes site chrome.** The header, footer and mobile CTA bar contribute ~130 words to every
page. It also excludes any block rendered identically on another route — a service page that reuses the
homepage's `processSteps` gets **no credit** for those ~45 words, and every service page currently does
exactly that.

Word count is a floor, not a goal. A 500-word page that says five specific true things beats a
900-word page that says one thing five ways.

---

## 2. The doorway test — mandatory for every location page

> Take the page. Replace the city name with a different city name. Is it now a correct, publishable
> page for that other city?
>
> **If yes, it is a doorway page and must not ship.**

Today **all 23 location pages fail.** `app/areas/[city]/page.tsx` interpolates `${city.name}` six times
into two shared paragraphs, a shared subtitle and a shared H2. Nothing else on the page varies.
Twenty-three near-identical pages is the pattern Google's doorway policy names, and the penalty lands
on the **domain**, not the page.

To pass, a location page needs at least **three** of these, and they must be true:

- Named neighbourhoods, streets or landmarks within the city.
- **Roof-stock reality** — this is the strongest lever this trade has. Bauhaus-era flat concrete roofs
  in central תל אביב; 1960s שיכונים with tiled roof decks; new towers with membrane systems; industrial
  איסכורית in the אזור/חולון belt; red-tile pitched roofs in רעננה and הוד השרון.
- A real job reference from that city (with the customer's permission), or a real photograph. A
  rendering does not count — see the note below.
- Travel and scheduling reality — how far it is, and whether winter emergency response genuinely
  applies at that distance. A job in נתניה or רחובות is not a job in תל אביב — not because of the radius (both are comfortably inside it) but because travel and same-day response differ.
- A city-specific FAQ that would read oddly anywhere else.
- Local pricing or access reality if it differs — crane access, נציגות ועד בית, parking for the truck.

If none of those can be said truthfully about a city, **that city does not warrant a page.** Say so in
[business-facts.md](business-facts.md) §E rather than padding.

**A rendering on a city page does not count toward the doorway test** (2026-10-28). Each city page
carries two AI images — a scene on a roof typical of that city's building stock and a stock or
exposure detail — as illustrations, under the site-wide note. They add no unique words, their alt
and captions never name the city, no file is shared between two city pages, and none of them is
local evidence. When measuring uniqueness, strip `alt` and `figcaption` text and ignore `<img>` and
`<figure>` lines in the diff, or the differing image files will mask a textual doorway.

The same test applies to service pages with the service name swapped. It currently fails there too:
`app/services/[service]/page.tsx:32-37` hardcodes four "מתי כדאי לפנות אלינו" bullets about ceiling
damp, which then appear verbatim on the **basement sealing** and **roof whitening** pages.

---

## 3. Required blocks per page type

**Service page** (the template as of 2026-11-13 — every block below is rendered by
`app/services/[service]/page.tsx` from `lib/service-depth.ts`, so a service missing one is a
typecheck failure)

1. H1 = the service name, with the entity line and the trust row under it (`PageHeader trust`).
2. Answer block (§5) — what this service is, in 40–60 words.
3. **Quick facts** (`glance`) — four short question-and-answer rows directly under the answer block:
   what the job includes, what it costs, how long it takes and what the warranty is, who does it
   and where. One sentence each, self-contained. The cost row is the range from `priceRows` where
   one is confirmed, and the cost model (`costNote`) where none is.
4. What it involves, concretely: materials, substrate, surface prep, what's included and excluded.
5. **Per-service** "when to call us".
6. Price: the service's own rows in a `PriceTable` plus what moves the price inside the range —
   only where a range is confirmed. Never restated as a literal.
7. Duration and weather constraints.
8. **Per-service work steps** (`workSteps`) — the work itself, in order. The shared `processSteps`
   follow as the short commercial process; they are no longer the only process on the page.
9. Failure modes, and when this service is the wrong answer.
10. **Buyer's guide** (`buyerChecks`) — what to check with any contractor before ordering this
    service. Advice, never a claim about us; nothing about licences or insurance while both are 🔶.
11. **Per-service FAQ**, 3–5 questions, feeding `FAQPage`.
12. Links: all seven sibling services (the relevance map sets the order), four cities — or, on the
    core service page, all 23 grouped by sub-region — and the related guides.
13. CTA.

**Location page**

1. H1 = `איטום גגות ב{city}`.
2. Answer block — do we serve this city, how fast, at what cost.
3. Local substance — at least three items from §2.
4. Full service list with links.
5. Nearby locations (2–4 links).
6. City-specific FAQ, 2–3 questions.
7. CTA.

**Article**

1. H1 = the question, verbatim.
2. Answer block in the first 60 words — the whole answer, before any preamble.
3. Body with question-form `<h2>`s.
4. At least one table, list or comparison a reader would screenshot.
5. Author byline + `datePublished` / `dateModified`.
6. Links to 2–3 services and 1–2 locations, in-copy with descriptive anchors.
7. CTA.

---

## 4. Brand voice

- **Tone:** אמין · מקצועי · רגוע ובוטח · ענייני · נגיש. Confident without hype.
- **Person:** "אנחנו" / גגוליין. Address the reader as "אתם" (plural formal).
- **Reading level:** clear for a homeowner aged 35–65, with depth where it builds trust.
- **Favour:** גג יבש · אחריות בכתב · אבחון · מקור הנזילה · שקיפות · פתרון לתמיד · מענה מהיר.
- **Avoid:** "זול", superlatives without evidence, exclamation spam, heavy jargon, "פתרון קסם",
  "המובילים בישראל" (unprovable).
- **Emoji:** a `✓` or `📞` inside a UI element is fine. Never in body copy.
- **Reference line for the register:** _"לפני שאנחנו אוטמים — אנחנו מבינים מאיפה הנזילה מגיעה."_

The emotional job-to-be-done is **a dry roof and peace of mind**, and the season does the selling. Lead
with the leak the reader already has, not with the company.

---

## 5. The answer block (AEO)

Every service page, location page and article opens with one. This is the unit an AI assistant or a
featured snippet lifts.

- Sits **directly under** a question-form heading.
- **40–60 words.** Shorter reads as thin; longer stops being extractable.
- Answers the question **completely in the first sentence.** No "there are several factors to
  consider" preamble.
- Self-contained — comprehensible with zero surrounding context, because that is how it will be quoted.
- Contains the concrete number, duration or price range where one exists.
- No pronouns referring outside the block.

**Good:**

> **כמה זמן לוקח לאטום גג?**
> איטום גג פרטי טיפוסי נמשך יום עד שלושה ימי עבודה, תלוי בשטח, בסוג הגג ובמצב שכבת האיטום הקיימת. לפני
> העבודה מבצעים אבחון לאיתור מקור הנזילה, ובסיומה בדיקת איכות. את העבודה מבצעים בעונה היבשה או בחלון
> ללא גשם.

**Bad:**

> משך העבודה משתנה בהתאם למספר גורמים. צוות מקצועי כמו שלנו יידע להעריך את משך העבודה בביקור באתר.

---

## 6. Claims — what may be stated as fact

**Free to state** (verified in the manifest or the code): the phone number, email, the eight services,
the twenty-three cities, the service area "תל אביב והמרכז — עד רדיוס 50 ק״מ", the founding year **2014**
and anything derived from it ("מאז 2014", "מעל עשור"), the diagnosis-first method as a described
process, "אחריות בכתב" as an unqualified statement that a written warranty is given, and — since the
owner confirmed them on **2026-11-13** — the four price ranges in `priceRows`, "ביטוח צד ג׳", a
same-day visit for an active leak in the rainy season (worded exactly that narrowly), a free quote
visit, that the tarring and sheet ranges include removing old layers, that we correct roof slopes,
and that we move rooftop heaters and AC units ourselves. **Not** "קבלן רשום": the owner has no
registration number (business-facts §C), so the title stays off the site.

**How a confirmed price is stated.** Always as a range "להתרשמות", next to the sentence that the
binding price is given in writing after a visit. Always **read from `priceRows`** — through
`PriceTable`, `priceSentence()`, `pricePhrase()` or a guide's `prices` block — and never typed into a
page, a guide or `lib/service-depth.ts`. In running text a range reads "בין 40 ל-60 ₪ למ״ר"; the
dashed form "40–60" belongs only inside the table's LTR cell.

**Gated on [business-facts.md](business-facts.md)** — mark `// 🔶 confirm` and never state as fact
until confirmed:

- **Any warranty duration.** The owner decided on 2026-11-13 that the site states none
- A price for any service without a row in `priceRows`, and whether the diagnosis fee is credited
- "מאות גגות" or any volume claim
- Any rating, review count, or customer quote
- The contractor registration number, other licences, certifications, association membership
- Any named person
- Business hours, and any response time other than the confirmed same-day winter visit
- Superlatives: "המובילים", "הטובים ביותר", "מספר 1"

**Never permitted:** an invented customer name or quote; a rating without a public source; a
certification the business doesn't hold; a photo presented as our work that isn't.

> ℹ️ **Exception, 2026-10-28 — images are illustrations under a site-wide note.** AI renderings (and
> the four owner-supplied images, which were AI-made) appear on every content page as illustrations
> of how a kind of work looks, disclosed once in the gallery intro, the footer and the about page
> (CLAUDE.md §14, [business-facts.md](business-facts.md) §A). "A photo presented as our work that
> isn't" is therefore a rule about the **words**: no alt, caption, heading or paragraph presents an
> image as a specific job, city, date, customer, מ״ר, rating, price or duration; ביצענו never sits
> next to a picture or a `/gallery/` link; first names appear only in `/about/` captions. The alt and
> caption rules and the banned stems are in skill `page-imagery` §7 and are enforced by
> `scripts/images/check-images-out.mjs`.

> ✅ **Resolved 2026-08-17, and worth keeping as the worked example.** Three testimonials attributed to
> `"לקוח/ה — להחלפה 🔶"` with invented quotes were rendering on `/` and `/reviews/`, alongside six empty
> gallery tiles and a "תכני הבלוג בדרך 🔶" blog page. All were **deleted**, not rewritten — a visible 🔶
> in shipped copy is not a safeguard, it is the defect. `/gallery/` came back on 2026-08-27 with four
> owner-supplied images (AI-made, as the owner stated on 2026-10-28) and `/blog/` on 2026-08-24 with
> seven articles; `/reviews/` is still `noindex`
> and empty, which is the correct state until real reviews exist. `seo-assert` now fails the build on
> any rendered 🔶.

---

## 7. Hebrew mechanics

- Israeli formats: phone `03-3829118`, currency `₪` after the number, dates `dd/mm/yyyy`.
- Hebrew abbreviations use גרש `׳` and גרשיים `״` — `ק״מ`, `מ״ר`, `ח״פ` — not straight ASCII quotes.
  Note `lib/content.ts` currently writes `למ"ר` and `50 ק"מ` with ASCII double quotes; fix on touch.
- Numerals stay LTR inside RTL text; components wrap them with `dir="ltr"` and the `.ltr` helper.
  Write the plain number; don't add markup in `content.ts`.
- Ranges use an en dash: `1–3 ימי עבודה`, `80–120 ₪`.
- No language mixing mid-sentence. English material or brand names get their own clause.
- Copy lives in `lib/content.ts`, not in JSX. `app/services/[service]/page.tsx:32-37` and
  `app/about/page.tsx:14-21` both violate this today.

---

## 8. Before publishing

- [ ] Meets the §1 word floor with genuinely unique copy.
- [ ] Passes the §2 doorway test.
- [ ] Has every required block from §3.
- [ ] Opens with a §5 answer block.
- [ ] Every claim is either free (§6) or marked 🔶 with a row in `business-facts.md` — and **no 🔶
      renders on the page**.
- [ ] Title and description follow [keyword-map.md](keyword-map.md) and don't double the brand.
- [ ] Exactly one H1; heading order unbroken.
- [ ] Links out to 2+ internal pages with descriptive anchors, each with a trailing slash.
- [ ] Prices interpolate from `priceRows` rather than restating a literal.

---

## 9. Contextual links and Hebrew anchor text

Every internal link on the site today is a card, a chip or a nav label, so the domain emits almost no
anchor-text diversity. Thirty-one pages of copy are about to be written; this section is the bar they
are written against.

**A prerequisite, not a polish.** Copy lives in `lib/content.ts` as plain strings (§7), and you cannot
put a `<Link>` inside a string — so contextual links are not _expressible_ until the `RichText` model
(`string | { text, href }`) and its `Prose` renderer land. Ship that with the data model, before the
first depth block is authored, or every page needs rewriting afterwards.

### Rules

- **2–3 in-copy links per authored block.** More reads as SEO spam to a human.
- **At most one link per target per page.** The first mention wins.
- **Anchor text is the target's primary term in natural Hebrew inflection** — never the raw H1, never a
  bare URL.
- **Every `href` ends in a trailing slash.** `trailingSlash: true`, and the breadcrumb JSON-LD builder
  does no normalisation (see [link-graph.md](link-graph.md) §3).
- **Never link `/reviews/` while it is parked** — it is `noindex` and deliberately unlinked.
  (`/gallery/` and `/blog/` left `noindex` on 2026-08-27 and 2026-08-24 and are linked normally.)

### Approved anchors

| Target                             | Anchor                        |
| ---------------------------------- | ----------------------------- |
| `/services/leak-detection/`        | איתור מקור הנזילה בבדיקת הצפה |
| `/services/roof-sealing/`          | איטום גג בחומרים מתקדמים      |
| `/services/roof-tarring/`          | זיפות גג בביטומן חם           |
| `/services/bituminous-sheets/`     | הלחמת יריעות ביטומניות        |
| `/services/balcony-sealing/`       | איטום מרפסת מרוצפת            |
| `/services/exterior-wall-sealing/` | איטום קירות חוץ וסדקים        |
| `/services/roof-whitening/`        | הלבנת גג להורדת חום בקיץ      |
| `/services/basement-sealing/`      | איטום מרתף ואיטום שלילי       |
| `/areas/{city}/`                   | איטום גגות ב{city}            |
| `/pricing/`                        | טווחי המחיר לאיטום גג         |

**Banned:** "לחצו כאן" · "כאן" · a standalone "למידע נוסף" · a bare URL. Note the "למידע נוסף" inside
`ServicesGrid` is acceptable only because it sits within a whole-card link whose accessible name
includes the card title — it must never become a standalone anchor.

### Verify

```bash
grep -rn 'לחצו כאן\|למידע נוסף<\|>כאן<' app components lib     # expect nothing
grep -o 'href="/[a-z/-]*[^/]"' out/services/roof-sealing/index.html   # expect nothing
```
