"use client";

import type { MovementKind } from "@/app/data/movementKind";
import { matches, queryWords, toHaystack } from "@/app/services/textMatch";
import { setQueryString, useQueryString } from "@/app/services/useQueryState";
import { useEffect, useMemo, useRef, useState } from "react";

import SortControl, { readSort, writeSort } from "../brandPage/SortControl";
import WatchTile from "../common/WatchTile";
import FilterSelect, { type FilterOption } from "./FilterSelect";

/** One watch, as plain props: everything the tile and the filters need. */
export interface CollectionWatch {
  brand: string;
  legend: string;
  year: number;
  srcImage: string;
  hoverSrc: string | null;
  movementTitle: string;
  kind: MovementKind | null;
  /** The series group ("Seamaster"), or "" when the watch has none. */
  series: string;
  /** A public sale record, or returned to the seller. */
  sold: boolean;
  /** From watchTerms: what search matches on besides the name and calibre. */
  terms: string;
}

const KINDS: MovementKind[] = ["Manual", "Automatic", "Quartz"];

/** Tiles rendered at a time. The prerendered page holds one batch, not 353. */
const BATCH = 48;

/** The watch opened from here, so Back can bring it into view again. */
const RETURN_KEY = "collection:return";

/** The URL keys this page writes; Clear removes all but the sort. */
const FILTER_KEYS = ["brand", "series", "type", "from", "to", "sold", "q"] as const;

const decadeOf = (year: number) => `${Math.floor(year / 10) * 10}s`;

/** A facet left out when counting its own options, so each counts against the rest. */
type Facet = "brand" | "series" | "kind" | "years" | "sold";

function countBy<T>(items: T[], key: (item: T) => string): Map<string, number> {
  const counts = new Map<string, number>();
  for (const item of items) counts.set(key(item), (counts.get(key(item)) ?? 0) + 1);
  return counts;
}

/**
 * Every watch, across brands, filtered from a column of dropdowns as /movements
 * is indexed from one: Brand, then Series once a brand has them, Movement,
 * Years from and to, Show available, and a search box last for what dropdowns can't
 * say (a reference, a calibre). Each dropdown offers only what exists under the
 * other filters, with counts; the current choice always stays listed.
 *
 * Filter state lives in the URL, defaults omitted, as on a brand page. Tiles
 * render a batch at a time, more as the end of the grid nears, and coming back
 * from a watch renders enough to reach it and scrolls it into view.
 */
