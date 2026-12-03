import { execFileSync } from "child_process";
import fs from "fs";

import { RESOURCES_DIR } from "../src/app/admin/resourcesDir";
import CollectionItemsDB from "../src/app/data/admin/collectionData";
import { brandsDB } from "../src/app/data/brands";
import type { WatchDetails } from "../src/app/data/watchDetails";
import { getSaleReportImage } from "../src/app/services/commonFunctions";
import { importsMovementFile, modelFileByKey, registeredCalibreSlugs } from "./collectionSource";

/**
 * The catalogue checks tsc cannot make.
 *
 *   npm run check:data            fails (exit 1) on any problem below
 *   npm run check:data -- --list  also names the models that still carry the
 *                                 deprecated description block
 *
 * Every rule is something that renders wrong or breaks a page on the site, for
 * the watches the site shows. Hidden (commented-out) entries are not checked.
 *
 * The photo rules read the MWatchCollectionResources checkout beside this repo
 * (or WATCH_RESOURCES_DIR), through git: a photo must be committed and pushed
 * under its exact name, because the site loads it from GitHub raw, which is
 * case-sensitive where Windows is not. Without the checkout (CI) they are
 * skipped.
 */

const list = process.argv.includes("--list");

const problems: { rule: string; where: string; detail: string }[] = [];
const fail = (rule: string, where: string, detail: string) =>
  problems.push({ rule, where, detail });

const keyToModelFile = modelFileByKey();
const slugOf = registeredCalibreSlugs();
const brandNames = new Set(brandsDB.map((b) => b.name));
const PLACEHOLDER = /\bIMG_[A-Z]{4}\b/;
const today = new Date();

/** "DD/MM/YYYY", a real calendar day, not in the future. */
function badSaleDate(date: string): string | null {
  const m = date.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!m) return "is not DD/MM/YYYY";
  const [d, mo, y] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const day = new Date(Date.UTC(y, mo - 1, d));
  if (day.getUTCFullYear() !== y || day.getUTCMonth() !== mo - 1 || day.getUTCDate() !== d)
    return "is not a real date";
  if (day > today) return "is in the future";
  return null;
}

// Each photo the site shows, with the first model or brand that uses it.
const photos = new Map<string, string>();
const addPhoto = (src: string | undefined, where: string) => {
  if (src && !photos.has(src)) photos.set(src, where);
};

const deprecated: string[] = [];

for (const [key, entry] of Object.entries(CollectionItemsDB)) {
  const modelFile = keyToModelFile[key];
  const where = modelFile ?? `"${key}"`;
  const details: WatchDetails = entry.href.default;

  // ── Registry ──────────────────────────────────────────────────────────
  // The URL is the legend and the index is keyed by the key, so they must agree.
  if (key !== entry.legend)
    fail("registry", where, `key "${key}" differs from legend "${entry.legend}"`);
  if (!modelFile)
    fail("registry", where, 'no require("../watchModels/...") line found under its key');
  if (!brandNames.has(entry.brand))
    fail("registry", where, `brand "${entry.brand}" has no brandsDB record, so its page is a 404`);
  const movement = details.technicalData?.movement;
  if (modelFile && !(movement && slugOf.has(movement)) && importsMovementFile(modelFile))
    fail("registry", where, `movement "${movement?.title}" is a file but not in MovementsDataDB`);

  // ── Photos named in the data ──────────────────────────────────────────
  const gallery = details.sliderImages ?? [];
  for (const src of [entry.srcImage, entry.hoverSrc, ...gallery].filter(Boolean) as string[]) {
    if (PLACEHOLDER.test(src)) fail("placeholder photo", where, src);
  }
  if (!gallery.includes(entry.srcImage))
    fail("cover", where, `cover is not in sliderImages: ${entry.srcImage}`);
  if (entry.hoverSrc && !gallery.includes(entry.hoverSrc))
    fail("cover", where, `hover is not in sliderImages: ${entry.hoverSrc}`);

  // ── Sale ──────────────────────────────────────────────────────────────
  if (details.saleReport) {
    const bad = badSaleDate(details.saleReport.date);
    if (bad) fail("sale date", where, `"${details.saleReport.date}" ${bad}`);
  }

  // ── Year ──────────────────────────────────────────────────────────────
  // The registry year is the one the site sorts and filters by.
  const year = String(entry.year);
  if (!details.title.startsWith(`${year} `))
    fail("year", where, `title "${details.title}" does not start with ${year}`);
  const productionYear = details.technicalData?.information?.productionYear ?? "";
  if (!productionYear.includes(year))
    fail("year", where, `productionYear "${productionYear}" does not include ${year}`);

  if (details.description) deprecated.push(where);

  // ── Photos the site loads ─────────────────────────────────────────────
  addPhoto(entry.srcImage, where);
  addPhoto(entry.hoverSrc, where);
  gallery.forEach((src) => addPhoto(src, where));
  movement?.sliderImages?.forEach((src) => addPhoto(src, where));
  if (details.saleReport) addPhoto(getSaleReportImage(entry.srcImage), where);
}

