# Business facts — intake sheet

**This is the one file an AI agent may not fill in.** Everything below is a claim the site either makes
without proof, or needs and doesn't have. Fill in the `Value` column, flip `Status` to ✅, and the
matching agent or skill will wire it into the right place.

**Status key:** 🔶 unconfirmed (never state as fact) · ✅ confirmed · ❌ not applicable / decided against

**Where confirmed values land:**

- **Roster** = `Israeli services sites/roster/sites/gagoline.json`, then sync to `site.config.json`.
  Anything in NAP, identity, schema, or analytics goes here — never edit `site.config.json` directly.
- **content.ts** = `lib/content.ts` — wording, testimonials, price rows, trust stats.
- **site-config.ts** = `lib/site-config.ts` — hours, social links, service and city arrays.
- **Cloudflare zone / Pages project** = infrastructure the owner controls, not an agent.

`brief.md` is the origin document for most of this site's copy. It is a **strategy intake, not a
verified fact sheet** — every value it tags 🔶 is still 🔶 here.

---

## A. Ship-blockers — placeholder content, and what replaced it

Placeholder content **was** live until 2026-08-17 — three invented testimonials, six empty gallery
tiles, a "coming soon" blog. All of it was deleted, not rewritten; [content-standards.md](content-standards.md)
§6 keeps the worked example. The rows stay because the underlying facts are still unconfirmed, and
because this section is where the owner's image decision of 2026-10-28 is recorded.

| Field                                                                                             | Why it's needed                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Lands in                                                                                   | Value                                                                    | Status |
| ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------ |
| **3+ real reviews** (author, date, text, source URL)                                              | `lib/content.ts:141-160` ships three testimonials authored as `"לקוח/ה — להחלפה 🔶"` with invented 5-star quotes. They render on **`/` and `/reviews/`**. An invented review is a Google policy violation and a consumer-protection exposure, not a placeholder                                                                                                                                                                                                                                                                                                                                                                                                                      | content.ts `testimonials`                                                                  |                                                                          | 🔶     |
| **Real job photographs** — for the Google Business Profile, and to replace renderings one for one | **Resolved as illustration 2026-10-28; real photographs still wanted.** Ten images were supplied 2026-08-27: four published, six rejected (text and branding in frame, foreign stock, stock-photo look). On 2026-10-28 the owner stated the four were AI-made too. Every content page now carries two or more AI renderings under the site-wide note (decision block below); nothing on the site presents a picture as a specific job. What a rendering cannot do: fill the Google Business Profile, or stand in for the real thing once a real photo of the same kind of work exists — both still need phone photographs from the crews ([owner-requests.md](owner-requests.md) §2) | Media Studio page-images toolkit → `content/images/manifest.json` → `public/images/` · GBP | renderings: live after the first installed batch · real photos: none yet | 🔧     |
| **Blog content, or the decision to unpublish `/blog/`**                                           | ✅ **Resolved 2026-08-24.** Eight guides under `/blog/<slug>/`, in the sitemap, each with real `datePublished` / `dateModified` (backlog §6.7). The placeholder copy and the `noindex` are gone                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | `content/articles/`                                                                        | 8 guides                                                                 | ✅     |

For the reviews row the correct action is still **remove or `noindex` the surface**, not soften the
wording. See [content-standards.md](content-standards.md) §6.

