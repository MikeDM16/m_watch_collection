import type { CollectionIndexEntry } from "../data/collectionIndex";

/**
 * What a watch is found by, beyond its name and calibre: its brand (11 legends
 * don't contain it), its year and decade ("1970", "1970s", "70s"), its type,
 * its series and its movement kind (Manual, Automatic, Quartz).
 *
 * One function for the search index and /collection's text filter, so the
 * palette's "See all N in the collection" count is the count the page shows.
 */
export function watchTerms(entry: CollectionIndexEntry): string {
  const decade = Math.floor(entry.year / 10) * 10;
  return [
    entry.brand,
    entry.year > 0 && `${entry.year} ${decade}s ${decade % 100}s`,
    entry.type,
    entry.series,
    entry.movementKind,
  ]
    .filter(Boolean)
    .join(" ");
}