export default function CollectionBrowser({ watches }: { watches: CollectionWatch[] }) {
  const search = useQueryString();
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const brand = params.get("brand");
  const series = brand ? params.get("series") : null;
  const kind = KINDS.find((k) => k.toLowerCase() === params.get("type")) ?? null;
  const from = params.get("from");
  const to = params.get("to");
  const hideSold = params.get("sold") === "hide";
  const text = params.get("q") ?? "";
  const sort = readSort(params);

  const searchable = useMemo(
    () => watches.map((w) => ({ w, haystack: toHaystack(w.legend, w.movementTitle, w.terms) })),
    [watches],
  );

  // The watches passing every filter but `skip`. Brand takes Series with it,
  // since a series belongs to a brand.
  const passing = useMemo(() => {
    const words = queryWords(text);
    return (skip?: Facet) =>
      searchable
        .filter(({ w, haystack }) => {
          const decade = decadeOf(w.year);
          return (
            (skip === "brand" || !brand || w.brand === brand) &&
            (skip === "brand" || skip === "series" || !series || w.series === series) &&
            (skip === "kind" || !kind || w.kind === kind) &&
            (skip === "years" || ((!from || decade >= from) && (!to || decade <= to))) &&
            (skip === "sold" || !hideSold || !w.sold) &&
            (!words.length || matches(haystack, words))
          );
        })
        .map(({ w }) => w);
  }, [searchable, text, brand, series, kind, from, to, hideSold]);

  const visible = useMemo(() => {
    const out = passing();
    if (sort === "year-desc") out.sort((a, b) => b.year - a.year);
    if (sort === "year-asc") out.sort((a, b) => a.year - b.year);
    if (sort === "az")
      out.sort((a, b) => `${a.brand} ${a.legend}`.localeCompare(`${b.brand} ${b.legend}`));
    return out;
  }, [passing, sort]);

  // Each dropdown's options: what exists under the other filters, with counts.
  // The current choice stays listed even at zero, so no state is ever hidden.
  const facets = useMemo(() => {
    const options = (
      counts: Map<string, number>,
      order: string[],
      current: string | null,
      label: (value: string) => string = (v) => v,
    ): FilterOption[] =>
      order
        .filter((v) => (counts.get(v) ?? 0) > 0 || v === current)
        .map((v) => ({ value: v, label: label(v), count: counts.get(v) ?? 0 }));

    const allBrands = [...new Set(watches.map((w) => w.brand))].sort((a, b) =>
      a.localeCompare(b, "en", { sensitivity: "base" }),
    );
    const brandSeries = brand
      ? [
          ...new Set(watches.filter((w) => w.brand === brand && w.series).map((w) => w.series)),
        ].sort()
      : [];
    const allDecades = [...new Set(watches.map((w) => decadeOf(w.year)))].sort();
    const yearCounts = countBy(passing("years"), (w) => decadeOf(w.year));

    return {
      brands: options(
        countBy(passing("brand"), (w) => w.brand),
        allBrands,
        brand,
      ),
      // Only for a brand with two series or more, as on the brand page.
      series:
        brandSeries.length > 1
          ? options(
              countBy(passing("series"), (w) => w.series),
              brandSeries,
              series,
            )
          : null,
      kinds: options(
        countBy(passing("kind"), (w) => w.kind ?? ""),
        KINDS,
        kind,
      ).map((o) => ({ ...o, value: o.value.toLowerCase() })),
      from: options(
        yearCounts,
        allDecades.filter((d) => !to || d <= to),
        from,
      ),
      to: options(
        yearCounts,
        allDecades.filter((d) => !from || d >= from),
        to,
      ),
      available: passing("sold").filter((w) => !w.sold).length,
    };
  }, [watches, passing, brand, series, kind, from, to]);

  // How many tiles are rendered, for this exact filter state: any change to the
  // URL starts again from one batch, with no effect needed to reset it.
  const [page, setPage] = useState({ search, count: BATCH });
  const shown = page.search === search ? page.count : BATCH;
  const showMore = () => setPage({ search, count: shown + BATCH });

  // More tiles as the end of the grid comes within a screen or so.
  const sentinel = useRef<HTMLDivElement>(null);
  const hasMore = shown < visible.length;
  useEffect(() => {
    const el = sentinel.current;
    if (!el || !hasMore) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setPage({ search, count: shown + BATCH });
      },
      { rootMargin: "800px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, search, shown]);

  // Back from a watch: render up to it and bring it into view. Waits until the
  // URL's own filters are applied (the prerender hydrates with none), and only
  // for the same filters it was opened from.
  useEffect(() => {
    if (search !== window.location.search) return;
    // Read on the next frame, not here: a cancelled run (strict mode runs
    // effects twice in dev) must not have used up the saved watch.
    const frame = requestAnimationFrame(() => {
      const raw = sessionStorage.getItem(RETURN_KEY);
      if (!raw) return;
      sessionStorage.removeItem(RETURN_KEY);
      const saved = JSON.parse(raw) as { legend: string; search: string };
      if (saved.search !== search) return;
      const index = visible.findIndex((w) => w.legend === saved.legend);
      if (index < 0) return;
      // Render up to the watch, then scroll to it once that render has painted.
      if (index >= shown) setPage({ search, count: Math.ceil((index + 1) / BATCH) * BATCH });
      requestAnimationFrame(() =>
        requestAnimationFrame(() =>
          document
            .querySelector(`[data-legend="${CSS.escape(saved.legend)}"]`)
            ?.scrollIntoView({ block: "center" }),
        ),
      );
    });
    return () => cancelAnimationFrame(frame);
    // Once per arrival, on the first render with the real filters.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const remember = (legend: string) =>
    sessionStorage.setItem(RETURN_KEY, JSON.stringify({ legend, search: window.location.search }));

  /** Sets (or, with null, removes) URL keys in one write. */
  const write = (changes: Partial<Record<(typeof FILTER_KEYS)[number], string | null>>) => {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    setQueryString(next);
  };

  const clearAll = () => write(Object.fromEntries(FILTER_KEYS.map((k) => [k, null])));

  // The active filters, as removable chips over the results.
  const active: { key: string; label: string; clear: () => void }[] = [
    brand && { key: "brand", label: brand, clear: () => write({ brand: null, series: null }) },
    series && { key: "series", label: series, clear: () => write({ series: null }) },
    kind && { key: "type", label: kind, clear: () => write({ type: null }) },
    (from || to) && {
      key: "years",
      label:
        from && to ? (from === to ? from : `${from}–${to}`) : from ? `From ${from}` : `To ${to}`,
      clear: () => write({ from: null, to: null }),
    },
    hideSold && { key: "sold", label: "Available", clear: () => write({ sold: null }) },
    text.trim() && { key: "q", label: `“${text.trim()}”`, clear: () => write({ q: null }) },
  ].filter((a): a is { key: string; label: string; clear: () => void } => Boolean(a));

  const count =
    visible.length === watches.length
      ? `${watches.length} watches`
      : `${visible.length} of ${watches.length} watches`;

  // Below lg the dropdowns and Show available fold behind one button, so a phone
  // opens on the search box and the grid; the button counts what they hold.
  const [filtersOpen, setFiltersOpen] = useState(false);
  const folded = active.filter((a) => a.key !== "q").length;

  return (
    <div className="pb-16 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12">
      {/* The filters: a sticky column from lg up, scrolling on its own if
          taller than the screen; a compact block above the grid below lg,
          with the dropdowns behind the Filters button. */}
      <aside
        aria-label="Filters"
        className="border-b border-border pb-6 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:self-start lg:overflow-y-auto lg:border-b-0 lg:pb-0 lg:pr-1"
      >
        <div className="flex items-baseline justify-between gap-3">
          <p aria-live="polite" className="num text-xs text-muted-foreground">
            {count}
          </p>
          <div className="flex items-baseline gap-4">
            {active.length > 0 && (
              <button
                type="button"
                onClick={clearAll}
                className="lab text-brand underline-offset-4 hover:underline"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={() => setFiltersOpen((open) => !open)}
              aria-expanded={filtersOpen}
              aria-controls="collection-filters"
              className={`series-filter-chip lg:hidden ${folded ? "is-active" : ""}`}
            >
              Filters{folded ? ` (${folded})` : ""}
            </button>
          </div>
        </div>

        <div id="collection-filters" className={filtersOpen ? undefined : "hidden lg:block"}>
          <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-4 lg:grid-cols-1">
            <FilterSelect
              id="filter-brand"
              label="Brand"
              value={brand}
              allLabel="All brands"
              options={facets.brands}
              onChange={(v) => write({ brand: v, series: null })}
            />
            {facets.series && (
              <FilterSelect
                id="filter-series"
                label="Series"
                value={series}
                allLabel="All series"
                options={facets.series}
                onChange={(v) => write({ series: v })}
              />
            )}
            <FilterSelect
              id="filter-type"
              label="Movement"
              value={kind ? kind.toLowerCase() : null}
              allLabel="Any"
              options={facets.kinds}
              onChange={(v) => write({ type: v })}
            />
            {/* Side by side on a phone, stacked in the column: half of 15rem
              cut "1940s (27)" short. */}
            <div className="col-span-2 grid grid-cols-2 gap-x-3 gap-y-4 lg:col-span-1 lg:grid-cols-1">
              <FilterSelect
                id="filter-from"
                label="From"
                value={from}
                allLabel="Any"
                options={facets.from}
                onChange={(v) => write({ from: v })}
              />
              <FilterSelect
                id="filter-to"
                label="To"
                value={to}
                allLabel="Any"
                options={facets.to}
                onChange={(v) => write({ to: v })}
              />
            </div>
          </div>

          <label className="mt-5 flex cursor-pointer items-center gap-2.5 text-sm">
            <input
              type="checkbox"
              checked={hideSold}
              onChange={(e) => write({ sold: e.target.checked ? "hide" : null })}
              className="size-4 accent-[hsl(var(--brand))]"
            />
            Show available{" "}
            <span className="num text-xs text-muted-foreground">({facets.available})</span>
          </label>
        </div>

        <div className="mt-5">
          <label htmlFor="collection-filter" className="lab mb-1.5 block">
            Search within
          </label>
          <input
            id="collection-filter"
            type="search"
            value={text}
            onChange={(e) => write({ q: e.target.value })}
            placeholder="Reference, calibre, model"
            autoComplete="off"
            className="h-9 w-full rounded-full border border-border bg-transparent px-4 text-sm placeholder:text-muted-foreground"
          />
        </div>
      </aside>

      <div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 pt-6 lg:pt-0">
          {active.length > 0 && (
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0" aria-label="Active filters">
              {active.map((a) => (
                <li key={a.key}>
                  <button
                    type="button"
                    onClick={a.clear}
                    aria-label={`Remove filter: ${a.label}`}
                    className="series-filter-chip is-active"
                  >
                    {a.label} <span aria-hidden>×</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          <SortControl sort={sort} onChange={(value) => setQueryString(writeSort(params, value))} />
        </div>

        {visible.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-display text-title">Nothing matches these filters</p>
            <p className="mt-2 text-sm text-muted-foreground">
              The collection has {watches.length} watches.
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="series-filter-chip is-active mt-6 inline-block"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 py-8 sm:grid-cols-3 xl:grid-cols-4">
              {visible.slice(0, shown).map((w, i) => (
                <div
                  key={w.legend}
                  data-legend={w.legend}
                  onClickCapture={() => remember(w.legend)}
                >
                  <WatchTile
                    brand={w.brand}
                    legend={w.legend}
                    year={w.year}
                    srcImage={w.srcImage}
                    hoverSrc={w.hoverSrc}
                    movement={w.movementTitle || undefined}
                    sold={w.sold}
                    priority={i < 4}
                    showBrand
                  />
                </div>
              ))}
            </div>

            {hasMore && (
              <div ref={sentinel} className="text-center">
                <button type="button" onClick={showMore} className="series-filter-chip">
                  Show more ({visible.length - shown} left)
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