> ✅ **Resolved 2026-10-28 — page images (the owner, in chat).**
>
> - **Scope.** 48 content pages carry two or more images each: `/`, `/services/` + 8, `/areas/` + 23,
>   `/about/`, `/contact/`, `/pricing/`, `/faq/`, `/gallery/`, `/blog/` + 8. Not `/privacy/`,
>   `/terms/`, `/accessibility/`, `/404/`, `/thank-you/`, `/reviews/`. Homepage: a 3-image strip
>   under the hero; the hero stays text + form.
> - **People.** ניסים (manager) and שימי (technician) agreed; faces shown; **first names only**, and
>   only in captions on `/about/`; never a surname, never a name in `alt` or in a file name. Consent
>   relayed by the owner in chat on 2026-10-28, and that chat record is the record: on 2026-11-02 the
>   owner said not to pursue a signed copy. The record and the Hebrew consent text live outside git at
>   `Media Studio/refs/gagoline/CONSENT.md`. ניסים is recorded as manager, not inferred
>   to be the founder — the founder row in §B stays 🔶.
> - **Disclosure.** One site-wide note in three places — the gallery intro, a footer line on every
>   page, an about line (`imagesNote` in `lib/content.ts`, verbatim in skill `page-imagery` §1,
>   markers `data-images-notice="footer|gallery|about"`). No per-image label, no file marker; SynthID
>   stays.
> - **Limits.** Alt and captions never claim a job, city, date, customer, מ״ר, rating, price or
>   duration; ביצענו never near a picture or a `/gallery/` link; renderings never in `og:image`,
>   JSON-LD or the Google Business Profile; no certificate, rating, document, plate, house number,
>   text or logo in frame; the watermark is composited, never drawn; Israeli building stock only;
>   only the two consented people. Enforced by `scripts/images/check-images-out.mjs` and the
>   toolkit's two judges; the rest is review (CLAUDE.md §14).
> - **The four supplied images are AI-made** (the owner, 2026-10-28). They stay first in the gallery
>   as "owner-supplied, AI-made" — never "verified real". History: `assets/images/README.md`.
> - **Revocation = swap, not delete.** A people-free twin at the same dimensions replaces every frame
>   the person is in; the old entries are `retired` and their files kept ≥ 60 days; live removal
>   within 14 days of written notice; the reference portraits deleted the same day.
> - **Install record (corrected 2026-11-01).** Pilot of 7 approved by the owner in chat ("i approve everything", 2026-10-28). The other 93 were approved in chat the same evening ("Approve all 93 now"), and that one decision was entered through the board's decision route by the agent: the owner held no board session, so a manifest stamp reading `owner, board <batch>` records a chat approval. Prompt batches ca0a8eb0, f01c654a, 075b691f, 6e4b2cf0, fcf675dd, e798f850 and the final phase re-plan; every batch after ca0a8eb0 was stamped on the owner's general "continue" or "approve all", not on a reading of each changed prompt. Review: two vision judges, four read-only reviewers over 93 entries, then on 2026-11-01 a second pass over the 14 live frames re-rendered after the first (13 redone plus `cities-netanya-main`). The full two-judge calibration never completed: the Claude judge failed every call on a schema error in the 92-frame run, that run showed HARD recall under 90 % for `foreign`, `impossible`, `text` and `wrong-trade` on the Gemini judge alone, and the rerun after the fix covered 3 frames. Treat the judges as a filter, not as proof. Thirteen approved entries (ten renamed, three re-encoded) and the watermarked copies of the four originals were written to `public/images/` and the manifest by script, because the toolkit has no route for approved entries. Deployed 2026-10-29 as `6d97826c`. Spend: US$39.46 of the US$50 cap. Masters and every attempt stay in `Media Studio/masters/gagoline/` (gitignored).
> - **Seven replacements (2026-11-02).** A second reviewer pass on 2026-11-01 found seven live frames a roofer would doubt (a parapet survey leaning over the edge, a branded grinder, a doubled torch, shadows with no source on three frames, a lanyard clipped to nothing, a window lying flat). The owner chose "Redo the 7 weak images" in chat on 2026-11-01, which was the yes to the rewritten prompts (batch `744e1d50`). Three first renders that the judges passed were sent back by the agent's own review; one reviewer per frame and a Hebrew reviewer then passed all seven with notes, and six alt or caption texts were corrected. The owner approved the seven in chat on 2026-11-02 ("i approve"), not on the board; the agent entered that as board decisions, so the manifest stamps read `owner, board 4d37afac` and each entry's `review.owner.note` says the board was not used. The replaced entries are `retired: 2026-11-02` with every file kept ≥ 60 days. Spend for the redo: US$1.57; total US$41.03 of the US$50 cap.
> - **Phone copies (2026-11-02).** Every approved image has a 720-px copy (`-w720.webp`), made from the finished file by `Media Studio/page-images/tools/phone-copies.mjs`; phones below 640 px load it through `<picture>`. No Gemini cost.

