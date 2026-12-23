/**
 * catalogue.ts — what the label editor offers: every watch model file
 * (hidden ones included), each turned into a label's starting text, plus the
 * brands, case materials, movement types and calibres to choose from.
 *
 * The starting text is short on purpose ("Mechanical Winding" → "Mechanical",
 * "Junghans Cal. J86" → "Junghans J86", "15 (Fifteen) Jewels" → "15 jewels",
 * "18000 A/h" → "18,000 A/h"); the editor is where it gets its final wording.
 * Nothing here writes to the catalogue.
 */

import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";

import { MovementsDataDB } from "../../src/app/data/admin/movementsData";
import { brandsDB } from "../../src/app/data/brands";
import type { Caliber } from "../../src/app/data/caliberTypes";
import type { WatchDetails } from "../../src/app/data/watchDetails";
import { CaseMaterialEnum } from "../../src/app/enums/caseMaterialEnum";
import { MovementWatchTypeEnum } from "../../src/app/enums/movementWatchTypeEnum";
import { LABEL_ONLY_LOGOS, logoFile } from "./logos";
import type { LabelEntry } from "./sheet";

const MODELS_DIR = path.join(process.cwd(), "src", "app", "data", "watchModels");

export interface CatalogueModel {
  /** `Roamer/Roamer_Louvre_Cushion_1963`: the file under watchModels/, no extension. */
  file: string;
  title: string;
  label: LabelEntry;
}

export interface CalibreOption {
  calibre: string;
  jewels: string;
  beat: string;
}

export interface Catalogue {
  models: CatalogueModel[];
  /** Brands with a logo in the resources checkout. */
  brands: string[];
  materials: string[];
  movementTypes: string[];
  calibres: CalibreOption[];
}

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

/** "Stainless Steel - Gold Plated 20 µm" → "Stainless Steel · Gold Plated 20 µm" (the catalogue's capitals kept). */
export function shortMaterial(s: string): string {
  return s
    .trim()
    .replace(/\s+-\s+/g, " · ")
    .replace(/\s+/g, " ");
}

/** "Mechanical Winding" → "Manual-wind" (the labels' word for it); "Automatic (Self-Winding)" → "Automatic". */
export function shortMovementType(s: string): string {
  return s
    .replace(/\s*\(.*\)\s*/g, "")
    .replace(/\s+Winding$/i, "")
    .replace(/^Mechanical$/i, "Manual-wind")
    .trim();
}

/**
 * "Junghans Cal. J86" → "Junghans J86"; asides in brackets go
 * ("MST (Meyer & Stüdeli) 450" → "MST 450", "A. Schild 1130 (15 Jewels)" →
 * "A. Schild 1130") but a base calibre stays ("Longines L263.2 (ETA 955.412)").
 */
export function shortCalibre(title: string): string {
  return title
    .replace(/\bCal\.\s*/g, "")
    .replace(/\s*\(([^)]*)\)/g, (all, inside: string) =>
      /\d/.test(inside) && !/jewel/i.test(inside) ? all : "",
    )
    .replace(/\s+/g, " ")
    .trim();
}

/** "15 (Fifteen) Jewels" → "15 jewels"; nothing for 0 or when it is not a number. */
export function shortJewels(s: string | undefined): string {
  const n = Number(s?.match(/^\s*(\d+)/)?.[1] ?? 0);
  return n > 0 ? `${n} ${n === 1 ? "jewel" : "jewels"}` : "";
}

/** "18000 A/h" → "18,000 A/h"; nothing for other units (quartz). */
export function shortBeat(s: string | undefined): string {
  const n = s?.match(/(\d[\d,.\s]*)\s*A\/h/i)?.[1]?.replace(/[^\d]/g, "");
  return n ? `${Number(n).toLocaleString("en-US")} A/h` : "";
}

/** "1963 Roamer Louvre Cushion" → "Louvre Cushion"; " - " becomes an en dash, " – ". */
export function shortModel(title: string, brand: string): string {
  let rest = title.replace(/^\s*\d{4}\s+/, "").trim();
  const words = rest.split(/\s+/);
  for (let n = words.length - 1; n >= 1; n--) {
    if (norm(words.slice(0, n).join(" ")) === norm(brand)) {
      rest = words.slice(n).join(" ");
      break;
    }
  }
  return rest.replace(/\s+-\s+/g, " – ");
}

