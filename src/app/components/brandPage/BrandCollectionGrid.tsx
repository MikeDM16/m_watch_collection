"use client";

import type { CollectionIndexEntry } from "@/app/data/collectionIndex";
import { setQueryString, useQueryString } from "@/app/services/useQueryState";
import { clsx } from "clsx";
import { useMemo } from "react";

import WatchTile from "../common/WatchTile";
import SortControl, { readSort, writeSort } from "./SortControl";

export interface CardData {
  entry: CollectionIndexEntry;
  group: string;
  label: string;
}

const isSold = (e: CollectionIndexEntry) => e.saleReport !== null || e.returned || e.sold;

function readList(params: URLSearchParams, key: string): string[] {
  const raw = params.get(key);
  return raw ? raw.split(",").filter(Boolean) : [];
}

/**
 * A shorter rendering of a series name, for the phone rails only. The URL, the
 * data files, the model pages and the desktop chips all keep the full name.
 *
 * Three passes, each aimed at a real label in the collection:
 *   - a parenthesised year range becomes two apostrophe'd years, so Tag Heuer's
 *     "Formula-1 (Second Generation 2000-2008)" reads "Formula-1 '00-'08";
 *   - a long parenthetical with no year in it goes ("S/EL (Sports and
 *     Elegance)"), while a short one stays, because "(Vintage)" is the whole
 *     distinction between two Omega series;
 *   - "Collection" and "Series" carry nothing a chip needs.
 */
function shortSeriesLabel(label: string): string {
  return label
    .replace(/\s*\(([^()]*)\)/g, (whole, inner: string) => {
      const years = inner.match(/\d{2}(\d{2})\s*[-–]\s*\d{2}(\d{2})/);
      if (years) return ` '${years[1]}-'${years[2]}`;
      return inner.length > 12 ? "" : whole;
    })
    .replace(/\s+(?:Collection|Series)\b/g, "")
    .trim();
}

/** The chip's text: short below the md breakpoint, full from there up. */
function ChipLabel({ full, short }: { full: string; short: string }) {
  if (short === full) return <>{full}</>;
  return (
    <>
      <span className="md:hidden">{short}</span>
      <span className="hidden md:inline">{full}</span>
    </>
  );
}

/**
 * The brand grid, its series filter (preserved), plus sort.
 *
 * Every control hides when it has fewer than two distinct values, so 59 of the
 * 90 brands get a clean page with no filter furniture at all. Sort is the one
 * that can appear alone: it keys off the model count, not the series count.
 *
 * The bar is bounded to two rows on a phone regardless of brand size. Only
 * three brands make that a problem at all -- Tissot has 20 series, Tag Heuer 12
 * and Omega 11 -- but the bar is sticky, so a wrapped chip set does not scroll
 * away, it covers the grid. Each facet is a single scrolling rail instead, and
 * sort collapses to a native picker. See .filter-rail in globals.css.
 *
 * The grid is CSS Grid rather than the old flexbox percentage math. Incomplete
 * final rows now left-align, which is the correct reading order for a contact
 * sheet and a deliberate reversal of Fix 4 in the migration notes.
 *
 * Filter state lives in the URL, with defaults omitted so an unfiltered page
 * stays on the bare canonical URL. See useQueryState for the mechanism.
 */
