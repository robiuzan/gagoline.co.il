import {
  BadgeCheck,
  CalendarCheck,
  Clock,
  FileCheck,
  Search,
  ShieldCheck,
} from "lucide-react";
import { entityLine, trustBadges, type BadgeIcon } from "@/lib/content";
import { Container } from "@/components/ui/Container";

const icons: Record<BadgeIcon, typeof Search> = {
  CalendarCheck,
  BadgeCheck,
  ShieldCheck,
  FileCheck,
  Search,
  Clock,
};

/**
 * The entity line and the trust row under the page header of a core commercial page.
 *
 * Rendered through `PageHeader`'s `trust` prop, so a page opts in with one word and the row always
 * sits in the same place: directly under the H1 band, above the answer block. What it may say, and
 * where each badge is confirmed, is on `trustBadges` in lib/content.ts — this component only lays
 * the row out.
 *
 * A list, not a row of images: every badge is text an assistant can read, and none of them can be
 * mistaken for a certificate (CLAUDE.md §2 rule 1 forbids one inside an image).
 *
 * On a phone the badges wrap as one compact line of small text instead of a two-column grid: the
 * grid made the row ~127 px tall and pushed the end of the answer block below the first screen
 * (measured 2026-11-13).
 */
export function TrustBadges() {
  return (
    <div className="border-b border-gray-100 bg-white">
      <Container className="flex flex-col gap-2 py-3 sm:py-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
        <p className="font-heading text-sm font-bold text-primary lg:shrink-0">
          {entityLine}
        </p>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 sm:gap-x-5 sm:gap-y-1.5">
          {trustBadges.map((badge) => {
            const Icon = icons[badge.icon];
            return (
              <li
                key={badge.label}
                className="flex items-center gap-1.5 text-xs font-medium text-gray-700 sm:text-sm"
              >
                <Icon className="h-4 w-4 shrink-0 text-accent-700" aria-hidden />
                {badge.label}
              </li>
            );
          })}
        </ul>
      </Container>
    </div>
  );
}