const visibleBrands = new Set(Object.values(CollectionItemsDB).map((e) => e.brand));
for (const brand of brandsDB) {
  if (visibleBrands.has(brand.name)) addPhoto(brand.logoImg, `brand ${brand.name}`);
}

// ── Photos in the resources repo ────────────────────────────────────────
function resourcesGit(...args: string[]): string[] {
  const out = execFileSync("git", ["-C", RESOURCES_DIR, "-c", "core.quotepath=false", ...args], {
    encoding: "utf-8",
    maxBuffer: 256 * 1024 * 1024,
    stdio: ["ignore", "pipe", "ignore"],
  });
  return out.split("\0").filter(Boolean);
}

let photoNote: string;
if (!fs.existsSync(RESOURCES_DIR)) {
  photoNote = `photo checks skipped: no resources checkout at ${RESOURCES_DIR}`;
} else {
  // Exact names, as GitHub raw serves them.
  const tracked = new Set(resourcesGit("ls-files", "-z"));
  // Uncommitted (staged, changed or untracked) and committed-but-unpushed.
  const notPushed = new Set<string>();
  const status = resourcesGit("status", "--porcelain", "-z", "--untracked-files=all");
  for (let i = 0; i < status.length; i++) {
    notPushed.add(status[i].slice(3));
    if (/^[RC]/.test(status[i])) i++; // a rename carries its old path as the next record
  }
  let upstream = true;
  try {
    resourcesGit("diff", "--name-only", "-z", "@{upstream}", "HEAD").forEach((p) =>
      notPushed.add(p),
    );
  } catch {
    upstream = false;
  }

  const missing = new Map<string, string[]>();
  const unpushed = new Map<string, string[]>();
  const add = (m: Map<string, string[]>, where: string, src: string) =>
    m.set(where, [...(m.get(where) ?? []), src]);

  for (const [src, where] of photos) {
    if (notPushed.has(src)) add(unpushed, where, src);
    else if (!tracked.has(src)) add(missing, where, src);
  }
  const sample = (srcs: string[]) =>
    `${srcs.length} ${srcs.length === 1 ? "photo" : "photos"}: ${srcs.slice(0, 3).join(", ")}${srcs.length > 3 ? ", ..." : ""}`;
  for (const [where, srcs] of missing)
    fail(
      "photo missing",
      where,
      `not in the resources repo under this exact name, ${sample(srcs)}`,
    );
  for (const [where, srcs] of unpushed)
    fail("photo not pushed", where, `push MWatchCollectionResources first, ${sample(srcs)}`);

  photoNote = `${photos.size} photos checked in ${RESOURCES_DIR}`;
  if (!upstream) photoNote += " (no upstream branch, so unpushed commits were not checked)";
}

// ── Report ──────────────────────────────────────────────────────────────
const watches = Object.keys(CollectionItemsDB).length;
console.log(`check:data: ${watches} watches; ${photoNote}`);

if (deprecated.length) {
  console.log(
    `note: ${deprecated.length} models still carry the deprecated description block, which the site never shows` +
      (list ? `:\n  ${deprecated.join("\n  ")}` : " (--list names them)"),
  );
}

if (problems.length === 0) {
  console.log("OK, no problems.");
} else {
  const rules = [...new Set(problems.map((p) => p.rule))];
  console.log(`\nFAIL, ${problems.length} ${problems.length === 1 ? "problem" : "problems"}:`);
  for (const rule of rules) {
    const own = problems.filter((p) => p.rule === rule);
    console.log(`\n  ${rule} (${own.length})`);
    for (const p of own) console.log(`    ${p.where}: ${p.detail}`);
  }
  process.exitCode = 1;
}