## B. Identity & history

`foundedYear: 2014` **is** set in the manifest, so "מאז 2014" and "מעל עשור" are supportable — this
site does not have galbath's null-founding-year problem. What it lacks is everything a visitor would
use to verify who they are letting onto their roof.

| Field                                    | Why it's needed                                                                                                                                                                                                                             | Lands in                                                                         | Value                                                                                                                                                                     | Status |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| Legal entity name                        | `legalName` in schema; currently duplicates the brand name                                                                                                                                                                                  | Roster `legalName`                                                               |                                                                                                                                                                           | 🔶     |
| ח.פ. / ע.מ. number                       | Standard IL trust signal; absent sitewide                                                                                                                                                                                                   | Roster + `/about/`                                                               |                                                                                                                                                                           | 🔶     |
| Owner / founder name                     | `Person` schema, article bylines, the About story. **No person is named anywhere today**                                                                                                                                                    | content.ts `team`                                                                |                                                                                                                                                                           | 🔶     |
| Owner's years in the trade               | The experience half of E-E-A-T                                                                                                                                                                                                              | content.ts `team`                                                                |                                                                                                                                                                           | 🔶     |
| ניסים — manager, appears in renderings   | Consent for synthetic images with his face on the site, first name only in `/about/` captions. Presence, not accountability: no byline, no `Person` schema, never the founder unless the owner says so; never a surname in this public repo | manifest `people` · `imagesNote.about` · `Media Studio/sites/gagoline/site.json` | 2026-10-28 — the owner relayed consent in chat; reported signed 2026-11-01; on 2026-11-02 the owner said not to pursue the signed copy, so the chat record stands         | ✅     |
| שימי — technician, appears in renderings | The same consent and the same scope                                                                                                                                                                                                         | the same                                                                         | the same record                                                                                                                                                           | ✅     |
| Crew size                                | `trustStats` claims "מאות" גגות with no basis                                                                                                                                                                                               | content.ts `trustStats`                                                          |                                                                                                                                                                           | 🔶     |
| Business hours                           | `lib/site-config.ts:40-44` carries `א'–ה' 08:00–18:00` / `ו' 08:00–13:00` marked 🔶, and they render in the footer as fact                                                                                                                  | site-config.ts + Roster                                                          |                                                                                                                                                                           | 🔶     |
| Winter emergency scope                   | "שירות חירום לנזילות בחורף" is claimed in the footer and across the copy — what does it actually promise?                                                                                                                                   | site-config.ts `hours.emergency`                                                 | **A same-day visit for an active leak in the rainy season.** Owner, in chat, 2026-11-13. Nothing wider: no hours, no response time outside that case, no surcharge stated | ✅     |

## C. Proof & authority — blocks star rich results

`schema.sameAs` is an **empty array**; `siteConfig.social` is three empty strings. There is no link to a
Google Business Profile anywhere on the site. Combined with §A, the site currently has **negative**
social proof: placeholder reviews are worse than none.

