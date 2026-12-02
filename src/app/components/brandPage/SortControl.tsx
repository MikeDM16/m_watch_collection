"use client";

import { clsx } from "clsx";

export type Sort = "year-desc" | "year-asc" | "az";

export const SORTS: { key: Sort; label: string }[] = [
  { key: "year-desc", label: "Newest" },
  { key: "year-asc", label: "Oldest" },
  { key: "az", label: "A-Z" },
];

export const DEFAULT_SORT: Sort = "year-desc";

/** The sort in the URL, or the default. */
export function readSort(params: URLSearchParams): Sort {
  const raw = params.get("sort");
  return SORTS.some((s) => s.key === raw) ? (raw as Sort) : DEFAULT_SORT;
}

/** Writes the sort into `params`, omitting the default so the URL stays bare. */
export function writeSort(params: URLSearchParams, value: Sort): URLSearchParams {
  const next = new URLSearchParams(params);
  if (value === DEFAULT_SORT) next.delete("sort");
  else next.set("sort", value);
  return next;
}

/**
 * The filter bar's sort: three chips from md up, a native picker below, where
 * three chips would spend a whole phone row stating one value. Shared by the
 * brand grid and /collection.
 */
export default function SortControl({
  sort,
  onChange,
}: {
  sort: Sort;
  onChange: (value: Sort) => void;
}) {
  return (
    <div className="ml-auto flex shrink-0 items-center gap-2">
      <span className="series-filter-label shrink-0">Sort</span>
      <span className="relative inline-flex md:hidden">
        <select
          aria-label="Sort"
          value={sort}
          onChange={(e) => onChange(e.target.value as Sort)}
          className="series-filter-chip is-active min-w-[6.5rem] appearance-none pr-6 [&>option]:text-foreground"
        >
          {SORTS.map((s) => (
            <option key={s.key} value={s.key}>
              {s.label}
            </option>
          ))}
        </select>
        <span
          aria-hidden
          className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[0.5rem] leading-none text-brand-foreground"
        >
          &#9662;
        </span>
      </span>
      <span className="hidden items-center gap-2 md:flex">
        {SORTS.map((s) => (
          <button
            key={s.key}
            type="button"
            aria-pressed={sort === s.key}
            onClick={() => onChange(s.key)}
            className={clsx("series-filter-chip", sort === s.key && "is-active")}
          >
            {s.label}
          </button>
        ))}
      </span>
    </div>
  );
}
