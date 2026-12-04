import { CollectionIndexEntry } from "@/app/data/collectionIndex";
import { routeToCollectionBrandModelPage } from "@/app/services/commonFunctions";
import Link from "next/link";

export function WatchLink({ entry }: { entry: CollectionIndexEntry }) {
  return (
    <Link
      href={routeToCollectionBrandModelPage(entry.brand, entry.legend)}
      className="underline-offset-4 transition-colors hover:text-brand hover:underline"
    >
      {entry.legend}
    </Link>
  );
}

/**
 * A figure and its label, in the site's hairline-grid dialect: the number in
 * tabular mono, the label as a `.lab` micro-caption. Borders live on the tile
 * so a short trailing row leaves no painted gap.
 */
export function StatTile({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: React.ReactNode;
}) {
  return (
    <div className="border-b border-r border-border p-5">
      <div className="num text-2xl font-medium">{value}</div>
      <div className="lab mt-1">{label}</div>
      {sub && <div className="mt-2 text-xs text-muted-foreground">{sub}</div>}
    </div>
  );
}

/**
 * Shared by the admin pages. Rule above, display face, like the site. An `id`
 * makes it an index target; the sales report nests it under a group as an h3,
 * some with a note to its right, like SubHeader's.
 */
export function SectionHeader({
  title,
  id,
  as: Tag = "h2",
  note,
}: {
  title: string;
  id?: string;
  as?: "h2" | "h3";
  note?: string;
}) {
  if (!note)
    return (
      <Tag
        id={id}
        className="mb-4 mt-12 scroll-mt-28 border-t border-border pt-6 font-display text-title font-medium"
      >
        {title}
      </Tag>
    );
  return (
    <div
      id={id}
      className="mb-4 mt-12 flex scroll-mt-28 flex-wrap items-baseline justify-between gap-2 border-t border-border pt-6"
    >
      <Tag className="font-display text-title font-medium">{title}</Tag>
      <p className="text-xs text-muted-foreground">{note}</p>
    </div>
  );
}

/** A sub-section heading inside a section, with an optional note to its right. */
export function SubHeader({ title, note, id }: { title: string; note?: string; id?: string }) {
  return (
    <div
      id={id}
      className="mb-3 mt-10 flex scroll-mt-28 flex-wrap items-baseline justify-between gap-2"
    >
      <h3 className="font-display text-lg font-medium">{title}</h3>
      {note && <p className="text-xs text-muted-foreground">{note}</p>}
    </div>
  );
}

/**
 * One of the sales report's four groups: its number, its name and what its
 * figures follow (the window, today, all time). A full-strength rule, so it
 * reads above the hairline-ruled sections inside it. Its first block sits
 * straight under it, with no heading of its own, so two rules never stack.
 */
export function ReportGroup({
  id,
  n,
  title,
  scope,
  children,
}: {
  id: string;
  n: number;
  title: string;
  scope: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-24 scroll-mt-28 first:mt-0">
      <div className="mb-6 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-foreground pt-5">
        <span className="num text-xs text-muted-foreground">{String(n).padStart(2, "0")}</span>
        <h2 id={`${id}-title`} className="font-display text-display-m font-medium leading-none">
          {title}
        </h2>
        <p className="lab ml-auto">{scope}</p>
      </div>
      {children}
    </section>
  );
}

/** Table shells, so both admin tables and the site's sales table agree. */
export function AdminTable({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm">{children}</table>
    </div>
  );
}

export function Th({ children }: { children: React.ReactNode }) {
  return <th className="lab py-2 pr-4 text-left font-medium">{children}</th>;
}