| Field                            | Why it's needed                                                                                                                          | Lands in                  | Value                                                                                                                               | Status |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ------ |
| Google Business Profile URL      | The top local-SEO lever; `sameAs`; the source that would make `aggregateRating` legitimate                                               | Roster `schema.sameAs`    |                                                                                                                                     | 🔶     |
| Facebook / Instagram URLs        | `sameAs`; entity corroboration. Before/after roof work is natural Instagram content                                                      | Roster `schema.sameAs`    |                                                                                                                                     | 🔶     |
| Review count + average rating    | `AggregateRating`. **Only ships with a verifiable public source** — an unsourced rating is a Rich Results failure and a policy violation | content.ts `testimonials` |                                                                                                                                     | 🔶     |
| Licence / certification          | Expertise signal; רישיון/תעודה/מוסמך appear **zero times** in the repo                                                                   | content.ts `credentials`  | None confirmed. See the קבלן רשום row                                                                                               | 🔶     |
| Insurance (ביטוח צד ג׳)          | Standard trade trust signal, and the one homeowners ask about for roof work                                                              | content.ts `credentials`  | **Yes.** Owner, in chat, 2026-11-13. Shown as a trust badge; no insurer or policy is named                                          | ✅     |
| Manufacturer / material training | Names the sealing systems actually used — the differentiator the copy gestures at                                                        | content.ts `credentials`  |                                                                                                                                     | 🔶     |
| Trade association / קבלן רשום    | Authority signal specific to construction trades in Israel                                                                               | content.ts `credentials`  | **Not shown.** Ticked as true in chat on 2026-11-13, then, asked for the number the same day: "i dont have one". See the note below | 🔶     |

## D. Commercial terms

The four ranges in `priceRows` (`lib/content.ts`) were assumptions from the brief until
**2026-11-13**, when the owner confirmed all four in chat. The warranty term was decided the same
day: no number. `trustStats` lost its "עד 10 שנים" row on 2026-08-17 and it stays out.

| Field                                        | Why it's needed                                                                              | Lands in                  | Value                                                                                                                                  | Status |
| -------------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| Warranty duration                            | The framework of 2026-11-13 asked for a term in the answer blocks and a "multi-year" badge   | content.ts + `/about/`    | **No number.** Owner, in chat, 2026-11-13                                                                                              | ❌     |
| Warranty scope + exclusions                  | The most-repeated claim on the site has no terms anywhere                                    | content.ts                |                                                                                                                                        | 🔶     |
| איטום ביריעות ביטומניות — real ₪/m²          | The top price question for the head service                                                  | content.ts `priceRows`    | 80–120 ₪ למ״ר. Owner, in chat, 2026-11-13 ("Yes, all four are right")                                                                  | ✅     |
| זיפות גגות — real ₪/m²                       | The same                                                                                     | content.ts `priceRows`    | 40–60 ₪ למ״ר. The same answer                                                                                                          | ✅     |
| סיוד והלבנת גגות — real ₪/m²                 | The same — and see the open note under this table                                            | content.ts `priceRows`    | 14–18 ₪ למ״ר, for **lime whitewash (סיוד)**. Owner, in chat, 2026-11-13 — the range and, in a second answer the same day, what it buys | ✅     |
| איתור נזילות — visit and diagnosis fee       | The price of the first step of every job                                                     | content.ts `priceRows`    | החל מ-250 ₪. The same answer                                                                                                           | ✅     |
| איתור נזילות — is the fee credited?          | "Is it waived if we do the job?" is the #1 pre-purchase question                             | content.ts                |                                                                                                                                        | 🔶     |
| Quote visit — free?                          | The hero promises "הצעת מחיר חינם" one screen above a priced diagnosis visit                 | content.ts                | **Yes, free.** Owner, in chat, 2026-11-13. Leak detection stays a separate, priced service                                             | ✅     |
| Removing old layers — inside the ranges?     | Decides whether a cheap-looking range grows on the roof                                      | content.ts, service-depth | **Yes.** Owner, in chat, 2026-11-13. Stated for tarring and bituminous sheets (the two sealing ranges). Levelling is not covered by it | ✅     |
| Slope correction                             | Three service pages listed slope work as not included                                        | service-depth             | **We do it.** Owner, in chat, 2026-11-13. Its price was not discussed: the site says the scope is set at the visit                     | ✅     |
| Rooftop equipment (heaters, AC units)        | "Who moves the solar heater?" is a standard pre-job question                                 | service-depth             | **We move them.** Owner, in chat, 2026-11-13. Who disconnects plumbing or refrigerant lines, and the price, were not discussed         | ✅     |
| A range for the four services without a row  | איטום גגות as a whole, מרפסות, קירות חיצוניים, מרתפים show how the price is built, no number | content.ts `priceRows`    |                                                                                                                                        | 🔶     |
| Minimum job size / call-out radius surcharge | Sets expectations for the far end of the 50 km radius                                        | content.ts                |                                                                                                                                        | 🔶     |
| What a quote includes / excludes             | AEO answer-block material; the top service-page gap                                          | content.ts `serviceDepth` |                                                                                                                                        | 🔶     |
| Payment methods / terms                      | Conversion friction, especially for ועדי בתים                                                | content.ts                |                                                                                                                                        | 🔶     |

