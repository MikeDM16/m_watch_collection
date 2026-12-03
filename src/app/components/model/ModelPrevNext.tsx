import ArrowKeyNav from "@/app/components/common/ArrowKeyNav";
import type { CollectionIndexEntry } from "@/app/data/collectionIndex";
import { routeToCollectionBrandModelPage } from "@/app/services/commonFunctions";
import Link from "next/link";

function Neighbour({
  entry,
  label,
  alignEnd,
}: {
  entry: CollectionIndexEntry;
  label: string;
  alignEnd?: boolean;
}) {
  return (
    <Link
      href={routeToCollectionBrandModelPage(entry.brand, entry.legend)}
      className={`group flex max-w-[45%] flex-col gap-1.5 no-underline ${alignEnd ? "items-end text-right" : ""}`}
    >
      {/* The arrow on the outer edge: "← Older · 1993", "1998 · Newer →". */}
      <span className="lab">
        {alignEnd ? `${entry.year} · ${label}` : `${label} · ${entry.year}`}
      </span>
      <span className="font-display text-xl font-medium tracking-tight transition-colors group-hover:text-brand">
        {entry.legend}
      </span>
    </Link>
  );
}

/**
 * The brand's next older and newer watches, in the brand page's order (year,
 * newest first), so the collection reads on one watch at a time. The ← and →
 * keys follow the same two links, laid out as JournalPrevNext's.
 */
export default function ModelPrevNext({
  older,
  newer,
  brand,
}: {
  older?: CollectionIndexEntry;
  newer?: CollectionIndexEntry;
  brand: string;
}) {
  if (!older && !newer) return null;
  const href = (e?: CollectionIndexEntry) =>
    e ? routeToCollectionBrandModelPage(e.brand, e.legend) : undefined;

  return (
    <nav
      aria-label={`Older and newer ${brand} watches`}
      className="mt-16 flex flex-wrap justify-between gap-6 border-t border-border pt-6"
    >
      {older ? <Neighbour entry={older} label="← Older" /> : <span />}
      {newer && <Neighbour entry={newer} label="Newer →" alignEnd />}
      <ArrowKeyNav left={href(older)} right={href(newer)} />
    </nav>
  );
}
