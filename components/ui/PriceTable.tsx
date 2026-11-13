import { priceTableContent, pricesConfirmedISO, type PriceRow } from "@/lib/content";

/** dd/mm/yyyy — the Israeli format (CLAUDE.md §6). */
function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

/**
 * The price table — the one place a range is laid out as a table, wherever it appears: the
 * homepage and /pricing/ (through `PricingTeaser`), a service page (its own rows only) and a guide
 * (the `prices` block).
 *
 * It takes ROWS, never numbers: every caller passes rows of `priceRows` from lib/content.ts, so a
 * price cannot be typed into a page and drift from the table (docs/content-standards.md §8).
 *
 * THE CELL IS BUILT FROM `min` / `max`, and only the numbers are an LTR island. "80–120" is two
 * numbers joined by a dash, and inside right-to-left text the bidi algorithm lays them out as
 * "120–80"; isolating just the pair keeps it "80–120" while the shekel sign and "למ״ר" follow it
 * in normal Hebrew order. The whole cell used to be `dir="ltr"`, which put the Hebrew unit on the
 * wrong side of the number and pushed "החל מ-" to the left edge.
 */
export function PriceTable({
  rows,
  className,
}: {
  rows: readonly PriceRow[];
  className?: string;
}) {
  if (rows.length === 0) return null;
  return (
    <div className={className}>
      <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-sm">
        <table className="w-full text-start">
          <caption className="sr-only">{priceTableContent.caption}</caption>
          <thead className="bg-gray-50 text-sm text-gray-600">
            <tr>
              <th scope="col" className="px-5 py-3 text-start font-medium">
                {priceTableContent.serviceHead}
              </th>
              <th scope="col" className="px-5 py-3 text-start font-medium">
                {priceTableContent.rangeHead}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {rows.map((row) => (
              <tr key={row.slug}>
                <td className="px-5 py-4 font-medium text-gray-800">{row.service}</td>
                <td className="px-5 py-4 text-gray-700">
                  {row.max === null && priceTableContent.fromPrefix}
                  <span dir="ltr" className="ltr">
                    {row.max === null ? row.min : `${row.min}–${row.max}`}
                  </span>{" "}
                  {priceTableContent.currency}
                  {row.per === "sqm" && ` ${priceTableContent.perSqm}`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-gray-600">
        {priceTableContent.updatedLabel}{" "}
        <time dateTime={pricesConfirmedISO}>{formatDate(pricesConfirmedISO)}</time>
      </p>
    </div>
  );
}