> ✅ **Resolved 2026-11-13 — prices (the owner, in chat).**
>
> - **The answer.** Asked whether the four ranges the site already showed could be treated as
>   גגוליין's real prices, the owner chose "Yes, all four are right". Nothing was changed in the
>   numbers.
> - **Where they land.** `priceRows` is now the single source: each row carries a `slug`, `min`,
>   `max` and unit, and every price on the site is read from it — the price table (`PriceTable`), the
>   five service pages that show a price (the four with a row, and the core service by method), the answer block on `/pricing/`, the first FAQ, the `prices`
>   block in guides, `llms.txt`, and the Offer JSON-LD on `/pricing/` and on the priced service pages
>   (`lib/offer-jsonld.ts`). Inside a sentence a range is written "בין 40 ל-60 ₪ למ״ר"
>   (`pricePhrase`), never "40–60", so it reads the same inside right-to-left text and in a plain
>   string. Every table shows the date the ranges were confirmed (`pricesConfirmedISO`).
> - **What a price may not do.** No price is typed into a page, a guide or `lib/service-depth.ts`.
>   The ranges stay "להתרשמות": the binding price is given in writing after a visit, and the site
>   says so next to every range.
> - **Two things the owner should look at** (found while wiring the prices, not decided):
>   1. ✅ **הלבנת גג at 14–18 ₪ למ״ר — resolved the same day.** The page described an acrylic
>      reflective coating, which public lists put at roughly 50–90 ₪ למ״ר. Asked what the range buys,
>      the owner answered **lime whitewash (סיוד)**. The whitening page now describes סיוד and says
>      the acrylic coating is a different job the range does not cover. One loose end: the approved
>      image `services-roof-whitening-main` has an alt that names "ציפוי אלסטומרי"; the alt of an
>      approved image is changed on the review board, not by hand (CLAUDE.md §14).
>   2. ✅ **"קבלו הצעת מחיר חינם" — resolved the same day.** Asked whether the quote visit is free,
>      given the priced diagnosis visit, the owner answered yes. `/pricing/` now has a FAQ that
>      separates the two (a free visit for a sealing quote; leak detection as its own priced
>      service), and `llms.txt` says the same. Whether the diagnosis fee is credited stays open.

> ✅ **Resolved 2026-11-13 — insurance, registered contractor, same-day winter visit (the owner,
> in chat). "קבלן רשום" was withdrawn later the same day — see the note at the end of this block.** The first answer ticked all three and "None confirmed yet", so nothing was shown. Asked
> again the same day — "Which ones are TRUE for גגוליין today and may be shown as fact?" — the owner
> ticked **ביטוח צד ג׳, קבלן רשום and the same-day winter visit**, and not "None".
>
> - **Where they land.** `trustBadges` (the trust row on 34 pages), the homepage hero strip
>   ("בעונת הגשמים, לנזילה פעילה מגיעים באותו יום"), and `llms.txt`.
> - **Exactly as narrow as confirmed.** Same day = an active leak, in the rainy season. No hour, no
>   "24/7", no response time for any other case, no surcharge. The announcement bar was NOT changed:
>   its wording has its own owner sign-off (CLAUDE.md §13).
> - **Still open.** The insurer is not named and need not be.
>
> 🔶 **"קבלן רשום" came off the site the same day (2026-11-13).** Asked for the registration number
> so it could sit next to the badge, the owner answered "i dont have one". Registration in פנקס
> הקבלנים always carries a number, so "registered, without a number" cannot both be true, and the
> title is a legal status, not a description. Treated as unconfirmed — the rule for a
> self-contradicting answer — and removed from `trustBadges` (the trust row on 34 pages) and from
> `llms.txt`. It returns only with the number; the owner can look it up on the Registrar of
> Contractors' public search.

