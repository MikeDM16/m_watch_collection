"use client";

import type { CalibreKind, CatalogueGroup } from "@/app/services/movementService";
import { matches, queryWords, toHaystack } from "@/app/services/textMatch";
import { setQueryString, useQueryString } from "@/app/services/useQueryState";
import { clsx } from "clsx";
import { useMemo } from "react";

import CalibreTile from "./CalibreTile";
import MakerIndex, { type MakerIndexItem } from "./MakerIndex";

const KINDS: CalibreKind[] = ["Manual", "Automatic", "Quartz"];

/** "FEF (Fabrique d'Ébauches de Fleurier)" reads as "FEF" in the index. */
const shortMaker = (maker: string) => maker.replace(/\s*\(.*\)\s*$/, "") || maker;

/**
 * The calibres under their makers, with a text filter and type chips: for a
 * watch being hunted, type what is known (a number, a maker, the watch's
 * brand) and the grid narrows to the calibres that fit. Matching is the search
 * palette's (textMatch), so "as 1130", "cortebert" and "tissot" work the same.
 *
 * Filter state lives in the URL (?q=&type=), defaults omitted, as on the brand
 * page: Back from a calibre returns to the same narrowed list.
 */
export default function MovementsCatalogue({ groups }: { groups: CatalogueGroup[] }) {
  const search = useQueryString();
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const text = params.get("q") ?? "";
  const kind = KINDS.find((k) => k.toLowerCase() === params.get("type")) ?? null;

  const searchable = useMemo(
    () =>
      groups.map((g) => ({
        ...g,
        calibres: g.calibres.map((c) => ({ calibre: c, haystack: toHaystack(c.terms) })),
      })),
    [groups],
  );

  const visible = useMemo(() => {
    const words = queryWords(text);
    return searchable
      .map((g) => ({
        ...g,
        calibres: g.calibres
          .filter(
            ({ calibre, haystack }) =>
              (!kind || calibre.kind === kind) && (!words.length || matches(haystack, words)),
          )
          .map(({ calibre }) => calibre),
      }))
      .filter((g) => g.calibres.length > 0);
  }, [searchable, text, kind]);

  const total = groups.reduce((n, g) => n + g.calibres.length, 0);
  const shown = visible.reduce((n, g) => n + g.calibres.length, 0);

  const makers: MakerIndexItem[] = visible.map((g) => ({
    id: g.makerSlug,
    label: shortMaker(g.maker),
    title: g.maker,
    count: g.calibres.length,
  }));

  const write = (key: "q" | "type", value: string | null) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setQueryString(next);
  };

  const clear = () => {
    const next = new URLSearchParams(params);
    next.delete("q");
    next.delete("type");
    setQueryString(next);
  };

  return (
    <>
      <div role="search" className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <label htmlFor="calibre-filter" className="sr-only">
          Filter calibres
        </label>
        <input
          id="calibre-filter"
          type="search"
          value={text}
          onChange={(e) => write("q", e.target.value)}
          placeholder="Calibre, maker or a watch's brand"
          autoComplete="off"
          className="h-9 w-full rounded-full border border-border bg-transparent px-4 text-sm placeholder:text-muted-foreground sm:w-72"
        />
        <div className="flex items-center gap-2" role="group" aria-label="Movement type">
          <span className="series-filter-label shrink-0">Type</span>
          <div className="filter-rail">
            <button
              type="button"
              aria-pressed={!kind}
              onClick={() => write("type", null)}
              className={clsx("series-filter-chip", !kind && "is-active")}
            >
              All
            </button>
            {KINDS.map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={kind === k}
                onClick={() => write("type", kind === k ? null : k.toLowerCase())}
                className={clsx("series-filter-chip", kind === k && "is-active")}
              >
                {k}
              </button>
            ))}
          </div>
        </div>
        <p aria-live="polite" className="num text-xs text-muted-foreground sm:ml-auto">
          {shown === total ? `${total} calibres` : `${shown} of ${total} calibres`}
        </p>
      </div>

      <div className="pb-16 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12">
        <MakerIndex makers={makers} />

        <div>
          {visible.length === 0 ? (
            <div className="border-t border-border py-24 text-center">
              <p className="font-display text-title">No calibre matches</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Try a number alone (&ldquo;1130&rdquo;), a maker, or the watch&rsquo;s brand.
              </p>
              <button
                type="button"
                onClick={clear}
                className="series-filter-chip is-active mt-6 inline-block"
              >
                Clear filters
              </button>
            </div>
          ) : (
            visible.map((g) => (
              <section
                key={g.makerSlug}
                id={g.makerSlug}
                className="scroll-mt-28 border-t border-border pb-12 pt-6"
              >
                <div className="flex flex-wrap items-baseline gap-3">
                  <h2 className="font-display text-title">{g.maker}</h2>
                  <span className="num ml-auto text-sm text-muted-foreground">
                    {g.calibres.length}
                  </span>
                </div>
                {/* Denser than a brand grid: this page is for scanning, and most
                    makers hold one to three calibres. */}
                <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                  {g.calibres.map((c) => (
                    <CalibreTile
                      key={c.slug}
                      slug={c.slug}
                      title={c.title}
                      kind={c.kind}
                      cover={c.cover}
                    />
                  ))}
                </div>
              </section>
            ))
          )}
        </div>
      </div>
    </>
  );
}
