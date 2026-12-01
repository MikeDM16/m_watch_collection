import CollectionIndex, { type CollectionIndexEntry } from "../data/collectionIndex";
import MovementIndex, { type MovementIndexEntry } from "../data/movementIndex";

export interface MakerGroup {
  maker: string;
  makerSlug: string;
  calibres: MovementIndexEntry[];
}

/** Every listed calibre, maker A to Z, then title. */
function getAll(): MovementIndexEntry[] {
  return MovementIndex;
}

function getBySlug(slug: string): MovementIndexEntry | undefined {
  return MovementIndex.find((m) => m.slug === slug);
}

/** The calibres under their makers, in page order. */
function getGroups(): MakerGroup[] {
  const groups = new Map<string, MakerGroup>();
  for (const calibre of MovementIndex) {
    const group = groups.get(calibre.makerSlug);
    if (group) group.calibres.push(calibre);
    else
      groups.set(calibre.makerSlug, {
        maker: calibre.maker,
        makerSlug: calibre.makerSlug,
        calibres: [calibre],
      });
  }
  return [...groups.values()];
}

/** The visible watches with this calibre, newest first. */
function getWatches(slug: string): CollectionIndexEntry[] {
  return Object.values(CollectionIndex)
    .filter((e) => e.movementSlug === slug)
    .sort((a, b) => b.year - a.year);
}

/** How many visible watches use each calibre, by slug. */
function getWatchCounts(): Map<string, number> {
  const counts = new Map<string, number>();
  for (const e of Object.values(CollectionIndex)) {
    if (e.movementSlug) counts.set(e.movementSlug, (counts.get(e.movementSlug) ?? 0) + 1);
  }
  return counts;
}

/**
 * The calibre's picture as a raw resources path: its first movement photo, or,
 * for a calibre never photographed, the newest watch that carries it. Never
 * empty, since every listed calibre has at least one visible watch.
 */
function getCover(calibre: MovementIndexEntry): string {
  return calibre.sliderImages[0] ?? getWatches(calibre.slug)[0]?.srcImage ?? "";
}

/**
 * The jewel count as a number, read off the enum's display string ("17
 * (Seventeen) Jewels", "Zero (None) Jewels"). Null when it can't be read.
 */
function getJewelCount(jewels: string | undefined): number | null {
  if (!jewels) return null;
  const digits = /^\s*(\d+)/.exec(jewels);
  if (digits) return Number(digits[1]);
  return /^\s*zero\b/i.test(jewels) ? 0 : null;
}

const movementService = {
  getAll,
  getBySlug,
  getGroups,
  getWatches,
  getWatchCounts,
  getCover,
  getJewelCount,
};

export default movementService;
