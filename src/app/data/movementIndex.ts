import type { Caliber } from "./caliberTypes";
import indexData from "./movement-index.json";

/**
 * One registered calibre that a visible watch uses, as written by
 * scripts/generate-collection-index.ts. The movement registry itself
 * (data/admin/movementsData.tsx) stays out of the app; this is its runtime copy.
 */
export interface MovementIndexEntry extends Caliber {
  /** The registry key, lowercased with dashes: "as-1130". */
  slug: string;
  /** `details.manufacturer`, the group it is listed under. */
  maker: string;
  /** The maker's anchor on /movements: its CaliberBrandsEnum key ("eta"). */
  makerSlug: string;
}

/**
 * In page order: maker A to Z, then title. Cast, because TypeScript infers
 * the array as a union of every entry's shape, and the `usefullLinks` keys one
 * calibre lacks come out as `undefined` on the others.
 */
const MovementIndex = indexData as MovementIndexEntry[];

export default MovementIndex;
