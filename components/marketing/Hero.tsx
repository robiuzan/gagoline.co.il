import { Check, Droplets, MessageCircle, Phone } from "lucide-react";
import { siteConfig, telHref, whatsappHref } from "@/lib/site-config";
import { heroContent } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { LeadForm } from "@/components/forms/LeadForm";

/**
 * The homepage hero: text + lead form, no image (owner decision 6, CLAUDE.md §14 — the page's
 * first image is the strip directly under it).
 *
 * Three conversion paths, in the site's priority order: the call button, WhatsApp, the form. Since
 * 2026-11-13 there is also the "active leak" strip under the buttons — a third way to reach the
 * same phone number, for the visitor who is not shopping for a quote but has water coming in. It
 * carries its own `data-cta` so those calls can be told apart from ordinary ones.
 *
 * Every string comes from `heroContent`; what each one may and may not say is documented there.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(60% 60% at 80% 0%, #1F8FD0 0%, transparent 60%), radial-gradient(50% 50% at 0% 100%, #0B2540 0%, transparent 70%)",
        }}
        aria-hidden
      />
      <Container className="relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-sm font-semibold text-accent-300">
            {heroContent.eyebrow}
          </p>
          <h1 className="font-heading text-3xl leading-tight font-extrabold sm:text-4xl lg:text-5xl">
            {heroContent.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/85">{heroContent.lead}</p>

          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {heroContent.points.map((p) => (
              <li
                key={p}
                className="flex items-center gap-2 text-sm font-medium text-white/90"
              >
                <Check className="h-4 w-4 text-accent-400" aria-hidden />
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={telHref} data-cta="hero-call" variant="accent" size="lg">
              <Phone className="h-5 w-5" aria-hidden />
              {heroContent.callLabel} <span dir="ltr">{siteConfig.phone}</span>
            </Button>
            <Button
              href={whatsappHref(heroContent.whatsappMessage)}
              data-cta="hero-whatsapp"
              variant="whatsapp"
              size="lg"
            >
              <MessageCircle className="h-5 w-5" aria-hidden />
              {heroContent.whatsappLabel}
            </Button>
          </div>

          {/*
           * The active-leak strip. Text on the navy hero: white is 13.82:1 and accent-300 is
           * 7.30:1, both measured for the eyebrow above. The link is a full 44-px-tall target.
           */}
          <div className="mt-6 max-w-xl rounded-xl border border-white/20 bg-white/10 p-4">
            <p className="flex items-center gap-2 font-heading text-base font-bold text-white">
              <Droplets className="h-5 w-5 shrink-0 text-accent-300" aria-hidden />
              {heroContent.urgent.title}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-white/85">
              {heroContent.urgent.body}
            </p>
            <a
              href={telHref}
              data-cta="hero-urgent"
              className="mt-1 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-accent-300 underline underline-offset-4 hover:text-white"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {heroContent.urgent.cta}: <span dir="ltr">{siteConfig.phone}</span>
            </a>
          </div>
        </div>

        {/* Lead form card */}
        <div className="rounded-2xl bg-white p-6 text-gray-900 shadow-xl sm:p-8">
          <h2 className="font-heading text-xl font-bold text-primary">
            {heroContent.formTitle}
          </h2>
          <p className="mt-1 text-sm text-gray-600">{heroContent.formIntro}</p>
          <div className="mt-5">
            <LeadForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