export default function BrandCollectionGrid({
  brand,
  cards,
  groups,
}: {
  brand: string;
  cards: CardData[];
  groups: string[];
}) {
  const search = useQueryString();
  const params = useMemo(() => new URLSearchParams(search), [search]);

  // Read straight from the URL rather than mirroring it into state, so Back
  // needs no reconciliation.
  const selected = useMemo(
    () => readList(params, "series").filter((g) => groups.includes(g)),
    [params, groups],
  );
  const sort = useMemo(() => readSort(params), [params]);

  // A shortening that reads the same as another chip is no shortening at all:
  // Omega runs "Seamaster" and "Seamaster (Vintage)" side by side, so both keep
  // their full names while "Genève Collection" still loses its second word.
  const shortLabels = useMemo(() => {
    const short = new Map<string, string>();
    const counts = new Map<string, number>();
    for (const g of groups) {
      const s = shortSeriesLabel(g) || g;
      short.set(g, s);
      counts.set(s, (counts.get(s) ?? 0) + 1);
    }
    for (const [g, s] of short) if ((counts.get(s) ?? 0) > 1) short.set(g, g);
    return short;
  }, [groups]);

  // "Sold" means a public sale record, a watch returned to the seller, or one
  // flagged sold with no record (a private sale, a trade, a gift). The filter
  // only ever hides what is known to be gone; it never claims the rest is kept.
  const hideSold = params.get("sold") === "hide";
  const soldCount = useMemo(() => cards.filter((c) => isSold(c.entry)).length, [cards]);

  const showSeries = groups.length > 1;
  const showSort = cards.length > 2;
  const showSold = soldCount > 0 && soldCount < cards.length;
  const showBar = showSeries || showSort || showSold;

  const visible = useMemo(() => {
    let out = cards;
    if (selected.length) out = out.filter((c) => selected.includes(c.group));
    if (hideSold) out = out.filter((c) => !isSold(c.entry));

    const sorted = [...out];
    if (sort === "year-desc") sorted.sort((a, b) => b.entry.year - a.entry.year);
    if (sort === "year-asc") sorted.sort((a, b) => a.entry.year - b.entry.year);
    if (sort === "az") sorted.sort((a, b) => a.entry.legend.localeCompare(b.entry.legend));
    return sorted;
  }, [cards, selected, sort, hideSold]);

  const writeSeries = (values: string[]) => {
    const next = new URLSearchParams(params);
    if (values.length) next.set("series", values.join(","));
    else next.delete("series");
    setQueryString(next);
  };

  const toggle = (value: string) => {
    const next = selected.includes(value)
      ? selected.filter((v) => v !== value)
      : [...selected, value];
    // Selecting every series individually is the same as "All".
    writeSeries(next.length === groups.length ? [] : next);
  };

  const toggleSold = () => {
    const next = new URLSearchParams(params);
    if (hideSold) next.delete("sold");
    else next.set("sold", "hide");
    setQueryString(next);
  };

  const reset = () => {
    const next = new URLSearchParams(params);
    next.delete("series");
    next.delete("sold");
    setQueryString(next);
  };

  return (
    <div>
      {showBar && (
        // Solid, not see-through and blurred: the photos scrolling under it
        // smeared through the chips, and Firefox repaints a backdrop-filter on
        // every scroll frame.
        <div className="sticky top-16 z-30 -mx-[clamp(1rem,4vw,3.5rem)] border-b border-border bg-background px-[clamp(1rem,4vw,3.5rem)] py-3">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {/* Series takes the whole first row on a phone so its rail gets the
                full width to scroll in; from md up it sits inline again. */}
            {showSeries && (
              <div className="flex w-full items-center gap-2 md:w-auto">
                <span className="series-filter-label shrink-0">Series</span>
                <div className="filter-rail">
                  <button
                    type="button"
                    aria-pressed={!selected.length}
                    onClick={() => writeSeries([])}
                    className={clsx("series-filter-chip", !selected.length && "is-active")}
                  >
                    All
                  </button>
                  {groups.map((g) => (
                    <button
                      key={g}
                      type="button"
                      aria-pressed={selected.includes(g)}
                      onClick={() => toggle(g)}
                      className={clsx("series-filter-chip", selected.includes(g) && "is-active")}
                    >
                      <ChipLabel full={g} short={shortLabels.get(g) ?? g} />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {showSold && (
              <button
                type="button"
                aria-pressed={hideSold}
                onClick={toggleSold}
                className={clsx("series-filter-chip shrink-0", hideSold && "is-active")}
              >
                Hide sold ({soldCount})
              </button>
            )}

            {showSort && (
              <SortControl
                sort={sort}
                onChange={(value) => setQueryString(writeSort(params, value))}
              />
            )}
          </div>
        </div>
      )}

      {visible.length === 0 ? (
        <div className="py-24 text-center">
          <p className="font-display text-title">Nothing matches these filters</p>
          <p className="mt-2 text-sm text-muted-foreground">
            {brand} has {cards.length} {cards.length === 1 ? "model" : "models"} in the collection.
          </p>
          <button
            type="button"
            onClick={reset}
            className="series-filter-chip is-active mt-6 inline-block"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 py-10 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5">
          {/* No Reveal fade here: on a long grid (Tissot's 86) fast scrolling,
              and coming back from a watch, showed blank cells for up to a
              second. The plate image still fades in as it loads. */}
          {visible.map(({ entry, group, label }, idx) => (
            <WatchTile
              key={`${entry.legend}-${idx}`}
              brand={brand}
              legend={entry.legend}
              year={entry.year}
              srcImage={entry.srcImage}
              hoverSrc={entry.hoverSrc}
              group={group || undefined}
              label={label || undefined}
              movement={entry.movementTitle || undefined}
              sold={isSold(entry)}
              priority={idx < 4}
            />
          ))}
        </div>
      )}
    </div>
  );
}
