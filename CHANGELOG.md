# Changelog

## [2026-12-02] — Sold, for every watch that is gone

A page with no sale record read as available, and the contact page invites offers. Yet many such watches were long gone, or never for sale.

- **`sold: true` on WatchDetails**, copied into the index. It marks a watch gone with no public sale record: a private or early sale, a trade, a gift, or a watch that was never for sale. It shows as "Sold" with no price, the way a returned watch does, and carries no price or date, since the repo is public. Everything that reads `returned` reads it too: tiles, Hide sold, the model page's bare Sold line, the admin model pickers, and the sales matcher's list of watches still owned.
- **17 watches flagged sold, and 2 more returned**: Tissot T-Classic Tradition and Baume & Mercier Le Roy Tank.
- **10 new sale reports, none with a listing link**: Lorus VD53, Titus Genève Chronograph L48 18K (a trade) and eight 2017–18 sales: two Camel Trophy, Titus Tuning Fork, Cauny Prima de Luxe, Seiko 6M25, Natalis, Tourist and Omodox.

## [2026-12-02] — Collection: every watch, across brands

Every way in started from something known: a brand, a name for search, a calibre for /movements. `/collection` is for a hunt that starts from features instead: every watch as photo tiles, across brands, with filters kept in the URL as on a brand page.

- **A filter column, like /movements' maker index.** From lg up it is sticky and scrolls on its own; on a phone the same controls sit in a two-column block above the grid. It holds native dropdowns, so a phone opens its own picker:
  - **Brand**, with each brand's count;
  - **Series**, once the brand has two or more;
  - **Movement**: Manual / Automatic / Quartz;
  - **Years**: From and To.

  Then a Hide sold checkbox (returned watches count as sold) and, last, a search box with search's own matching for what dropdowns can't say: a reference, a calibre.

- **Only what exists.** Each dropdown counts against the other filters and lists only options with watches behind them. Pick Omega and Movement shows Omega's counts, and Years only Omega's decades; To never offers a decade before From. The current choice stays listed even at zero, so no state is hidden. Active filters show as removable chips over the results, beside the Newest / Oldest / A–Z sort.