> **Open questions found by the 2026-11-13 audit — answered by the owner in chat the same day:**
>
> - ✅ Removal of old layers is inside the price ranges ("yes"). The tarring, sheet and
>   roof-sealing price notes, the `/pricing/` factor, the two price answers, a guide and `llms.txt`
>   now say so. **Levelling (יישור המשטח) was not asked** and is still "assessed at the visit".
> - ✅ Rooftop equipment: "us". The roof-sealing and tarring FAQs say we move it and put it back.
>   Not asked, so not stated: who disconnects plumbing or refrigerant lines, whether it is itemised,
>   whether it costs extra. The balcony and wall FAQs still mention an AC technician as advice.
> - ✅ Slope correction: "yes". Slope work came off the "not included" lists of the roof-sealing,
>   tarring and sheet pages, and the roof-sealing FAQ answers it. Not asked: its price.
> - 🔶 A lead marked "נזילה פעילה" in the form: who reads it, and within what hours? Owner: "not
>   sure". The site promises nothing about form response times, and the hero tells an active leak
>   to call.
> - 🔶 "הצעת מחיר כתובה ומפורטת": the site states it as method; confirm every quote is itemised by
>   stage. Not asked yet.

## E. Coverage & location

The manifest carries **no street address** — `schema.address` is `{ addressRegion: "מרכז", addressCountry: "IL" }`.
That is a defensible model for a service-area business, but it has consequences: no `PostalAddress`
completeness, no `geo`, no map, and a Google Business Profile would have to be set up as a
service-area business with a hidden address. Decide deliberately rather than by omission.

| Field                                                      | Why it's needed                                                                                                                                                                                        | Lands in                 | Value                                                                                                         | Status        |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ | ------------------------------------------------------------------------------------------------------------- | ------------- |
| Is there a real business address to publish?               | Drives `PostalAddress`, `geo`, `hasMap`, and the GBP model. Absent from every page today                                                                                                               | Roster `schema.address`  |                                                                                                               | 🔶            |
| If not — confirm service-area-business status              | Determines whether an address should ever be added, and how GBP is configured                                                                                                                          | Roster + `docs/`         |                                                                                                               | 🔶            |
| Are all 23 cities genuinely served at the same terms?      | `lib/site-config.ts:76-100`. Note the distance framing was wrong: רחובות ~22 km and נתניה ~30 km are both well inside the radius. The real constraint is operational commitment per city, not distance | `lib/site-config.ts`     |                                                                                                               | 🔶            |
| Real response time per distance band                       | "מענה מהיר" is claimed sitewide with no number                                                                                                                                                         | content.ts               |                                                                                                               | 🔶            |
| Winter emergency availability — hours, response, surcharge | The strongest seasonal differentiator on the site, entirely unspecified                                                                                                                                | content.ts               | Same-day visit for an active leak in the rainy season (owner, 2026-11-13). Hours and any surcharge: not given | ✅ / 🔶 hours |
| Roof types actually serviced                               | `serviceMeta` claims בטון · מרוצף · רעפים · איסכורית. Confirm all four, incl. work-at-height capability                                                                                                | content.ts `serviceMeta` |                                                                                                               | 🔶            |

## F. Infrastructure — owner-only changes

