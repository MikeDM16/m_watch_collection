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

/** The calibre's type in one word, for tiles and filter chips. Meca-quartz counts as quartz. */
export type CalibreKind = "Manual" | "Automatic" | "Quartz";

function getKind(type: string | undefined): CalibreKind | null {
  if (!type) return null;
  if (/automatic/i.test(type)) return "Automatic";
  if (/quartz/i.test(type)) return "Quartz";
  if (/mechanical|manual|hand/i.test(type)) return "Manual";
  return null;
}

/** "Cal. 2824-2" and "2824-2" are the same base calibre. */
const baseReference = (reference: string | undefined) =>
  (reference ?? "")
    .toLowerCase()
    .replace(/^(cal(iber|ibre)?\.?\s*)/, "")
    .replace(/\s+/g, "");

/**
 * Other calibres with the same base reference: a brand's renamed movement and
 * the ébauche it is built on (Tag Heuer Calibre 5, Heuer 4.95 and ETA 2824-2),
 * or the same calibre in two jewel counts (Valjoux 7750 at 17 and 25).
 */
function getSameBase(slug: string): MovementIndexEntry[] {
  const calibre = getBySlug(slug);
  const base = baseReference(calibre?.details.modelReference);
  if (!calibre || !base) return [];
  return MovementIndex.filter(
    (m) => m.slug !== slug && baseReference(m.details.modelReference) === base,
  );
}

/** What the /movements filter needs to know about a calibre, as plain props. */
export interface CatalogueCalibre {
  slug: string;
  title: string;
  kind: CalibreKind | null;
  cover: string;
  watches: number;
  /** Matched by the text filter: title, maker, reference, and its watches' brands. */
  terms: string;
}

export interface CatalogueGroup {
  maker: string;
  makerSlug: string;
  calibres: CatalogueCalibre[];
}

/** The catalogue, grouped by maker, reduced to the props the client filter needs. */
function getCatalogue(): CatalogueGroup[] {
  const counts = getWatchCounts();
  return getGroups().map((g) => ({
    maker: g.maker,
    makerSlug: g.makerSlug,
    calibres: g.calibres.map((c) => {
      const brands = [...new Set(getWatches(c.slug).map((w) => w.brand))];
      return {
        slug: c.slug,
        title: c.title,
        kind: getKind(c.details.type),
        cover: getCover(c),
        watches: counts.get(c.slug) ?? 0,
        terms: [c.title, c.maker, c.details.modelReference, c.makerSlug, ...brands].join(" "),
      };
    }),
  }));
}

const movementService = {
  getAll,
  getBySlug,
  getGroups,
  getWatches,
  getWatchCounts,
  getCover,
  getKind,
  getSameBase,
  getCatalogue,
};

export default movementService;
