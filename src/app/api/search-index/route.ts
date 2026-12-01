import type { SearchEntry } from "@/app/components/searchBar/SearchPalette";
import CollectionIndex from "@/app/data/collectionIndex";
import { routeToJournalEntry, routeToMovement } from "@/app/services/commonFunctions";
import journalService from "@/app/services/journalService";
import movementService from "@/app/services/movementService";
import { NextResponse } from "next/server";

export async function GET() {
  const searchData: Record<string, SearchEntry> = {};

  for (const [key, entry] of Object.entries(CollectionIndex)) {
    // What a watch is also found by: its brand (11 legends don't contain it),
    // its year and decade ("1970", "1970s", "70s"), its type and its series.
    const decade = Math.floor(entry.year / 10) * 10;
    searchData[key] = {
      brand: entry.brand,
      legend: entry.legend,
      year: entry.year,
      srcImage: entry.srcImage,
      movementTitle: entry.movementTitle || undefined,
      terms: [
        entry.brand,
        entry.year > 0 && `${entry.year} ${decade}s ${decade % 100}s`,
        entry.type,
        entry.series,
      ]
        .filter(Boolean)
        .join(" "),
    };
  }

  // Journal entries ride along under their own prefix, so no title can
  // collide with a watch legend. `terms` is what they are found by.
  for (const entry of journalService.getAll()) {
    searchData[`journal/${entry.slug}`] = {
      brand: entry.brand ?? "",
      legend: entry.title,
      year: Number(journalService.getDate(entry)?.slice(0, 4) ?? 0),
      srcImage: entry.cover,
      kind: "journal",
      href: routeToJournalEntry(entry.slug),
      terms: [entry.title, entry.place, entry.brand, journalService.kindLabel(entry)]
        .filter(Boolean)
        .join(" "),
    };
  }

  // Calibres, under their own prefix too. No year: a calibre has none of its own.
  for (const calibre of movementService.getAll()) {
    searchData[`movement/${calibre.slug}`] = {
      brand: calibre.maker,
      legend: calibre.title,
      year: 0,
      srcImage: movementService.getCover(calibre),
      kind: "movement",
      href: routeToMovement(calibre.slug),
      // The maker's short name too ("as", "fhf", "fef"): it's how calibres are written.
      terms: [
        calibre.title,
        calibre.maker,
        calibre.details.modelReference,
        calibre.makerSlug.replace(/-/g, " "),
      ]
        .filter(Boolean)
        .join(" "),
    };
  }

  return NextResponse.json(searchData, {
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
