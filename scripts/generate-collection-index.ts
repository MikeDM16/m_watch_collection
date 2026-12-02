import fs from "fs";
import path from "path";
import prettier from "prettier";

import CollectionItemsDB from "../src/app/data/admin/collectionData";
import { MovementsDataDB } from "../src/app/data/admin/movementsData";
import type { Caliber } from "../src/app/data/caliberTypes";
import { toMovementKind, type MovementKind } from "../src/app/data/movementKind";
import { CaliberBrandsEnum } from "../src/app/enums/caliberEnums";

// Read collectionData.tsx as text to extract require("./watchModels/...") paths
const dataFilePath = path.resolve(__dirname, "../src/app/data/admin/collectionData.tsx");
const fileContent = fs.readFileSync(dataFilePath, "utf-8");

// Both outputs are committed, and lint-staged runs prettier over *.ts and *.json
// on the way in. Writing them raw left the committed copy formatted and a fresh
// run unformatted — the drift CI's "generated files are up to date" step catches.
// Format here so what the generator writes is already what prettier would.
//
// Unchanged output is not written at all. The model editor runs this on every
// save that touches the collection, under a running dev server, and a rewrite
// of identical bytes would still invalidate every module that imports them.
async function writeFormatted(filePath: string, contents: string) {
  const options = await prettier.resolveConfig(filePath);
  const formatted = await prettier.format(contents, { ...options, filepath: filePath });
  if (fs.existsSync(filePath) && fs.readFileSync(filePath, "utf-8") === formatted) return;
  fs.writeFileSync(filePath, formatted);
}

// Parse key -> modelFile mapping by scanning lines sequentially
const keyToModelFile: Record<string, string> = {};
let currentKey = "";
for (const line of fileContent.split("\n")) {
  const keyMatch = line.match(/^\s+"([^"]+)":\s*\{/);
  if (keyMatch) currentKey = keyMatch[1];
  const reqMatch = line.match(/require\("\.\.?\/watchModels\/([^"]+)"\)/);
  if (reqMatch && currentKey) {
    keyToModelFile[currentKey] = reqMatch[1];
    currentKey = "";
  }
}

// Build the lightweight index
interface CollectionIndexEntry {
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
  movementSlug: string | null;
  movementKind: MovementKind | null;
  saleReport: { price: number; date: string; url?: string } | null;
  returned: boolean;
  sold: boolean;
  modelFile: string;
}

// ── Movements ─────────────────────────────────────────────────────────
//
// A model imports its movement file directly, and so does the registry, so
// under tsx (CommonJS, one instance per module) a registered calibre is the
// very same object in both. Identity is the match: titles repeat ("Valjoux
// 7750" exists at 17 and 25 jewels) and derived files are copies, not refs.
// The registry key is the calibre's public slug; for an alias (FE_233 and
// FE_233_69 are one object) the first key wins. Inline movements, written as
// a plain object in the model file, match nothing and are not listed.
const toSlug = (key: string) => key.toLowerCase().replace(/_/g, "-");
const slugOf = new Map<Caliber, string>();
for (const [key, caliber] of Object.entries(MovementsDataDB)) {
  if (!slugOf.has(caliber)) slugOf.set(caliber, toSlug(key));
}

// The maker's anchor on /movements: its CaliberBrandsEnum key ("eta", "as",
// "dubois-depraz"), stable if the display name is reworded.
const makerSlug = (maker: string) =>
  (Object.entries(CaliberBrandsEnum).find(([, v]) => v === maker)?.[0] ?? maker)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

interface MovementIndexEntry extends Caliber {
  slug: string;
  maker: string;
  makerSlug: string;
}

const usedCalibers = new Map<string, Caliber>();
const modelsDir = path.resolve(__dirname, "../src/app/data/watchModels");

const index: Record<string, CollectionIndexEntry> = {};

