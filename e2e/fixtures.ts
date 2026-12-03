/**
 * Shared fixtures. Everything here is a real entry in the catalogue, chosen so
 * the assertions stay meaningful rather than tautological.
 */

/** Must match src/app/siteConfig.ts when NEXT_PUBLIC_SITE_URL is unset. */
export const CANONICAL_ORIGIN = "https://www.mwatchcollection.com";

/** Where the social cards live. Must match CARDS_DIR on RESOURCES_ORIGIN in siteConfig.ts. */
export const CARDS_ORIGIN =
  "https://raw.githubusercontent.com/MikeDM16/MWatchCollectionResources/master/public/assets/Cards";

export const HOME = "/";
export const BRAND = "/collection/Omega";

/**
 * A mechanical piece with 31 of the 32 spec fields populated — every field
 * except Battery, which only a quartz movement has.
 */
export const MODEL_MECHANICAL = "/collection/Omega/Omega%20StayBrite%20Tank%20CK3416";
/** Its model file, as the model editor addresses it. */
export const MODEL_MECHANICAL_FILE = "Omega/Omega_StayBrite_CK3416_T17_1934";

/**
 * A legend with a "/" in it (32 do). Its URL carries the slash as %2F, and the
 * canonical must too: a raw "/" made it an extra path segment, a 404.
 */
export const MODEL_SLASH =
  "/collection/Omega/Omega%20Olympia%20Winter%20Olympics%20Calgary%20And%20Seoul%20Limited%20457%2F1000";

/** A quartz piece, which is the only way the 32nd field (Battery) renders. */
export const MODEL_QUARTZ = "/collection/Omega/Omega%20De%20Ville%20191.0167%20Cal.%201365";

export const MOVEMENTS = "/movements";

/** Every watch, filterable across brands. */
export const COLLECTION = "/collection";

/** The calibre of MODEL_MECHANICAL, a registered movement file. */
export const CALIBRE = "/movements/omega-t17";

/** A calibre carried by a dozen watches across several brands. */
export const CALIBRE_SHARED = "/movements/eta-valjoux-7750-25j";

/** A calibre whose useful links include a local PDF manual (`../Files/...`). */
export const CALIBRE_PDF = "/movements/as-1130";

export const JOURNAL = "/journal";

/**
 * A published Journal entry: the Novart set, 16 photographs and 11 watches, in
 * one block long enough to fold. It stays the set fixture because a set is
 * what the brand page lists.
 */
export const JOURNAL_ENTRY = "/journal/1974-novart-watch-collection";
export const JOURNAL_ENTRY_PHOTOS = 16;

/**
 * The first event, for the paths a set never takes: sections, section watches,
 * the event strip and an external link. 233 photographs across seven sections.
 */
export const JOURNAL_EVENT = "/journal/2026-formula-magica-caramulo";
export const JOURNAL_EVENT_PHOTOS = 233;

/** The brand of that entry, and one watch in it, for the links back into the Journal. */
export const JOURNAL_BRAND = "/collection/Novart";
export const JOURNAL_MODEL = "/collection/Novart/Novart%20Monza%20Red%2017%20Jewels";

/**
 * The 32 specification labels, exactly as the page prints them. Sourced from
 * the four mappings in src/app/data/watchDetails.tsx plus
 * CaliberTechinicalDetailskeyToDisplayTextmappings in
 * src/app/data/caliberTypes.ts. If a mapping gains a field, this list is what
 * fails first.
 */
export const SPEC_LABELS = {
  information: [
    "Brand",
    "Series",
    "Catalogue Reference",
    "Production Year",
    "Movement Type",
    "Style",
  ],
  case: [
    "Diameter",
    "Thickness",
    "Material",
    "Water Resistance",
    "Finishing Details",
    "Bezel",
    "Crown Type",
    "Crystal",
    "Caseback",
  ],
  dial: ["Color", "Dial Markers", "Finishing Details", "Luminescent Indexes", "Calendar"],
  bracelet: ["Material", "Buckle Type", "Width", "Color"],
  movement: [
    "Manufacturer",
    "Model",
    "Type",
    "Jewels",
    "Frequency",
    "Reserve",
    "Functions",
    "Battery",
  ],
} as const;

/** The in-page anchors the header and footer link to. */
export const HOME_ANCHORS = [
  "start",
  "SpecialTimepieces",
  "AllBrandsItems",
  "FromTheJournal",
  "PreviousSales",
  "AboutMe",
  "Contacts",
] as const;

/** Every admin API route, with a request body where the handler takes one. */
export const ADMIN_ROUTES = [
  { method: "GET", path: "/api/admin/enums" },
  { method: "GET", path: "/api/admin/models?action=brands" },
  { method: "POST", path: "/api/admin/create-model" },
  { method: "POST", path: "/api/admin/create-movement" },
  { method: "POST", path: "/api/admin/sales-review" },
  { method: "POST", path: "/api/admin/ledger" },
  { method: "POST", path: "/api/admin/journal" },
  { method: "POST", path: "/api/admin/model-edit" },
  // A real photo path, so a missing gate would answer 200, not a 404 for the file.
  {
    method: "GET",
    path: "/api/admin/journal-image?path=public/assets/Images/Novart/1974_Novart_set_Collection/IMG_5987.JPG",
  },
] as const;
