import type { SearchEntry } from "@/app/components/searchBar/SearchPalette";
import CollectionIndex from "@/app/data/collectionIndex";
import brandsService from "@/app/services/brandsService";
import {
  routeToCollectionBrandPage,
  routeToJournalEntry,
  routeToMovement,
} from "@/app/services/commonFunctions";
import journalService from "@/app/services/journalService";
import movementService from "@/app/services/movementService";
import { watchTerms } from "@/app/services/watchTerms";
import { NextResponse } from "next/server";

// Built once, at build time, from the committed index: it only changes with a
// deploy. A GET handler is otherwise a function run on every CDN miss.
export const dynamic = "force-static";

export async function GET() {
  const searchData: Record<string, SearchEntry> = {};

  for (const [key, entry] of Object.entries(CollectionIndex)) {
    searchData[key] = {
      brand: entry.brand,
      legend: entry.legend,
      year: entry.year,
      srcImage: entry.srcImage,
      movementTitle: entry.movementTitle || undefined,
      // Shared with /collection's text filter: see watchTerms.
      terms: watchTerms(entry),
    };
  }

  // Brands with a visible watch, under their own prefix like the two below.
  // The image is the logo, as stored: logos have no size variants.
  const brands = new Set(Object.values(CollectionIndex).map((entry) => entry.brand));
  for (const name of brands) {
    searchData[`brand/${name}`] = {
      brand: name,
      legend: name,
      year: 0,
      srcImage: brandsService.getBrandInformation(name)?.logoImg ?? "",
      kind: "brand",
      href: routeToCollectionBrandPage(name),
      terms: name,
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
