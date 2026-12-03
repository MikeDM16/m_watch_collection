"use client";

import {
  getExternalResource,
  getImgURLForSizeType,
  routeToCollection,
  routeToCollectionBrandModelPage,
  SizeType,
} from "@/app/services/commonFunctions";
import { matches, queryWords, score, toHaystack } from "@/app/services/textMatch";
import { useFocusTrap } from "@/app/services/useFocusTrap";
import { Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

import PlateImage from "../common/PlateImage";

export interface SearchEntry {
  brand: string;
  legend: string;
  year: number;
  srcImage: string;
  movementTitle?: string;
  /** Set on a brand, a Journal entry or a calibre; a watch has none of these. */
  kind?: "brand" | "journal" | "movement";
  href?: string;
  /**
   * Extra text the entry is matched on: a watch's brand, year, decade, type and
   * series; a Journal entry's place and kind; a calibre's maker and reference.
   */
  terms?: string;
}

/**
 * Brands, then calibres, listed ahead of the watches: "omega" leads with the
 * Omega page and "1130" with the calibre's, not with a dozen watches.
 */
const MAX_BRANDS = 3;
const MAX_CALIBRES = 5;

const KIND_LABEL = { brand: "Brand", journal: "Journal", movement: "Calibre" } as const;

function hrefFor(entry: SearchEntry): string {
  return entry.href ?? routeToCollectionBrandModelPage(entry.brand, entry.legend);
}

const MAX_RESULTS = 40;

/**
 * Search, promoted out of the middle of the home page into the header so it
 * exists on brand and model pages too.
 *
 * The index is still fetched lazily from /api/search-index on first open, which
 * is the behaviour that kept 186KB out of the home document.
 */
export default function SearchPalette() {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<Record<string, SearchEntry> | null>(null);
  const [loading, setLoading] = useState(false);
  // The index failed to load (offline, or a bad response): say so, rather than
  // "Nothing matches" for every query.
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const router = useRouter();

  // Tab stays inside the dialog, and closing it returns focus to the search button.
  useFocusTrap(open, dialogRef, triggerRef);

  const load = useCallback(async () => {
    if (data || loading) return;
    setLoading(true);
    setFailed(false);
    try {
      const res = await fetch("/api/search-index");
      if (!res.ok) throw new Error(`search index: ${res.status}`);
      setData(await res.json());
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }, [data, loading]);

  // Opening is always something the user did, so the index is fetched from the
  // event that caused it rather than from an effect watching `open`.
  const openPalette = useCallback(() => {
    setOpen(true);
    void load();
  }, [load]);

  // Cmd/Ctrl-K and "/" open it from anywhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target as HTMLElement)?.tagName ?? "");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        openPalette();
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openPalette]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      document.body.style.overflow = "";
      window.clearTimeout(t);
    };
  }, [open]);

  // Each entry's searchable text, normalised once per load rather than per keystroke.
  const searchable = useMemo(
    () =>
      Object.entries(data ?? {}).map(([key, entry]) => ({
        key,
        entry,
        haystack: toHaystack(entry.legend, entry.movementTitle, entry.terms),
      })),
    [data],
  );

  const { results, watchHits } = useMemo((): {
    results: [string, SearchEntry][];
    watchHits: number;
  } => {
    const words = queryWords(query);
    if (!words.length) return { results: [], watchHits: 0 };
    // Every word must start a word of the entry, in any order ("omega 565",
    // "as 1130"); the best name matches rank first, stable otherwise.
    const hits = searchable
      .filter((s) => matches(s.haystack, words))
      .map((s) => ({ ...s, points: score(s.entry.legend, s.haystack, words) }))
      .sort((a, b) => b.points - a.points);
    // A few brands and calibres first: "1130" matches a dozen watches by their
    // movement, and the one calibre page would otherwise sit below all of them.
    const brands = hits.filter((h) => h.entry.kind === "brand").slice(0, MAX_BRANDS);
    const calibres = hits.filter((h) => h.entry.kind === "movement").slice(0, MAX_CALIBRES);
    const rest = hits.filter((h) => h.entry.kind !== "brand" && h.entry.kind !== "movement");
    return {
      results: [...brands, ...calibres, ...rest].slice(0, MAX_RESULTS).map((h) => [h.key, h.entry]),
      // Every watch that matched, for "See all N" when the list is cut.
      watchHits: hits.filter((h) => !h.entry.kind).length,
    };
  }, [searchable, query]);
  const shownWatches = results.filter(([, entry]) => !entry.kind).length;

  // Keyboard navigation. The palette opens on a keystroke, so reaching for the
  // mouse to pick a result is the wrong shape; arrows and Enter keep the whole
  // interaction on the keyboard.
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  // A new query means a new result set, so the highlight goes back to the top.
  const [lastQuery, setLastQuery] = useState(query);
  if (query !== lastQuery) {
    setLastQuery(query);
    setActive(0);
  }

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!results.length) return;

    const move = (next: number) => {
      e.preventDefault();
      const clamped = (next + results.length) % results.length;
      setActive(clamped);
      listRef.current?.querySelectorAll("li")[clamped]?.scrollIntoView({ block: "nearest" });
    };

    if (e.key === "ArrowDown") return move(active + 1);
    if (e.key === "ArrowUp") return move(active - 1);
    if (e.key === "Home") return move(0);
    if (e.key === "End") return move(results.length - 1);

    if (e.key === "Enter") {
      const [, entry] = results[active] ?? [];
      if (!entry) return;
      e.preventDefault();
      setOpen(false);
      router.push(hrefFor(entry));
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={openPalette}
        aria-label="Search the collection"
        aria-keyshortcuts="/ Control+K Meta+K"
        title="Search (press /)"
        className="grid size-9 shrink-0 place-items-center rounded-full border border-current/20 text-current transition-colors hover:border-current/50"
      >
        <Search aria-hidden strokeWidth={1.5} className="size-[17px]" />
      </button>

      {/* Portalled to <body>. Rendered in place it sat inside the header, whose
          backdrop blur (once solid) makes it the containing block for fixed
          descendants, so the scrim covered only the 64px strip. */}
      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-start justify-center bg-scrim/60 p-4 pt-[12vh] backdrop-blur-sm"
            onMouseDown={(e) => {
              if (!dialogRef.current?.contains(e.target as Node)) setOpen(false);
            }}
          >
            {/* The dialog is the panel; the scrim around it only closes it. */}
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label="Search the collection"
              className="flex max-h-[70vh] w-full max-w-xl flex-col overflow-hidden border border-border bg-popover text-popover-foreground shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-border px-4">
                <Search aria-hidden strokeWidth={1.5} className="size-4 text-muted-foreground" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={onInputKeyDown}
                  placeholder={loading ? "Loading the index..." : "Brand, model, calibre or year"}
                  className="w-full bg-transparent py-4 text-base outline-none placeholder:text-muted-foreground"
                  aria-label="Search the collection"
                  role="combobox"
                  aria-expanded={results.length > 0}
                  aria-controls="search-results"
                  aria-autocomplete="list"
                  aria-activedescendant={results.length ? `search-result-${active}` : undefined}
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close search"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  <X aria-hidden strokeWidth={1.5} className="size-4" />
                </button>
              </div>

              <div className="overflow-y-auto">
                {failed && !loading && (
                  <p className="px-4 py-8 text-center text-sm text-muted-foreground" role="alert">
                    The search index didn’t load.{" "}
                    <button
                      type="button"
                      onClick={() => void load()}
                      className="text-foreground underline underline-offset-4"
                    >
                      Try again
                    </button>
                  </p>
                )}

                {!failed && query.trim() && !loading && results.length === 0 && (
                  <p className="px-4 py-8 text-center text-sm text-muted-foreground">
                    Nothing matches “{query}”.
                  </p>
                )}

                {!failed && !query.trim() && (
                  <p className="px-4 py-8 text-center text-sm text-muted-foreground">
                    {/* Counted from the index rather than hardcoded, so it cannot
                      go stale the next time a piece is catalogued. */}
                    {data
                      ? `${Object.values(data).filter((v) => !v.kind).length} timepieces. `
                      : ""}
                    Search by brand, model, calibre or year.
                    {/* Only where there is a keyboard to press it on. */}
                    <span className="mt-2 hidden [@media(pointer:fine)]:block">
                      Press <kbd className="num rounded border border-border px-1.5">/</kbd> on any
                      page to search.
                    </span>
                  </p>
                )}

                {/* The count, for a screen reader: the list itself updates silently. */}
                <p className="sr-only" aria-live="polite">
                  {!failed && query.trim() && !loading
                    ? `${results.length} ${results.length === 1 ? "result" : "results"}`
                    : ""}
                </p>

                <ul ref={listRef} id="search-results" role="listbox" aria-label="Results">
                  {results.map(([key, entry], i) => (
                    <li
                      key={key}
                      id={`search-result-${i}`}
                      role="option"
                      aria-selected={i === active}
                      data-kind={entry.kind ?? "watch"}
                    >
                      <Link
                        href={hrefFor(entry)}
                        onClick={() => setOpen(false)}
                        onMouseEnter={() => setActive(i)}
                        tabIndex={-1}
                        className={`flex items-center gap-3 border-b border-border px-4 py-2.5 transition-colors ${
                          i === active ? "bg-accent" : ""
                        }`}
                      >
                        {entry.kind === "brand" ? (
                          // A logo has no size variants, and the monochrome
                          // filter would blacken a plate behind it.
                          entry.srcImage ? (
                            <Image
                              src={getExternalResource(entry.srcImage)}
                              alt=""
                              width={36}
                              height={36}
                              unoptimized
                              className="logo-mono size-9 shrink-0 object-contain p-1"
                            />
                          ) : (
                            <span aria-hidden className="size-9 shrink-0" />
                          )
                        ) : (
                          <PlateImage
                            src={getExternalResource(
                              getImgURLForSizeType(entry.srcImage, SizeType.THUMBNAIL),
                            )}
                            alt=""
                            width={36}
                            height={36}
                            className={`size-9 shrink-0 bg-muted ${entry.kind === "journal" ? "object-cover" : "object-contain"}`}
                          />
                        )}
                        <span className="min-w-0 flex-1 truncate text-sm">{entry.legend}</span>
                        {entry.kind && (
                          <span className="lab shrink-0">{KIND_LABEL[entry.kind]}</span>
                        )}
                        {entry.year > 0 && (
                          <span className="num shrink-0 text-xs text-muted-foreground">
                            {entry.year}
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>

                {/* The list stops at 40; the rest are on /collection, with the
                    same query and the same matching, so the count agrees. */}
                {watchHits > shownWatches && (
                  <Link
                    href={routeToCollection(query.trim())}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between gap-3 px-4 py-3 text-sm text-brand no-underline transition-colors hover:bg-accent"
                  >
                    <span>See all {watchHits} watches in the collection</span>
                    <span aria-hidden>→</span>
                  </Link>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
