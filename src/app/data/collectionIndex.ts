import indexData from "./collection-index.json";
import type { MovementKind } from "./movementKind";

export interface CollectionIndexEntry {
  brand: string;
  legend: string;
  year: number;
  type: string;
  srcImage: string;
  hoverSrc: string | null;
  specialCollectionItem: boolean;
  collectionSet: boolean;
  series: string;
  movementTitle: string;
  /** The calibre's /movements page, or null for an inline movement. */
  movementSlug: string | null;
  /** Manual / Automatic / Quartz, from `information.movementType`; null for the rest. */
  movementKind: MovementKind | null;
  saleReport: { price: number; date: string; url?: string } | null;
  /** Bought and sent back: shown as Sold, but it is not a sale (no saleReport). */
  returned: boolean;
  /** Gone with no public sale record (WatchDetails.sold): shown as Sold, no price. */
  sold: boolean;
  modelFile: string;
}

// Cast: JSON infers `movementKind` as a plain string, not the union.
const CollectionIndex = indexData as Record<string, CollectionIndexEntry>;

export default CollectionIndex;
