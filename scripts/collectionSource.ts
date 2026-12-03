import fs from "fs";
import path from "path";

import { MovementsDataDB } from "../src/app/data/admin/movementsData";
import type { Caliber } from "../src/app/data/caliberTypes";

/**
 * What collectionData.tsx and movementsData.tsx say beyond their values: the
 * model file behind each registry entry, and each registered calibre's slug.
 * Shared by generate-collection-index.ts and check-data.ts, so the index and
 * its check read the registry the same way.
 */

export const COLLECTION_DATA_FILE = path.resolve(
  __dirname,
  "../src/app/data/admin/collectionData.tsx",
);
export const MODELS_DIR = path.resolve(__dirname, "../src/app/data/watchModels");

/**
 * Registry key -> model file ("Omega/Omega_StayBrite_CK3416_T17_1934"), read
 * from the require("../watchModels/...") line under each key. A require()
 * returns the module, not its path, so the text is the only place it is.
 * Commented-out (hidden) entries match nothing.
 */
export function modelFileByKey(): Record<string, string> {
  const keyToModelFile: Record<string, string> = {};
  let currentKey = "";
  for (const line of fs.readFileSync(COLLECTION_DATA_FILE, "utf-8").split("\n")) {
    const keyMatch = line.match(/^\s+"([^"]+)":\s*\{/);
    if (keyMatch) currentKey = keyMatch[1];
    const reqMatch = line.match(/require\("\.\.?\/watchModels\/([^"]+)"\)/);
    if (reqMatch && currentKey) {
      keyToModelFile[currentKey] = reqMatch[1];
      currentKey = "";
    }
  }
  return keyToModelFile;
}

/**
 * Registered calibre -> its public slug.
 *
 * A model imports its movement file directly, and so does the registry, so
 * under tsx (CommonJS, one instance per module) a registered calibre is the
 * very same object in both. Identity is the match: titles repeat ("Valjoux
 * 7750" exists at 17 and 25 jewels) and derived files are copies, not refs.
 * The registry key is the calibre's public slug; for an alias (FE_233 and
 * FE_233_69 are one object) the first key wins. Inline movements, written as
 * a plain object in the model file, match nothing.
 */
export function registeredCalibreSlugs(): Map<Caliber, string> {
  const toSlug = (key: string) => key.toLowerCase().replace(/_/g, "-");
  const slugOf = new Map<Caliber, string>();
  for (const [key, caliber] of Object.entries(MovementsDataDB)) {
    if (!slugOf.has(caliber)) slugOf.set(caliber, toSlug(key));
  }
  return slugOf;
}

/**
 * `movement: someImport,` means a movement file, which should be registered.
 * An inline movement is an object literal and is expected not to be.
 */
export function importsMovementFile(modelFile: string): boolean {
  const source = fs.readFileSync(path.join(MODELS_DIR, `${modelFile}.tsx`), "utf-8");
  return /^\s*movement:\s*[A-Za-z_$][\w$]*\s*,/m.test(source);
}