| Field                                          | Why it's needed                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Lands in           | Value        | Status |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ | ------------ | ------ |
| GA4 measurement ID                             | ✅ **RESOLVED — verified live 2026-09-06.** The property already existed and was already routed: the live container's hostname Lookup Table maps `(^\|\.)gagoline\.co\.il$` -> **`G-22SPQY0188`**, and `gtag/js?id=G-22SPQY0188` returns a real configured payload (519 KB vs 428 KB for a bogus-ID control). This row was never a tracking gap, only a recording gap — it was inferred from `ga4MeasurementId: null` in the roster instead of probed from the container, the same mistake as the AI-crawler row. Now recorded in the roster and synced. **Still open, and different:** the container has NO GA4 event tags and NO click triggers (`__gaawe` × 0, `__cl`/`__lcl` × 0), so `lead_submit` and every `data-cta` click are invisible — page views are the only thing recorded | Roster `analytics` | G-22SPQY0188 | ✅     |
| **Unblock the AI crawlers**                    | ✅ **RESOLVED — re-verified live 2026-08-31.** The served `/robots.txt` now carries the fleet allow list (`OAI-SearchBot`, `ChatGPT-User`, `Claude-User`, `Claude-SearchBot`, `PerplexityBot`, `Perplexity-User`, `GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `CCBot` → `Allow: /`), and a user-agent probe returns **200 to all six agents tested** — so the enforced bot rule that previously answered **403** is gone too, not just the advisory file. Was blocked 2026-08-16; the owner changed the zone. **The AEO/GEO goal is no longer capped.** Re-probe after any Cloudflare change — see [cloudflare-runbook.md](cloudflare-runbook.md) §1                                                                                                                   | Cloudflare         | unblocked    | ✅     |
| CSP — ship it report-only?                     | Five security headers are already served at the edge; **CSP is the only one missing**. It has to be added where the others are set, and observed report-only for a week first — [cloudflare-runbook.md](cloudflare-runbook.md) §2                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Cloudflare         |              | 🔶     |
| `www` → apex redirect?                         | ✅ **RESOLVED — verified live 2026-11-13.** `https://www.gagoline.co.il/` answers **301** to `https://gagoline.co.il/` (it answered 200 with the full site on 2026-08-16); deep paths keep their path. **Still a second public copy:** `https://gagoline.pages.dev/` answers 200 with no `X-Robots-Tag`. `public/_headers` now carries a `noindex` rule for the `pages.dev` hostnames — it takes effect with the next deploy; verify it then ([cloudflare-runbook.md](cloudflare-runbook.md) §3)                                                                                                                                                                                                                                                                                          | Cloudflare         | 301          | ✅     |
| Bing Webmaster Tools + Google Business Profile | **Open, and the two highest-leverage items for AI search (researched 2026-11-13).** Nothing verifies this site in Bing: no `msvalidate` tag, no IndexNow key, no record in the repo or the hub. Bing's index feeds Copilot and, in part, ChatGPT search. A Google Business Profile is the largest single source for Google's AI answers on "service + city" queries; it can be set up as a service-area business with the address hidden (§E). Both are owner actions                                                                                                                                                                                                                                                                                                                     | Bing · Google      |              | 🔶     |
| Web3Forms delivery inbox — confirmed?          | `contact.formAccessKey` is provisioned and the form POSTs to it. Confirm a real submission lands in a monitored inbox                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Roster `contact`   |              | 🔶     |

## G. Live surfaces — the owner's answers, 2026-10-12

The announcement bar, the seasonal card and the homepage updates strip (CLAUDE.md §13) went to the
owner on the fleet wording sign-off page. On **2026-10-12** the owner approved this site's wording
as drafted, with no line changed — wording fingerprint `90bebafded0d`, now the `approved` stamp in
`content/live/_campaigns.mjs` and `content/live/_updates.mjs` — and answered the four questions
below. The last two were asked once, for every fleet site. All four were asked on the sign-off page;
no row in this file was open for them.

| Field                                                                                                              | Why it's needed                                                                                                                                                                                                                                               | Lands in                                                | Value                                                                                                                                                                                                          | Status |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| Wartime line ״פועלים בכפוף להנחיות פיקוד העורף״ — does גגוליין keep working under Home Front Command restrictions? | The line shows on every page, alone, while the fleet status switch says `reduced`. Its wording was confirmed for 3locksmiths on 2026-10-04; whether it is true here is this business's own answer                                                             | `content/live/_campaigns.mjs` → `reduced`               | **Yes — keep the line.** Owner, 2026-10-12                                                                                                                                                                     | ✅     |
| A new item for the updates strip                                                                                   | The strip hides itself 45 days after its newest item: 16/09/2026, so from 23:00 on 30/10/2026 (Israel time), until a newer real item is added                                                                                                                 | `content/live/_updates.mjs`                             | **None — the strip ships as is.** Owner, 2026-10-12                                                                                                                                                            | ✅     |
| Card hours (fleet-wide)                                                                                            | The card may open at any hour except Shabbat, chag, memorial days and fasts — weekday evenings, Friday afternoon and Saturday night included, when the phone may go unanswered; its WhatsApp button still works then. This site's own hours are still 🔶 (§B) | `public/assets/live.js` (kit) — no setting in this repo | **All hours.** Owner, 2026-10-12                                                                                                                                                                               | ✅     |
| GTM trigger for the card (fleet-wide)                                                                              | The card's `surface_view` / `surface_dismiss` count only where a trigger listens, and this repo's rule is a hostname-scoped trigger — [measurement-architecture.md](measurement-architecture.md) §2                                                           | Container `GTM-KWGGH438`                                | **One shared trigger for the whole fleet:** `CE - popup events (3locksmiths)`, its hostname condition widened to every fleet site. Owner, 2026-10-12. The edit itself is a container change, outside this repo | ✅     |

---

## Verified — no action needed

- **Founding year.** `foundedYear: 2014` in the manifest. "מאז 2014" and "מעל עשור" are free to state.
- **Search Console verification.** `analytics.googleSiteVerification` is set and
  `app/layout.tsx:38` emits it. (It is also hardcoded there rather than read from the manifest — a
  code defect, not a facts gap. Backlog §2.7.)
- **GTM container.** `GTM-KWGGH438`, the shared Israeli-fleet container. Assert
  `https://www.googletagmanager.com/gtm.js?id=GTM-KWGGH438` returns **200** whenever an id changes.
- **`mailto:` obfuscation is handled.** Verified live 2026-08-16: the homepage serves a raw
  `mailto:info@gagoline.co.il` with no `/cdn-cgi/l/email-protection` rewrite.
  `components/ui/EmailAddress.tsx` wraps the address in `email_off` / `email_on` markers, which is what
  keeps it intact. Do not "simplify" that component — see commit `ac48484`.
- **Security headers.** Five of the six are injected by the **Cloudflare zone** — HSTS,
  `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`. Nothing needs
  adding to `public/_headers` for these five: measured 2026-09-01, `_headers` **cannot override** a
  zone-injected header, so the entry would be inert. CSP is the one the zone does not set, and because
  of that `public/_headers` can ship it — it now does, report-only (§F above).
- **Deploy path.** **Cloudflare Pages**, project `gagoline`, cut over 2026-08-02. Direct upload via
  `"Israeli services sites/ops/deploy-site.ps1" -Domain gagoline.co.il -DryRun` then `-Confirm` —
  `wrangler pages deploy` plus a Cloudflare API drift check on the Pages/domain binding, which refuses
  on mismatch. Apex and `www` are proxied CNAMEs to `gagoline.pages.dev`. `public/_headers` and
  `public/_redirects` **do** work here. _(Superseded: `deploy/deploy-webdav.ps1` and the cPanel docroot
  were the path before the cutover; the script now refuses to run.)_