- **Light on a phone:** the page prerenders one batch of 48 tiles, and more render as the end of the grid comes near, with a "Show more" button too. Coming back from a watch renders enough to reach it and scrolls it into view.
- **Ways in:**
  - The header's "Collection" link now opens it; it used to scroll to the top of the home page. The logo still goes home.
  - The footer lists "All Watches", and the home hero has an "All watches" button beside "Browse brands" (HeroBand's `cta` became `ctas`).
  - When search stops at 40 results, its last row reads "See all N watches in the collection" and opens the page with that query. Both use `watchTerms` and `textMatch`, so the count agrees.
- **Data:** the index gains `movementKind`, the watch's own type from `information.movementType`. `toMovementKind` (`data/movementKind.ts`) is the one mapping, shared with /movements: meca-quartz and solar count as quartz, and the one Dynotron has no kind. Watch search terms now include the kind too.
- **Brand pages:** the sticky filter bar is solid. It was 92% opaque with a backdrop blur, so the photos scrolling under it smeared through the chips, and Firefox repainted the blur on every scroll frame. Its sort moved into `SortControl`, shared with /collection.

## [2026-12-01] — Lighter pages, smarter finding

### Lighter

- **Hero and footer photos come in sizes.** The home hero (also the fallback for about 100 brands) was a 618 KB 2448px original sent to every phone, and the footer added 508 KB. Both now carry a srcset of the 500/800/1200 variants plus the original (`getBackgroundSrcSet`); a phone takes the 1200 variant: 239 KB and 191 KB. The two shared Tissot backgrounds got their variants by hand, keeping their lowercase `.jpg`; any new hero or footer image needs them too.
- **GSAP only where it runs.** The model page's pinned viewer only pins at `(min-width: 1024px)` without reduced motion, yet every model page shipped GSAP (44 KB gzipped). It is now imported on demand when that query matches.
- **Every page sheds about 16 KB gzipped** (215 → 199 KB of JS on home, brand, Journal and /movements).
  - `brandsDB` left the browser. `commonFunctions` only imported it for `selectMultipleBackgroundImages`, which nothing called. The old `/WatchDetails?model=` redirect moved out of the root not-found page, a client component in every page, into its own server page, `src/app/WatchDetails/page.tsx`.
  - tailwind-merge left too: `PlateImage` (inside the header's search palette) and two filter grids now use `clsx`, since none of their callers pass a class that needs merging.

### Finding

- **Search matches the way a collector types.** Accents and punctuation are ignored, every word must start some word of the entry in any order, "AS" means A. Schild, and caliber/calibre/cal are one word (`textMatch.ts`). Watches are also found by brand, year, decade ("1970s", "70s"), type and series; calibres by their maker's short name. "omega 565", "as 1130", "calibre 5", "hermes", "cortebert" and "1970" all used to find nothing. Whole-word matches in the name rank first.
- **/movements filters.** A text box and Manual / Automatic / Quartz chips, kept in the URL. The text also matches the brands of a calibre's watches, so "tissot" lists the calibres inside Tissots. A tile's caption is now the title and the type alone; the jewels and the watches that carry it are on the calibre's page.
- **Same base calibre.** A calibre page links the others with the same base reference: ETA 2824-2 ↔ Heuer 4.95 ↔ Tag Heuer Calibre 5, the 7750s, the 955.112 family, and so on (six groups).
- **Sold.** A tile gets a third line, "Sold", below the year and movement, where there is a public sale record; and a brand with both kinds gets a "Hide sold" chip. Never "In the collection": private sales have no record, so the absence proves nothing.

### Easier to use

- Brand grid tiles no longer fade in as they scroll into view, which left blank cells when scrolling fast or coming back from a watch.
- The search dialog and the phone menu share `useFocusTrap`: Tab stays inside, and closing returns focus to the button that opened it. The trap skips `tabIndex={-1}`, so the search results stay on the arrow keys. The search input has a label, and the result count is announced.
- Toggle chips carry `aria-pressed`; the Special Timepieces rail is a labelled region; spec headings are h2 like the sections beside them; the home stats put each `<dt>` before its `<dd>`.

Verified: the full Playwright suite passes on a production build with the real host (238 passed, 6 desktop-only skips), with a new `finding.spec.ts` covering the search queries, the dialog's focus, the /movements filter, same base, Hide sold with Back, the hero srcset, and GSAP loading on desktop only. Checked in Firefox at phone and desktop widths: the phone hero uses the 1200 variant and stays sharp under the scrim.

## [2026-12-01] — Movements

A catalogue of the calibres, beside the brands: `/movements` lists every registered movement a visible watch uses, grouped by maker, so a watch being hunted can be matched against a calibre already in the collection. 145 calibres from 41 makers, carried by 298 of the 348 watches.

### The catalogue and the calibre page

`/movements` is one long page: a section per maker (`details.manufacturer`), A to Z, each a grid of movement photos captioned with the title, the jewels and how many watches carry it. The jewels are what tell apart the calibres that share a title (Valjoux 7750 at 17 and 25 jewels, ETA 2895-1 and 2895-2). From lg up a sticky column lists the makers and follows the scroll, scrolling on its own since forty makers are taller than a screen; below lg it is a sticky row of chips, solid rather than blurred for Firefox. The scroll-spy behind it, `useScrollSpy`, follows the pattern of the sales report's index (on `sales-report-index`, not yet on main), which can adopt it once merged.

`/movements/<slug>` follows the model page: the plate photo with the type, jewels, frequency and reserve, the movement's photographs, the specification, and every watch with that calibre. The specification block is the model page's own, moved into `MovementSection` so the two can't drift.

### Linked both ways

On a watch page the Movement heading and the at-a-glance Calibre value link to the calibre's page. A Movements link sits after All Brands in the header and footer; the header's gap tightens below xl so seven links (eight in dev) stay on one line at 1024px. Calibres come up in search, the first five ahead of the watches, so "1130" leads with the A. Schild 1130 page rather than burying it under the watches it matched by movement. The sitemap lists the catalogue and each calibre.

### Data

`generate-index` now also writes `movement-index.json`, the runtime copy of the registered calibres, and a `movementSlug` on each collection-index entry. A watch is matched to its calibre by object identity: the model file and `MovementsDataDB` import the same module, and titles can't be trusted to be unique. The registry key is the slug (`AS_1130` is `/movements/as-1130`), so renaming a key now breaks a public link. `MovementsDataDB` itself stays out of the app. The 50 watches with an inline movement are not listed, and `generate-index` warns about a movement file that was imported but never registered. CI checks the new file is up to date.

### Manuals open

The `../Files/<name>.pdf` manuals in `usefullLinks` were resolved by the browser against the page, which from a model page meant `/collection/Files/…`, the brand route's not-found panel. `resolveUsefulLink` now points them at the resources repo on GitHub raw, on the model page and the calibre page alike. Four of them are missing from the resources repo: `3660_Valjoux7760operatinginstructions.pdf` (the repo has `3135_Valjoux7760operatingInstructions.pdf`), `omega_1370_parts.pdf`, `omega_2031.pdf` and `omega_2031_parts.pdf`.

Verified: `generate-index` run twice writes nothing the second time; the full Playwright suite passes on a production build (206 passed, 6 desktop-only skips), with a new `movements.spec.ts` covering the grouping, the maker index, both directions of links, the manuals and the 404. Checked by hand in Firefox at 1440, 1024 and phone width. Locally, `.env.local` sets `NEXT_PUBLIC_SITE_URL` to localhost, which fails every host check in `metadata.spec.ts`; run the suite with the real host set in the shell.

## [2026-10-31] — Watch model editor

`/admin/models` is a local tool for one watch's model file and collection entry, with its photographs in front of you. In dev, every model page has an **Edit** link after the brand logo; a production build renders nothing there, and the page and its `/api/admin/model-edit` route are gated like the other tools.

- **Photographs:** the Journal editor's ordering, now shared (`admin/components/photoOrder.tsx`). Click to select, Shift-click for a run, drag, To start / To end, Remove and Undo. **Cover** and **Hover** marks set `srcImage` and `hoverSrc`, which can't be removed while they hold those roles. Photos missing from the resources checkout, or without size variants, are flagged.
- **In the folder, not listed:** the photos in the watch's folder that the gallery doesn't list (originals only, by the rules of `3_list_images.py`), to Add one by one or all at once. Ones commented out in the file are marked.
- **Fields:** title, series (from the brand's `*BrandSeries.tsx`, or text), the model, case, dial and bracelet specification (enum pickers; the two `A + B` fields as multi-selects, written in the enum's order), the movement (any calibre in `MovementsDataDB`), features, and the entry's year, type and special flag. The brand, legend, an inline movement and the sale report are shown, not edited.
- **New watches:** a watch whose entry is still commented out (`// Hidden until photos are added`) is listed first in the picker, and **Show on the site with this save** uncomments it, once it has a cover and a hover photo. The create-model wizard links straight to the editor.

Saving edits both files through the TypeScript AST, like the caption editor: each change is a text edit at its exact range, so enum references, comments and field order stay as written, and an untouched file comes back byte for byte. The shared machinery moved to `admin/sourceEdit.ts`. Its array rebuild now keeps each element's exact leading text, and a removed photo hands its comment (such as `// Fórmula Mágica, Museu do Caramulo, 2026`) to the next one. A save that touches the collection entry, the series or the movement reruns `generate-index`, which now skips writing files whose content is unchanged.

Verified in memory against every model file: all 339 save untouched to the same bytes. Reversed and restored, every photo and comment comes back; 11 files lose only a blank line that reached the top of the list, which prettier always drops. Also covered: enum and join edits, series and movement switches (including movements imported under another name), features, and publishing the hidden Benrus entry. In the browser, every editor action ran with no save sent, and the Journal editor's drag and remove checks still pass.

## [2026-10-26] — Journal

A third kind of page beside brands and watches, at `/journal`. An entry is an **event** (cars and watches, a museum, a meeting) or a **collection set** (several watches photographed together). Both use one template, chosen from a visual mock: a hero, a lab-over-value strip, an optional intro and pull-quote, the **highlights**, then optional **sections**, then the linked watches as the catalogue's own tiles.

### The seven collection sets finally render

`CollectionCatalogue` files for Breitling, Novart, Omega Polaris, Omega Olympics, Tag Heuer, Tissot and Zenith had been in `watchModels/` for years with no page reading them, and every legend inside them had drifted ("Ltd." became "Limited", years left the legends). Their `require("./…")` paths still matched the index's `modelFile`, so a one-off script turned each into a Journal entry. It kept the photo order and the group headings, and read each photo's pixel size from the resources repo. One reference, to a Breitling hidden in `collectionData.tsx`, was dropped rather than linked. The old files, the `CollectionCatalogue` type and the admin API's filename filter for them are gone.

The six folders other than Novart never had their 200/500/800/1200 variants, so `2_make_variants.py` was run on them (824 files, no originals touched). The site reads photos from GitHub, so each set stays commented out in `data/journal/index.ts` until its folder is pushed, the same rule as a watch without photos.

Novart and Breitling are live; the sets are being published one at a time. Breitling was reorganised first, into two subfolders that became its two sections:

- **Breitling 90s Collections**: the Colt A53035, the Chronomat Vitesse Serie Speciale Blue and the Chronomat 10th Anniversary A13050.
- **Breitling Chronomat, past and present**: the A13050 beside the A13356 Evolution.

That made it the first entry with sections and no highlights. The page and the caption editor now leave the highlights block out entirely when it would be empty. A section's note now spans the full width instead of the 58ch reading measure, and a list of three watches reads "X, Y and Z".

The sets are dated by when they were photographed. Polaris, Olympics and Novart were each shot in one session, so the entry carries the date. Breitling and Tag Heuer were shot section by section (Tag Heuer in 2019 and 2024), so each section carries its own, and `JournalSection.date` is new for that. An entry without a date of its own sorts by its latest section's, so the Journal now runs Breitling, Tag Heuer, Polaris, Olympics, Novart. A set's strip gains a "Photographed" item ("14 Feb 2024", "Jun-Jul 2024", "2019-2024"), and a dated section shows its date beside its photo count.

A set's watches now read newest first, by the year in `collection-index.json` (matched on `modelFile`), in the bottom list, under each heading and in a section's "Photographed with" line. The page sorts them, so a set built from sections (Breitling, Tag Heuer) comes out in order too; the entry files were reordered to match. Tissot's grouped list became one plain list of its 16 pieces. An event's watches keep the order of its photographs.

The dev header no longer lists each local tool. Add Model, Sales Report and Journal Captions became one **Admin** link to a new `/admin` page that lists the tools as a ledger, and a production build answers it with the Development only page, like the tools themselves. The same change fixed the phone menu and the search palette, which had been rendered inside the header: once the header turns solid, its backdrop blur makes it the containing block for fixed descendants, so the menu sheet came out 64px tall with its links spilling over the page, and the palette dimmed only the header strip. Both now render at the end of `<body>` through a portal.

### Watches are linked by model file, and the type checks it

The generator now also emits `ModelFile`, a union of every model file in the index. A Journal entry can only name a watch through it, so a typo, a renamed file or a hidden watch fails `npm run typecheck`. Verified by misspelling one path in the Novart entry: `TS2820 … Did you mean '"Novart/Novart_Monza_Red_17Jewels_1974"'?`. `journalService` resolves the same paths again at build time as a second guard.

### Photos keep their proportions

Event photos are not square, and everything else on the site assumes they are. Each Journal photo carries its pixel size (`3_list_images.py --journal` prints it), and the rows are **justified at build time**: of every way to cut the sequence into rows of at most six, `justify.ts` keeps the one whose row heights stay closest to the target. Each row then fills the width with items growing by aspect ratio. Phones get their own grouping, swapped at `sm`; the hidden copy costs nothing, because its lazy images are never fetched. A block longer than two rows opens on its first two and a "Show all".

`buildSlides` takes `{ src, w, h }` too and declares each variant's fitted size. A 4032×3024 photo's `_1200x1200` file is really 1200×900, and declaring it square letterboxed the lightbox.

### Sections come from folders

The entry's folder top level is the highlights; each subfolder is a section, and a subfolder named after a watch links it once for every photo in it. `3_list_images.py --journal` prints both, and reads the EXIF date when run on the originals (step 1 strips it).

### Linked from everywhere it belongs

A Journal link in the header and footer; an "In the Journal" row on a brand's page (its sets, and events its watches were at); "In the Journal" under the sale line on each linked watch's page (the brand row's previews from lg up; a line of links below it); Journal results in search; sitemap entries; and an on-demand social card per entry, letterboxing the cover beside the title as the model cards do.

### Upkeep

`/add-journal` (`.claude/skills/add-journal/`) plans an entry from a folder and a few lines of text, resolving folder names to watches with its own lookup script, and writes only after approval. `JOURNAL_GUIDE.md` is the manual version. `ADDING_WATCHES_GUIDE.md` now points collection sets there.

### Caption editor

Captions written in a source file are written blind: forty lines of `IMG_6075.JPG` and no photographs. `/admin/journal` is a local tool like Add Model and Sales Report, gated the same way (`DevOnly`, `devOnly()`). It shows each photo with:

- a caption box, where Enter jumps to the next;
- a watch picker over the whole catalogue;
- a cover radio.

Each section has its title, note and section watch, and the entry has its dek, intro and quote. The thumbnails come from the local MWatchCollectionResources checkout through a dev-only `/api/admin/journal-image`, so captioning comes before the push, not after.

Saving edits the entry file **through the TypeScript AST** (`admin/journal/journalEdit.ts`) rather than regenerating it. Each change is a text edit at its property's exact range, so the `BrandsEnum` reference, comments and field order come back untouched, and prettier tidies what changed.

- Photos are addressed by position, because one file can sit in the highlights and in a section at once. A path that no longer matches means the file moved underneath, answered with a 409.
- Unknown watches and a cover that is not the entry's own are answered with a 400.

Verified on scratch copies:

- Adding a caption, watch, cover, dek and intro changes only those lines.
- Clearing them all returns the file to its original bytes. That took two fixes: a removed field left a blank line behind, and a re-expanded photo object stayed expanded. Edited photos are now rebuilt on one line and prettier decides the layout.
- A no-op save writes nothing.
- On a synthetic event, a caption on a photo present in both blocks landed on the section copy only.
- In the browser against the dev server:
  - Novart's 17 thumbnails and hidden Omega Polaris's photos load from disk;
  - a caption saved, appeared on `/journal/1974-novart-watch-collection`, and cleared back to the original file.
- The gating spec covers the page and both routes.

### Verified

- `npm run lint` and `npm run typecheck` are clean. `generate-index` is stable across runs.
- Playwright against a production build: 148 passed, 4 skipped (the existing mobile skips).
  - New `journal.spec.ts`: index to entry; photographs in the prerendered HTML; the lightbox opens at the clicked photo; every watch link resolves; brand and model pages link back; search finds the entry; an unknown slug is a real 404.
  - `structure` and `metadata` cover both Journal routes.
- `search.spec`'s empty-state count now excludes Journal entries, which are not timepieces.
- The event layout, which no published entry uses yet, was checked on a temporary fixture (deleted). Clicking photo 8 opened the lightbox at "8 / 17" on desktop and phone. Sections, notes linking their watch, and mixed-brand tiles keeping the brand name all rendered.
- `dynamicParams = false` stays on `/journal/[slug]`. With only `notFound()`, `loading.tsx` streams first, and a missing entry answered 200.

### Files removed

- `src/app/data/collectionCatalogue.tsx` and the seven set files under `watchModels/` (`*_collection_set.tsx`, `Omega_Polaris_set.tsx`, `Omega_Olympic_collection.tsx`), replaced by `src/app/data/journal/entries/`.

## [2026-09-03] — scripts/ restructure

`scripts/` had grown to seven files mixing three unrelated concerns, with nothing marking which were live. It is now two groups: npm-driven codegen at the root, and an ordered photo pipeline under `scripts/images/`.

### The photo pipeline is three numbered steps

`1_clean_jpg.py` → `2_make_variants.py` → `3_list_images.py`, from `convert_to_clean_jpg.py`, `sample_images.py` and `list_folder_images.py` respectively. Each now takes its folder as `argv[1]` instead of requiring you to edit a stack of reassigned path constants at the top of the file. They run against **MWatchCollectionResources**, not this repo — `scripts/README.md` says so, along with which npm script drives each codegen file.

### Filename guards replace the `#PANDORA#` rename dance

`getImgURLForSizeType` rebuilds a variant filename from the _source_ extension, while the generator writes variants uppercased. A lowercase `.jpg` original therefore points the site at a `_800x800.jpg` that exists on disk as `_800x800.JPG`, and GitHub raw is case-sensitive — a silent 404, not an error. `sample_images.py` handled this by round-tripping every file through a `#PANDORA#` temp name to force the case.

Step 1 now always writes `.JPG` and deletes the differently-cased original, so the dance is unnecessary. Step 2 instead **reports and skips** anything that slipped through — lowercase extensions and filenames with a second dot, which break the `split(".")` on both the script and the app side. The failure is now loud at import time rather than a missing image in production.

### The two steps no longer fight each other

Found while verifying, and the reason the whole pipeline is now safe to re-run:

- **Step 1 re-encoded step 2's variants.** Running it over a folder that already had them re-saved each q70 variant at q95 — a 200x200 thumbnail grew 50% (11 KB → 16.6 KB), the 800x800 by 54%, plus a generation of lossy loss every time. It now skips anything matching the variant suffix, and `saleReport.JPG`, which is deliberately kept at maximum quality.
- **Step 1 re-encoded its own output.** Re-running it pushed each q82 original back up to q95, which made step 2 recompress it and regenerate all four variants — an endless loop shedding quality each round. It now recognises a metadata-free RGB JPEG as already clean and leaves it alone.

Verified end to end on a copy of `Movements/Vacheron_Constantin/K1014`: a second pass of both steps changes zero bytes. Dirty inputs (lowercase extension, PNG, embedded EXIF, CMYK) still convert on the first pass and are skipped on the second.

### Variant generation is idempotent

It regenerated all four sizes for every photo in the tree on every run — 13,678 images. Variants that exist and are newer than their source are now skipped. The original is recompressed _before_ the variants are derived, so its bumped mtime cannot make the freshly-written variants look stale on the next pass.

### `optimize_images.py` is gone, folded down to ~15 lines

It was a scope mismatch, not a bad script. Variants are written at q70 and are ~80% of the resources tree; its size guard correctly refused to touch them, so 370 lines and four optional external encoders (mozjpeg, oxipng, jpegtran, pngquant) only ever had headroom on the full-size originals. That single useful pass — a Pillow re-encode at q82, kept only if it saves ≥4%, written via tmp + atomic replace — now lives in step 2 with no external dependencies. The ≥4% threshold is also what makes re-runs safe: a second pass fails it and leaves the file alone.

### Files removed

- `heic_to_png.py` — superseded by step 1, which needs no ImageMagick, bakes EXIF orientation, strips metadata, and does not delete `.MOV`/`.aae` files as a side effect.
- `codemod-direct-movement-imports.ts` — one-time codemod, applied 2026-04-11.
- `create_watch_model.py` — untracked and broken since the registry move: it wrote to `src/app/data/collectionData.tsx` and `movementsData.tsx`, both of which now live in `data/admin/`, and it emitted `MovementsDataDB` imports that models no longer use. The `ADDING_WATCHES_GUIDE.md` reference to its series picker now describes writing the nested `BrandSeries.GROUP.SUB` reference by hand.
- `scripts/__pycache__/` — stale bytecode, including a `.pyc` for a `migrate_enums.py` that no longer exists.

## [2026-09-01] — Redesign follow-ups, round three

### The rail really does scroll on the wheel now

Round two shipped this broken and my verification passed, which means the test was wrong, not the feature. Two independent causes, either sufficient on its own:

1. **Snap re-snapped every programmatic write.** The track is `snap-x snap-mandatory` with snap points 296px apart. A real wheel tick is 40-120px, so `scrollLeft += 100` was pulled straight back to the point it started from and the rail never moved. Snapping is now suppressed for the duration of a wheel gesture (`scrollSnapType = "none"`, restored on a 140ms idle timer), so dragging and touch keep snapping and only the wheel path, which writes small increments, opts out.
2. **`deltaMode` was not normalised.** `deltaY` is only in pixels when `deltaMode` is `PIXEL`. Firefox and several mice report `LINE`, where `deltaY` is about 3, so the rail moved 3px per tick. Now normalised: `LINE × 16`, `PAGE × clientHeight`.

**Why the round-two test passed a broken feature:** it drove the rail with `mouse.wheel(0, 500)`. 500px clears the 296px snap pitch, so it landed on the next snap point. No real device produces a 500px tick. The test proved the listener fired; it never proved the interaction worked. It now drives repeated 100px and 40px ticks and asserts `scrollLeft` advances on **every** tick, which is the case the old test could not have caught.

### The footer's "to the top" link works

`id="start"` sat on the `<nav>`, which is `position: fixed`. A fixed element never leaves the viewport, so the browser considered the anchor already in view and scrolled nowhere. The id moved onto a `<span>` that sits in normal document flow; because the nav is out of flow, that span is the first thing in the document, so `#start` now genuinely means the top.

The anchor id is unchanged, so nothing else had to move. Verified from the footer on home, brand and model pages: `scrollY` goes to 0 in each case, and exactly one `#start` element exists per page.

### The pinned viewer samples across the gallery

It walked the gallery 0, 1, 2, 3, but consecutive frames in a 40-photo set are the same angle one shutter apart, so it looked like nothing was changing. It now steps in **Fibonacci strides**, each jump wider than the last: indices `0, 3, 5, 8, 13, 21`. The small leading terms (1, 1, 2) are skipped because those are the clustered ones. Indices wrap with a modulo so short galleries stay in range, and the three models with no photographs still fall back to `srcImage`.

On the Seamaster Jumbo the sections now show `5763, 5766, 5769, 5795, 5800` instead of `5763, 5764, 5765, 5766, 5767`.

### All Brands: the letter follows the hovered row

Each letter group is now a `group` and the letter carries `group-has-[a:hover]:text-brand`, so hovering a brand row turns both the row and its letter crimson. `group-has-` rather than `group-hover` so the letter answers a hovered row, not the pointer merely sitting in the group's whitespace. Verified: hovering the letter itself does not tint it, and neighbouring groups are unaffected.

### Model pages 404 in dev: diagnosed, not a redesign defect

Reported as a regression. It is not one, and my first diagnosis was also wrong.

I initially blamed a `.next` holding both dev and production artifacts. That reproduced, but the 404 came back on a completely clean `.next`, so the diagnosis was incorrect. The dev log gives the real answer:

```
○ Compiling /collection/[brand]/[model] ...
GET /collection/Omega/... 200 in 21.4s (next.js: 18.8s, generate-params: 1960ms)
```

**The model route takes roughly 20 seconds to compile on a cold Turbopack cache, and Next answers 404 while it is still building** rather than blocking. Once compiled it serves in ~0.2s. Every model page 404s during that window and every one works after it.

The cost comes from `collectionService.getModelDetails`, which does `await import(\`../data/watchModels/${indexEntry.modelFile}\`)`. A template-literal import forces a context module spanning all **343** model files, each pulling in enums and a movement file from a further 132. That line is untouched by the redesign and predates it; the April 2026 performance work reduced the _startup_ graph with the JSON index but left this import in place.

It is worse than a slow first compile, and the rule is specific:

**If any request reaches the dev server before Turbopack finishes indexing routes, `/collection/[brand]/[model]` never registers for the lifetime of that server.** Every request to it then returns 404 in ~70ms without a `Compiling` line, indefinitely, no matter how long you wait or how many times you reload. Shallower routes (`/`, `/collection/[brand]`, `/admin/*`) are unaffected and compile normally.

Give the dev server ~30 seconds untouched after `npm run dev` and the route compiles in about 9 seconds on first hit and serves in 0.19s thereafter. Verified both ways repeatedly.

Nothing was changed for this: it is a Turbopack dev behaviour aggravated by the context module, and production is unaffected because every page is prerendered. The durable fix is to replace the template-literal import with a generated explicit module map, which removes the context module and almost certainly the flakiness with it.

---

## [2026-09-01] — Redesign follow-ups, round two

### Special Timepieces no longer hijacks the page scroll

The pinned pan was wrong in principle, not just in tuning. While a section is pinned it consumes every vertical wheel event, so you could not reach the rest of the page without first panning all 34 tiles. Two rounds of fixing the symptoms (the void, then the vanishing tiles) never addressed that.

The pin is gone. `HorizontalRail` no longer uses GSAP at all. It is a native scroll-snap rail with one addition: a non-passive `wheel` listener that maps a vertical wheel onto `scrollLeft` **only while the rail still has somewhere to go**. At either end, or for a horizontal gesture, the event passes through and the page scrolls. React registers `onWheel` as passive, so this has to be `addEventListener("wheel", fn, { passive: false })`.

Verified: with the pointer over the rail, `scrollLeft` moves while `window.scrollY` stays put; the rail exhausts after 16 wheel ticks and the very next tick scrolls the page. With the pointer anywhere else the page always scrolls. The section reports `position: static` at every offset.

**GSAP is now absent from the home route entirely** and ships only on the model page, where it pins the image column while the specification scrolls and never consumes page scroll.

### Main Brands

Logos were capped at `max-h-8` (32px) inside a ~126px cell, using about a third of the height. Now `max-h-12 sm:max-h-14` with `max-w-[70%]` so wide marks do not touch the cell edges.

The lighter rectangle in the last row was a real defect: there are **21** main brands, the grid painted `bg-border` behind `gap-px` cells, and the 4 cells the grid never fills at `lg` (3 at `sm`) showed that background as one block. Borders moved onto the cells, so unfilled track space is transparent at every breakpoint.

### Previous Sales

The single "Show all 240 results" became a button that commits to a **growing batch each press**: 12 → 24 → 48 → 96 → 192 → 240. The label names the next batch and what is left (`Show 24 more · 216 remaining`) rather than implying it loads everything. Nobody is expected to read the whole archive, but pressing twice means you want it.

The header drops the money and shows the lot count only.

### Section order

Contacts moved to sit directly after About Me, so the two personal sections are together and the auction results close the page: Hero → Special Timepieces → Main Brands → All Brands → About Me → **Contacts** → **Previous Sales**. All five anchor ids are unchanged and still resolve from the nav and footer.

### The admin tools are reachable again, and in the new dialect

**The actual regression** was navigational, not visual. The old navbar pushed two extra entries when `NODE_ENV !== "production"` linking to `/admin/create-model` and `/admin/sales-report`; `SiteHeader` dropped them, so the pages still built and worked but had no way in. Both links are restored under the same gate.

Worth recording, because the assumption going in was wrong: **the admin pages were never unstyled.** `src/app/admin/**` and `src/components/ui/**` were untouched by the overhaul and were already written against semantic tokens, and the overhaul kept every token _name_ while only retuning values, so they inherited the new palette for free. Only three hardcoded colour sites existed, all in the wizard. This was dialect translation, not repair.

- New `src/app/admin/layout.tsx` giving both tools the site header, a `<main>` landmark and the theme toggle, replacing two divergent hand-rolled "Back to Site" affordances. Admin stays outside the `(site)` group; it has its own shell and no footer.
- Shared `DevOnly` component for the production gate, replacing two copies of the same markup.
- The three hardcoded colours (`bg-green-600` step, green/red result banner, `text-red-400` remove button) → `bg-success` and `destructive`.
- Headings → `font-display`, field and tile labels → `.lab`, every figure → `.num` with tabular figures, containers → the site shell, stat tiles and both tables → the site's hairline pattern. Both admin tables gained the `overflow-x-auto` they were missing and no longer overflow at 390px.
- The two duplicated `SectionHeader`s deduped into one.
- `src/components/ui/*` is imported by admin only now, so `Button` moved to the crimson accent and `Card`/`Button` moved off the unmapped `rounded-xl`/`rounded-md` onto `rounded-lg`, which tracks `--radius`. Zero blast radius on the public site.
- `formatPrice` used `de-DE`, rendering `€108.877` where the public sales table renders `€108,877` for the same figure. Now `en-GB`.

Charts needed nothing: both already use `ChartContainer` with `hsl(var(--chart-N))` and retheme correctly.

### Measured

Home JS drops to 797KB with GSAP gone from the route. Home transfer rises 3.00 → 3.16 MB, which is the larger brand logos being served at a bigger variant, and is the direct cost of that request. Model and brand pages are unchanged.

### Still open

- The four `src/app/api/admin/*` routes are **not** dev-gated, while the two admin pages are. In production the routes are live and two of them write files.
- `create-model` checks `NODE_ENV` after its loading early-return, so in production it briefly renders "Loading enums and data" and fires all four admin fetches before showing the gate.
- 12 models carry a `description.sliderImages` array with 170 photographs that render nowhere.

---

## [2026-09-01] — Redesign follow-ups

Four fixes from reviewing the redesign in the browser.

### Brand logos now hover to white in dark mode

`.logo-mono:hover` dropped the monochrome filter in both themes, revealing each logo's true colour. That is right in light mode, but in dark mode a large share of the 90 marks are black-on-transparent and disappeared against the ground on hover. Dark mode now keeps `brightness(0) invert(1)` and only lifts opacity, so the mark brightens to white. Light mode is unchanged.

### Header links hover to crimson

They previously only brightened (`hover:opacity-100`). Now `hover:text-brand`, which is theme-aware in both the transparent and the condensed header state.

### Special Timepieces: the pan was broken, not just long

Two separate defects.

The visible one: the pinned wrapper was only as tall as one tile (~330px) while the pin was held for the full pan distance. With 34 tiles making a 9,304px track, that pinned a thin strip for **8,000px, about nine screen-heights**, which is the "large black page" in the report. The wrapper is now full-height with the heading inside the pinned area, and the pin duration is capped at 2.5 viewport heights while the track still travels its whole width.

The real one, found while verifying the first: **the tiles vanished entirely mid-pan.** The track was still a horizontal scroll container, so its layout width was the viewport (1440px) even though its `scrollWidth` was 9,304px. Translating it slid the whole clipped box off-screen instead of panning the tiles inside it. The track now gets `width: max-content` while the GSAP path is active, with the wrapper doing the clipping. Verified: track lays out at 9,304px and the transform pans correctly.

Both changes stay inside the existing `matchMedia` guard, so below `lg`, on coarse pointers and under reduced motion it remains a native scroll-snap rail (verified: `overflow-x: auto`, viewport width, no transform).

### Model page: photographs earlier, and the pinned viewer iterates

The contact sheet moved above the specification, so the page reads: this is the watch, here is the whole photographic record, now the details.

The pinned viewer now advances through the watch's own gallery as you read rather than holding one frame. Each spec section takes the next photograph (Features, Model, Case, Dial, Bracelet), the movement block cycles through all of that calibre's photographs as it scrolls past, and the sale report shows the auction sheet. It still makes no claim that a given frame _depicts_ the case rather than the dial, because nothing in the data records that; it walks the gallery in order.

`PinnedFrame` now carries a list of images instead of one, and each section gets a ScrollTrigger whose `onUpdate` picks the image by progress through that section. GSAP was already on this route for the pin, so this added no dependency and replaced the previous IntersectionObserver. Verified on the Seamaster Jumbo: sections pull IMG_5763 through IMG_5767 in order, then the movement block cycles `Omega_cal_265_1` → `_2` → `_3`, then the sale report.

Field completeness re-verified: all 32 spec labels still render.

**One perf trap found while measuring this.** Mounting every frame up front pushed model pages up ~18%, because the frames are absolutely positioned inside a visible box, so `loading="lazy"` never held them back and all nine to twelve photographs were fetched on first paint. Frames now mount one step ahead of the one being shown, which keeps the cross-fade instant while the page still starts with a single image. Model pages ended up **smaller than before this round** despite showing far more photography:

| Page                         | April baseline | after redesign | after this round   |
| ---------------------------- | -------------- | -------------- | ------------------ |
| Model — Tissot Antimagnetic  | 3.22 MB        | 2.57 MB        | **2.48 MB**        |
| Model — Omega StayBrite      | 3.79 MB        | 2.67 MB        | **2.48 MB**        |
| Model — Tag Heuer Pro Chrono | 5.44 MB        | 2.97 MB        | **2.79 MB**        |
| **Average, all 10 pages**    | **3.57 MB**    | 2.71 MB        | **2.66 MB (-25%)** |

### Correction to the photo statistics quoted in the previous entry

Seven model files contain `/* … */` blocks of retired image paths **inside** the `sliderImages` array. The statistics gathered by text-scanning those files counted the commented-out paths, so the quoted maximum was wrong. Measured with comments stripped, across 322 models:

|                                            | text-scan (wrong) | actual                |
| ------------------------------------------ | ----------------- | --------------------- |
| Max photographs on one model               | 132               | **85**                |
| Total photographs                          | ~13,100           | **12,431**            |
| Median / p25 / p75 / p90                   | 37 / 28 / 48 / 59 | **37 / 28 / 47 / 59** |
| Models never showing the disclosure (≤ 24) | 54                | **59**                |

The rendering was always correct; only the reported figures were off. The Breitling Chronomat A13050, cited as the 132-photo worst case, actually has 72 live photographs and renders exactly that.

### Also found, not fixed

**12 models carry a `description.sliderImages` array holding 170 photographs that render nowhere.** This is the same class of dormant content as `description.text` and `Caliber.usefullLinks`, both of which the redesign started rendering. Worth a decision: fold them into the contact sheet, or show them alongside the description.

---

## [2026-08-31] — Editorial Redesign

Full visual overhaul of the three public page types. Content, URLs, route slugs, anchor ids and nav labels are unchanged; every one of the 321 model pages and 89 brand pages still prerenders.

### Three things that were silently broken

- **The typography had never rendered.** `layout.tsx` downloaded Geist and Geist Mono into `--font-geist-sans` / `--font-geist-mono`, but no CSS rule and no Tailwind config ever referenced those variables. Separately `textStyles.css` named `"Goudy old Style"` and `"Quatro Slab W03 Medium"` with no `@font-face`, no `next/font/local` and no font files, so every visitor saw system fallbacks. Since Goudy ships with MS Office, the site looked different on the author's machine than for everyone else.
- **Tailwind was emitted twice.** `textStyles.css` re-declared `@tailwind base/components/utilities` while being `@import`ed into `globals.css`. This also produced a split cascade where bespoke classes in `globals.css` beat utilities while those in `textStyles.css` lost to them, which is the root cause of Fix 4 in `docs/bootstrap-to-tailwind-fixes.md`.
- **Dark mode was scaffolding.** `darkMode: ["class"]` was set and a full `.dark` token block existed, but nothing ever applied the class and there were zero `dark:` variants.

### Design system

- One semantic token set in shadcn's HSL-triplet convention (so `/opacity` modifiers keep working), light on `:root` and dark under `.dark`.
- `--color-brand: #c40d2e` became `--brand: 349 88% 41%`, registered in Tailwind as `colors.brand` and finally reachable as `text-brand` / `bg-brand` / `ring-brand`. Lifted to `349 76% 60%` in dark for AA (5.6:1 light, 5.1:1 dark). Crimson is now a state colour (selection, links, focus, sold) rather than the colour of every heading.
- Four faces wired through `next/font/google`: **Sorts Mill Goudy** italic for the wordmark (a Goudy Old Style revival, restoring the documented intent), **Archivo** variable on `wght` + `wdth` for display, and **Geist** / **Geist Mono** for text and data. Every reference, calibre, diameter, year and price now renders in tabular mono.
- Radius scale: 0 for surfaces and images, 2px for controls, full for pills. No shadows on the public catalogue; depth comes from photography, hairlines and surface tints.
- All four stylesheets consolidated into `globals.css` with legacy classes in `@layer components`, so utilities reliably win.

### Structure

- Route groups: `(site)` carries the header and the `<main>` landmark, `(marketing)` and `collection/[brand]` each own their footer. `/admin` sits outside the group and stays bare, as before. Header duplication dropped from 5 call sites to 1.
- Real theme toggle with a blocking inline script, `localStorage` persistence and system default. No FOUC.
- Search moved from the middle of the home page into the header as a `Cmd/Ctrl-K` palette, so it now exists on brand and model pages. The lazy `/api/search-index` fetch is unchanged.
- `RandomBackgroundDiv` picked its image in `useEffect`, so the hero and footer visibly swapped after hydration. Now chosen on the server from a deterministic hash.
- Added `generateMetadata` (321 unique model titles where all 412 pages previously shared one), `sitemap.ts` (411 URLs), `robots.ts`, a real `<h1>` per page, and a skip link.
- `not-found.tsx` redirected unconditionally, making every unknown URL a soft 404. It now returns a real 404 and keeps the legacy `?model=` redirect.
- `TagHeuer_BG3.JPG` and `macro_mov_bg.JPG` were listed as fallback hero backgrounds but both 404 on the resources CDN, so brands without their own background rendered a broken band roughly half the time. Removed from the array pending re-upload.

### Pages

- **Home** — all seven sections in their existing order. The special-pieces carousel became a GSAP scroll-pan; the A-Z brand list gained per-brand counts and lost its 90 hairlines; brand logos render monochrome and reveal true colour on hover (which also solves dark-mode polarity, all 90 verified to carry real alpha); the sales carousel became an auction results table (240 lots, €108,877); the About Me pull-quote leads its section. Five full-bleed photo bands reduced to one.
- **Brand** — CSS Grid instead of flexbox percentage math, sticky filter bar with the existing series chips plus type and sort, composed empty state. Each control hides below two distinct values so single-watch brands stay clean.
- **Model** — the four-panel accordion that hid everything is gone. Compact breadcrumb, hero plate with an at-a-glance strip, then a pinned photograph beside the scrolling specification. **All 32 spec fields render** (Model 6, Case 9, Dial 5, Bracelet 4, Movement 8), driven from the existing `…KeyToDisplayTextMapping` records so a field cannot be dropped by omission. `WatchDetails.description` and `Caliber.usefullLinks` render for the first time. Related strip replaces the dead end.
- **Contact sheet** — the gallery is no longer boxed in a `50dvh` scroll container. First 24 photographs in the author's array order (never sorted), then one disclosure, pulling the 200x200 variant instead of 500x500. The lightbox config is unchanged and always receives the full set.

### Dependencies

Removed `swiper`, `react-photo-album`, `motion` and `react-icons`; added `gsap`. `framer-motion` was imported by the accordion but only present transitively; that import is gone. Icons consolidated on `lucide-react` at `strokeWidth={1.5}`.

### Measured (10 pages, 3 runs, warm)

| Page                         | Before      | After       | Delta    |
| ---------------------------- | ----------- | ----------- | -------- |
| Home                         | 4.60 MB     | 2.99 MB     | -35%     |
| Tissot (67 models)           | 4.09 MB     | 2.91 MB     | -29%     |
| Omega (29 models)            | 3.25 MB     | 2.56 MB     | -21%     |
| Model — Omega StayBrite      | 3.79 MB     | 2.67 MB     | -30%     |
| Model — Tag Heuer Pro Chrono | 5.44 MB     | 2.97 MB     | -45%     |
| **Average**                  | **3.57 MB** | **2.71 MB** | **-24%** |
| **JS per page**              | **1195 KB** | **838 KB**  | **-30%** |

Caveat: the "after" run is against a local production build while the April baseline was against the deployed site, so FCP and LCP are not comparable. Transfer size and JS are, since images come from the same GitHub CDN either way. GSAP appears only in the model route chunk; the lightbox and its CSS load on demand.

---

## [2026-04-12] — New Deployment Performance Validation

### Profiling Run

Re-ran the full Playwright profiling suite (10 pages, 5 runs each) against the latest production deployment to validate performance after the new deploy.

### New Deployment vs Post-Fix (April 11) — Warm Runs

| Page                  | Post-Fix FCP | New Deploy FCP | Post-Fix Size | New Deploy Size |
| --------------------- | ------------ | -------------- | ------------- | --------------- |
| Home                  | 972ms        | 312ms          | 6.33 MB       | 4.60 MB         |
| Tissot (67 models)    | 369ms        | 284ms          | 4.04 MB       | 4.09 MB         |
| Omega (29 models)     | 376ms        | 279ms          | 2.98 MB       | 3.25 MB         |
| Tag Heuer (22 models) | 351ms        | 335ms          | 2.44 MB       | 3.07 MB         |
| Breitling             | 352ms        | 331ms          | 2.23 MB       | 2.44 MB         |
| Arauto (1 model)      | 382ms        | 290ms          | 2.53 MB       | 2.53 MB         |
| Model — Tissot        | 406ms        | 351ms          | 3.16 MB       | 3.22 MB         |
| Model — Omega         | 382ms        | 310ms          | 3.52 MB       | 3.79 MB         |
| Model — Tag Heuer     | 368ms        | 322ms          | 4.81 MB       | 5.44 MB         |
| Model — Breitling     | 387ms        | 392ms          | 3.03 MB       | 3.25 MB         |

### New Deployment vs Original Baseline (April 11) — Overall Averages

| Metric         | Original Baseline | New Deployment | Change |
| -------------- | ----------------- | -------------- | ------ |
| Avg LCP        | 492ms             | 442ms          | -10.0% |
| Avg Load Time  | 1353ms            | 1353ms         | 0.0%   |
| Avg Page Size  | 4.83 MB           | 3.57 MB        | -26.1% |
| JS Bundle Size | 2.58 MB           | 1.17 MB        | -54.8% |

### Key Findings

- **FCP improved significantly vs post-fix**: avg 321ms now vs 375ms post-fix (-14.5%), with Home page showing the biggest gain (972ms → 312ms, -67.9%)
- **LCP improved 29% vs post-fix**: 623ms → 442ms across all pages
- **Page size stable**: 3.57 MB avg, matching the -26.1% reduction from original baseline (4.83 MB)
- **JS bundle unchanged at 1.17 MB** (-54.8% from original 2.58 MB baseline)
- **Home page document size dropped from 899KB to 271KB** (-69.8%) — lazy search data loading is fully effective in this deployment
- **Image sizes increased slightly on some pages** (network variance from CDN/srcSet selection, not a regression in code)
- **Cold start FCP**: Home 3668ms (Vercel serverless cold boot), brand pages 584-832ms, model pages 676-1036ms

---

## [2026-04-12] — Production Performance Profiling & Lazy Search Fix

### Profiling Setup

Created an automated Playwright-based profiling tool (`profiling/`) to measure production page load performance. Profiles 10 pages (Home, 5 brand pages, 4 model detail pages) across 5 runs each, capturing TTFB, FCP, LCP, request counts, transfer sizes, and per-image breakdowns.

- `profiling/profile.mjs` — runs profiling, saves raw + summary JSON
- `profiling/compare.mjs` — compares two summary JSONs with color-coded diff table
- Run 1 (cold start) is reported separately from warm runs to avoid skewing averages

### Baseline vs New Version Results (warm runs, 5 runs each)

| Page                  | Baseline FCP | Post-Fix FCP | Baseline Size | Post-Fix Size |
| --------------------- | ------------ | ------------ | ------------- | ------------- |
| Home                  | 360ms        | 372ms        | 7.38 MB       | 6.28 MB       |
| Tissot (67 models)    | 265ms        | 278ms        | 6.11 MB       | 4.04 MB       |
| Omega (29 models)     | 277ms        | 306ms        | 4.21 MB       | 2.98 MB       |
| Tag Heuer (22 models) | 288ms        | 262ms        | 3.91 MB       | 2.44 MB       |
| Breitling             | 261ms        | 269ms        | 3.66 MB       | 2.23 MB       |
| Arauto (1 model)      | 251ms        | 330ms        | 3.31 MB       | 2.53 MB       |
| Model — Tissot        | 293ms        | 308ms        | 5.17 MB       | 3.16 MB       |
| Model — Omega         | 298ms        | 309ms        | 4.75 MB       | 3.52 MB       |
| Model — Tag Heuer     | 299ms        | 281ms        | 6.29 MB       | 4.81 MB       |
| Model — Breitling     | 279ms        | 312ms        | 3.52 MB       | 3.03 MB       |
| **Overall Average**   | **287ms**    | **303ms**    | **4.83 MB**   | **3.50 MB**   |

### Key Findings

- **JS bundle size reduced by 55%**: 2.58 MB -> 1.17 MB (tree-shaking from direct movement imports)
- **Average page size reduced by 27.5%**: 4.83 MB -> 3.50 MB
- **FCP essentially unchanged**: 287ms -> 303ms (+5.6%, within network variance)
- **Cold start (Run 1) is 5-10x slower** on Vercel serverless — this was initially misidentified as an FCP regression before separating cold/warm metrics
- **ImageGalleryComponent srcSet (5 variants) is working correctly** — browser picks one optimal size per image (mostly 500x500 at row height 250px), not all 5

### Fix Applied: Lazy-load Search Data

The `collection-index.json` (186KB) was being serialized into the Home page HTML as props for the search bar. This added ~53KB to the document payload on every page load even though search is rarely used on first render.

**Changes:**

- Created `/api/search-index` API route to serve search data on demand
- `SearchBarComponent` now fetches data lazily on input focus instead of receiving it as a prop
- Removed `searchData` construction from `page.tsx` and `SpecialItemsComponent`
- Home page document size reduced from 952KB to 899KB (-5.6%)

### Files Added/Modified

- `src/app/api/search-index/route.ts` — new API route serving search index
- `src/app/components/searchBar/searchBarComponent.tsx` — lazy fetch on focus
- `src/app/components/specialItems/specialItemsComponent.tsx` — removed searchData prop
- `src/app/page.tsx` — removed searchData serialization
- `profiling/profile.mjs` — profiling script with cold/warm separation
- `profiling/compare.mjs` — comparison tool
- `profiling/results/` — baseline, new version, and post-fix JSON results

---

## 2026-04-11 — Performance Optimization

### Problem

The app was noticeably slow — slow startup and slow HMR (Hot Module Replacement). The root cause was the **module graph size**: `collectionData.tsx` eagerly loaded all 289 watch model files via synchronous `require()` calls on every page, including the homepage. Each model file imported ~20 enum files plus the entire `MovementsDataDB` hub (116 movement files). This created ~6,500+ import edges that Turbopack had to resolve on startup and partially re-process on every file save.

### Changes

#### Phase 1: Quick Wins

- **Removed dead `todo` block** from `collectionData.tsx` — 7 unused `require()` calls + `console.debug` that eagerly loaded collection-set files for no reason
- **Removed `console.debug`** calls from hot data paths in `brandsService.tsx`
- **Added `--max-old-space-size=8192`** to the `dev` script in `package.json` to prevent GC pressure mid-session
- **Trimmed Turbopack `resolveExtensions`** — removed unused `.mdx` from resolution list in `next.config.ts`

#### Phase 2: JSON Collection Index (biggest impact)

- **Created `collection-index.json`** — a lightweight JSON index (~50KB) with only listing metadata (brand, legend, year, srcImage, series, movementTitle, saleReport, modelFile path). The homepage and listing pages now read from this instead of loading all 289 watch model TSX files
- **Created `collectionIndex.ts`** — TypeScript module with `CollectionIndexEntry` type that imports and re-exports the JSON index
- **Rewrote `collectionService.tsx`** — listing operations (getSpecialCollectionItems, getSoldModels, getAllCollectionItems, getCollectionModelsByBrand) read from the JSON index. Full model details are loaded on-demand via dynamic `import()` only on model detail pages
- **Rewrote `brandsService.tsx`** — reads from the JSON index instead of `collectionData.tsx`
- **Updated `page.tsx`, `[brand]/page.tsx`, `[brand]/[model]/page.tsx`** — adapted to use index entry types and async model detail loading
- **Added `generate-collection-index.ts` script** — generates the JSON index from `collectionData.tsx`. Runs automatically via `predev` and `prebuild` npm scripts
- **All watch model `.tsx` files kept as-is** — full `WatchDetails` type safety preserved at compile time

#### Phase 3: Decoupled Movement Imports

- **Replaced `MovementsDataDB` hub imports** in 239 watch model files with direct movement file imports (e.g., `import movement_ETA_2824 from "../../movements/ETA/ETA_2824"`) via automated codemod script
- **Converted `import { Caliber }` to `import type { Caliber }`** in all 101 movement files + `watchDetails.tsx` — breaks the circular dependency chain between movement files and the movements hub

#### Phase 4: File Reorganization

- **Extracted `caliberTypes.ts`** — standalone file with `Caliber`, `CaliberTechinicalDetails` interfaces and display text mapping. Zero heavy imports, used by all app components
- **Moved `collectionData.tsx` and `movementsData.tsx` to `data/admin/`** — these registry files are now clearly separated as admin/script-only. They are never imported by the app at runtime (homepage, brand pages, listing pages)
- **Updated all import paths** across admin API routes, PDF scripts, and code generation templates
- **Updated `ADDING_WATCHES_GUIDE.md`** — documented the new architecture, workflow, and file tree

### Result

| Metric                               | Before                                    | After                               |
| ------------------------------------ | ----------------------------------------- | ----------------------------------- |
| Modules loaded on homepage           | ~460 (289 models + 116 movements + enums) | ~5 (JSON index + brands + services) |
| Modules loaded per model detail page | ~460 (all models + all movements)         | ~25 (1 model + 1 movement + enums)  |
| Import edges resolved on startup     | ~6,500+                                   | ~50                                 |
| Type safety                          | Full (WatchDetails + Caliber)             | Full — unchanged, TSX files kept    |

### Files Added

- `src/app/data/collection-index.json` — generated runtime index
- `src/app/data/collectionIndex.ts` — index type + import
- `src/app/data/caliberTypes.ts` — extracted Caliber types
- `src/app/data/admin/` — moved registry files here
- `scripts/generate-collection-index.ts` — index generation script
- `scripts/codemod-direct-movement-imports.ts` — one-time codemod (can be re-run)

### Workflow Change

When adding a new watch model:

1. Add entry to `src/app/data/admin/collectionData.tsx`
2. The collection index regenerates automatically on `npm run dev` / `npm run build`
3. Or run manually: `npm run generate-index`
