import type { MetadataRoute } from "next";

import brandsService from "./services/brandsService";
import collectionService from "./services/collectionService";
import {
  routeToCollection,
  routeToCollectionBrandModelPage,
  routeToCollectionBrandPage,
  routeToJournal,
  routeToJournalEntry,
  routeToMovement,
  routeToMovements,
} from "./services/commonFunctions";
import journalService from "./services/journalService";
import movementService from "./services/movementService";
import { SITE_URL as BASE } from "./siteConfig";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries = Object.values(collectionService.getAllCollectionItems());
  const brands = Object.values(brandsService.getAllBrands()).flat();
  const journal = journalService.getAll();

  return [
    { url: BASE, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}${routeToCollection()}`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}${routeToJournal()}`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}${routeToMovements()}`, changeFrequency: "monthly", priority: 0.7 },
    ...brands.map((b) => ({
      url: `${BASE}${routeToCollectionBrandPage(b.name)}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...journal.map((j) => ({
      url: `${BASE}${routeToJournalEntry(j.slug)}`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...entries.map((e) => ({
      url: `${BASE}${routeToCollectionBrandModelPage(e.brand, e.legend)}`,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
    ...movementService.getAll().map((m) => ({
      url: `${BASE}${routeToMovement(m.slug)}`,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
