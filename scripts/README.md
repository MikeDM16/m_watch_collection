# scripts/

Every command at a glance, and the local-only data to back up: [`OPERATIONS.md`](../OPERATIONS.md).

Three unrelated groups live here: build-time codegen that runs against **this** repo,
a photo pipeline that runs against the **MWatchCollectionResources** repo, and the
sales margin pipeline, which reads a private workbook and writes only to the
gitignored `.sales/` folder.

## Sales margin pipeline (private, run by hand)

`npm run sales:sync` links every catalogue sale to its section of the private sales
ledger (`OneDrive/Documentos/Excel Miguel/Relogios - Vendas.xlsx`, outside the repo) and computes real cost, profit
and margin for the local sales report. Nothing it produces is ever committed or
bundled. See [`sales/README.md`](sales/README.md).

## Chrono24 market values (private, run by hand)

A bookmark in your own Chrome exports Chrono24's Watch Collection (estimates, purchase
data, value history), then `npm run chrono24:sync` links it to the ledger's watches
(`.ledger/market.json`) and writes the valuation report PDFs (Portuguese and English) for
insurance. See [`chrono24/README.md`](chrono24/README.md).

## Codegen (this repo, driven by npm)

| Script                         | Run via                                                                             | What it does                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------------ | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generate-collection-index.ts` | `npm run generate-index` — also `predev` and `prebuild`, so it is usually automatic | Rebuilds `src/app/data/collection-index.json` (the runtime data source) and `collectionModules.generated.ts` (one literal `import()` per model, which is what keeps the bundler from emitting a 343-file context module) from `data/admin/collectionData.tsx`. Also writes `src/app/data/movement-index.json`, the registered calibres (`data/admin/movementsData.tsx`) that a visible watch uses, which is what /movements lists, and `movementSlug` on each index entry. Run it after editing collectionData or a movement. |
| `generate-pdf-book.tsx`        | `npm run generate-pdf`                                                              | Renders the collection to a PDF book. Output is gitignored (`*.pdf`).                                                                                                                                                                                                                                                                                                                                                                                                                                                         |

## Dev server guard (this repo, driven by npm)

`dev-lock.ts` reads `.next/dev/lock`, where `next dev` records its PID and port.
`npm run dev:clean` runs it as `clean`: stop the dev server if it is still
answering, then delete `.next`. `prebuild` runs it as `check`: refuse to build
while a dev server is up. Deleting `.next` under a live server, or building
beside one, leaves that server 404ing every route it has not compiled yet
(every model page, in practice).

## Photo pipeline (MWatchCollectionResources, run by hand)

The photos are not in this repo. Commit the resources repo before running any of
these — they edit in place, and `git diff` is the only undo.

One command runs all three steps on a folder, in order:

```bash
npm run photos -- "<folder>"
```

For a folder under `public/assets/Images` it takes the brand folder from the
path (or uses `--journal` for a folder under `Images/Journal`); for a staging
folder elsewhere it stops after step 2. Python packages: `pip install -r
requirements.txt` at the repo root. Python comes from PATH, or `PYTHON`.

Each step also runs on its own, with the folder as a required argument:

```bash
python scripts/images/1_clean_jpg.py  <folder>          # HEIC/PNG/... -> clean, metadata-free .JPG
python scripts/images/2_make_variants.py <folder>       # write the 200/500/800/1200 variants
python scripts/images/3_list_images.py <Brand> <folder> # print the sliderImages array to paste
```

1. **`1_clean_jpg.py`** — re-encodes everything to JPEG with an UPPERCASE `.JPG`
   extension, baking in EXIF orientation and stripping all metadata (including
   iOS Live Photo payloads). Needs `pillow-heif` for iPhone HEIC input.
2. **`2_make_variants.py`** — writes the four square variants beside each photo and
   gives the full-size original one recompression pass. Safe to re-run: existing
   variants are skipped, and the original is only rewritten if it actually shrinks.
3. **`3_list_images.py`** — prints the `sliderImages` array for a model file. Lists
   originals only; the generated variants are filtered out.
   With `--journal <folder>` it prints a Journal entry's `photos` and `sections`
   instead (square photos as just `{ src }`, any other with its pixel size), the folder's own photos as the
   highlights and each subfolder as a section. Run it on the originals first to
   read the EXIF date that step 1 strips. See `JOURNAL_GUIDE.md`.

All three are safe to re-run. Step 1 skips files it has already cleaned and never
touches step 2's variants — without that it would re-encode q70 thumbnails at q95,
inflating them ~50% per pass. Step 2 skips variants that are newer than their
source, and only rewrites an original that actually shrinks.

### The naming rules are load-bearing

The site never lists variants anywhere. It stores the original path and rebuilds
the variant filename at render time — `getImgURLForSizeType` in
`src/app/services/commonFunctions.tsx`, resolved by `src/app/services/imageLoader.ts`.

That means a filename with a **lowercase extension** or a **second dot** silently
resolves to a file that does not exist, and GitHub raw 404s rather than guessing.
Step 1 normalises the case; step 2 refuses to process anything that slipped
through and tells you which files to fix. Do not "fix" that by loosening the guard.

### All four sizes are in use

`200x200` (ContactSheet tiles, SearchPalette, SalesResults), `500x500` (slider, and
the 2x source for 200px tiles), `800x800` (WatchTile grid, gallery, social cards),
`1200x1200` (model hero, LightboxViewer). Dropping one to save space in the
resources repo breaks whichever surface used it. `saleReport.JPG` is the one
exception — it is served full-size and deliberately has no variants.

### Social cards (`npm run cards`)

The picture a shared link shows: one 1200x630 JPEG per published model, per
Journal entry and per brand with a watch on the site, drawn by
`scripts/cards/make-cards.tsx` from the local `800x800` variants (a brand's from
its logo) into `public/assets/Cards/` of the resources repo. Each page's og:image
points at its card on GitHub raw, so Vercel never draws or serves one.

Run it after `2_make_variants.py`, whenever a watch or Journal entry is published
or its name, year, movement or cover changes (a brand card shows the brand's
watch count and years, so a new watch changes its brand's card too), then push the resources repo before
deploying the site. A page deployed before its card is pushed shares a 404.

It regenerates the collection index first, writes only the cards whose bytes
changed, deletes cards whose model, entry or brand is gone, and lists anything
skipped for a missing photo or logo. About a minute and a half for every card.
