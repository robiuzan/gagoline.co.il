import { Calculator } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { PriceTable } from "@/components/ui/PriceTable";
import { priceRows } from "@/lib/content";

export function PricingTeaser() {
  return (
    <Section id="pricing" tone="white">
      <SectionHeading
        eyebrow="מחירון"
        title="מחיר שקוף, בלי הפתעות"
        subtitle="טווחי מחיר להתרשמות בלבד. המחיר הסופי נקבע אחרי ביקור ואבחון בשטח."
      />

      <PriceTable rows={priceRows} className="mx-auto mt-10 max-w-2xl" />

      <div className="mt-8 flex justify-center">
        <Button href="/contact/" data-cta="pricing-quote" variant="accent" size="lg">
          <Calculator className="h-5 w-5" aria-hidden />
          קבלו הצעת מחיר מדויקת
        </Button>
      </div>
    </Section>
  );
}