/** A numbered title ends in "Limited Edition Nº 457 of 1000": the label prints it as its own row (EDITION  Nº 457 of 1000). */
const EDITION = /\s+(Limited Edition Nº \d+ of \d+)\s*$/;

function labelFrom(details: WatchDetails, file: string): LabelEntry {
  const { information, case: c, movement } = details.technicalData;
  const year =
    information.productionYear?.match(/\d{4}/)?.[0] ?? details.title.match(/^\d{4}/)?.[0] ?? "";
  const edition = details.title.match(EDITION)?.[1];
  return {
    source: file,
    brand: information.brand,
    year,
    model: shortModel(details.title.replace(EDITION, ""), information.brand),
    ...(edition ? { edition } : {}),
    size: c?.diameter ?? "",
    material: c?.material ? shortMaterial(c.material) : "",
    movement: shortMovementType(information.movementType || movement?.details?.type || ""),
    calibre: movement?.title ? shortCalibre(movement.title) : "",
    jewels: shortJewels(movement?.details?.jewels),
    beat: shortBeat(movement?.details?.frequency),
    logoScale: 1,
  };
}

function modelFiles(): string[] {
  const out: string[] = [];
  for (const brandDir of fs.readdirSync(MODELS_DIR, { withFileTypes: true })) {
    if (!brandDir.isDirectory()) continue;
    for (const f of fs.readdirSync(path.join(MODELS_DIR, brandDir.name))) {
      if (f.endsWith(".tsx") && !/BrandSeries\.tsx$/.test(f))
        out.push(`${brandDir.name}/${f.slice(0, -4)}`);
    }
  }
  return out.sort();
}

function isWatchDetails(x: unknown): x is WatchDetails {
  const d = x as WatchDetails | undefined;
  return !!d && typeof d.title === "string" && !!d.technicalData?.information;
}

export async function loadCatalogue(): Promise<Catalogue> {
  const models: CatalogueModel[] = [];
  const skipped: string[] = [];
  for (const file of modelFiles()) {
    try {
      const mod = await import(pathToFileURL(path.join(MODELS_DIR, `${file}.tsx`)).href);
      const details: unknown = mod.default?.default ?? mod.default;
      if (!isWatchDetails(details)) {
        skipped.push(file);
        continue;
      }
      models.push({ file, title: details.title, label: labelFrom(details, file) });
    } catch {
      skipped.push(file);
    }
  }
  if (skipped.length)
    console.warn(`  ${skipped.length} model files not read: ${skipped.join(", ")}`);

  const brands = [...brandsDB.map((b) => b.name), ...Object.keys(LABEL_ONLY_LOGOS)]
    .filter((name) => logoFile(name))
    .sort((a, b) => a.localeCompare(b));

  const calibres = new Map<string, CalibreOption>();
  for (const m of Object.values(MovementsDataDB) as Caliber[]) {
    if (!m?.title) continue;
    const calibre = shortCalibre(m.title);
    calibres.set(calibre, {
      calibre,
      jewels: shortJewels(m.details?.jewels),
      beat: shortBeat(m.details?.frequency),
    });
  }
  for (const m of models) {
    const { calibre, jewels, beat } = m.label;
    if (calibre && !calibres.has(calibre)) calibres.set(calibre, { calibre, jewels, beat });
  }

  return {
    models: models.sort(
      (a, b) => a.label.brand.localeCompare(b.label.brand) || a.title.localeCompare(b.title),
    ),
    brands,
    materials: [...new Set(Object.values(CaseMaterialEnum).map(shortMaterial))].sort((a, b) =>
      a.localeCompare(b),
    ),
    movementTypes: [...new Set(Object.values(MovementWatchTypeEnum).map(shortMovementType))],
    calibres: [...calibres.values()].sort((a, b) => a.calibre.localeCompare(b.calibre)),
  };
}