for (const [key, entry] of Object.entries(CollectionItemsDB)) {
  const details = entry.href.default;
  const modelFile = keyToModelFile[key];

  if (!modelFile) {
    console.warn(`No modelFile path found for key: "${key}"`);
    continue;
  }

  const movement: Caliber | undefined = details.technicalData?.movement;
  const movementSlug = (movement && slugOf.get(movement)) ?? null;
  if (movement && movementSlug) {
    usedCalibers.set(movementSlug, movement);
  } else {
    // `movement: someImport,` means a movement file, so it should have matched
    // the registry. An inline movement is an object literal and is expected.
    const source = fs.readFileSync(path.join(modelsDir, `${modelFile}.tsx`), "utf-8");
    if (/^\s*movement:\s*[A-Za-z_$][\w$]*\s*,/m.test(source)) {
      console.warn(`Movement of "${key}" is not in MovementsDataDB, so it has no /movements page`);
    }
  }

  index[key] = {
    brand: entry.brand,
    legend: entry.legend,
    year: entry.year,
    type: entry.type,
    srcImage: entry.srcImage,
    hoverSrc: entry.hoverSrc ?? null,
    specialCollectionItem: entry.specialCollectionItem ?? false,
    collectionSet: entry.collectionSet ?? false,
    series: details.technicalData?.information?.series ?? "",
    movementTitle: details.technicalData?.movement?.title ?? "",
    movementSlug,
    // The watch's own type, for /collection's filter: inline movements have it too.
    movementKind: toMovementKind(details.technicalData?.information?.movementType),
    saleReport: details.saleReport
      ? {
          price: details.saleReport.price,
          date: details.saleReport.date,
          url: details.saleReport.url,
        }
      : null,
    returned: details.returned === true,
    sold: details.sold === true,
    modelFile,
  };
}

const outputPath = path.resolve(__dirname, "../src/app/data/collection-index.json");

// Only calibres a visible watch uses, in the order /movements shows them:
// maker A to Z, then title with numbers compared as numbers. Which watches
// use each one is not stored here; `movementSlug` above is the one source.
const byName = (a: string, b: string) =>
  a.localeCompare(b, "en", { sensitivity: "base", numeric: true });
const movementIndex: MovementIndexEntry[] = [...usedCalibers.entries()]
  .map(([slug, c]) => ({
    slug,
    maker: c.details.manufacturer,
    makerSlug: makerSlug(c.details.manufacturer),
    title: c.title,
    details: c.details,
    sliderImages: c.sliderImages ?? [],
    ...(c.description ? { description: c.description } : {}),
    ...(c.usefullLinks && Object.keys(c.usefullLinks).length > 0
      ? { usefullLinks: c.usefullLinks }
      : {}),
  }))
  .sort((a, b) => byName(a.maker, b.maker) || byName(a.title, b.title) || byName(a.slug, b.slug));

const movementOutputPath = path.resolve(__dirname, "../src/app/data/movement-index.json");

// ── Explicit module map ───────────────────────────────────────────────
//
// collectionService used to load a model with
//   await import(`../data/watchModels/${entry.modelFile}`)
// A template literal makes the bundler emit a *context module* covering every
// file the pattern could ever match — all 343 of them — which is what made the
// model route slow to compile and flaky in dev. Every specifier below is a
// literal, so each model is its own resolvable chunk and no context module is
// created.
const modulePaths = [...new Set(Object.values(index).map((e) => e.modelFile))].sort();

const moduleMap = `// AUTO-GENERATED by scripts/generate-collection-index.ts. Do not edit.
//
// One static import() per model file. Written from the same pass that builds
// collection-index.json, so the two cannot drift. Regenerate with
// \`npm run generate-index\`; predev and prebuild both do it for you.

import type { WatchDetails } from "./watchDetails";

export const modelLoaders: Record<string, () => Promise<{ default: WatchDetails }>> = {
${modulePaths.map((p) => `  ${JSON.stringify(p)}: () => import(${JSON.stringify(`./watchModels/${p}`)}),`).join("\n")}
};

// Every model file in the index, as a type. Journal entries point at watches
// through it, so a typo, a renamed file or a watch hidden from collectionData
// fails \`npm run typecheck\` instead of rendering a dead link.
export type ModelFile =
${modulePaths.map((p) => `  | ${JSON.stringify(p)}`).join("\n")};
`;

const moduleMapPath = path.resolve(__dirname, "../src/app/data/collectionModules.generated.ts");

async function main() {
  await writeFormatted(outputPath, JSON.stringify(index, null, 2));
  console.log(`Generated collection index: ${Object.keys(index).length} entries → ${outputPath}`);

  await writeFormatted(moduleMapPath, moduleMap);
  console.log(`Generated module map:      ${modulePaths.length} loaders → ${moduleMapPath}`);

  await writeFormatted(movementOutputPath, JSON.stringify(movementIndex, null, 2));
  const makers = new Set(movementIndex.map((m) => m.makerSlug)).size;
  const linked = Object.values(index).filter((e) => e.movementSlug).length;
  console.log(
    `Generated movement index:  ${movementIndex.length} calibres, ${makers} makers, ` +
      `${linked} of ${Object.keys(index).length} watches linked → ${movementOutputPath}`,
  );
}

void main();
