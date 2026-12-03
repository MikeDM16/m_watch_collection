import { spawnSync } from "child_process";
import fs from "fs";
import path from "path";

/**
 * The photo pipeline in one command, on a folder in MWatchCollectionResources:
 *
 *   npm run photos -- "<folder>"
 *
 *   1_clean_jpg.py      HEIC/PNG/... to clean, metadata-free .JPG
 *   2_make_variants.py  the 200/500/800/1200 variants
 *   3_list_images.py    prints the sliderImages array to paste, or for a folder
 *                       under Images/Journal a Journal entry's photos and sections
 *
 * Step 3 needs the folder's place under public/assets/Images, so it is skipped
 * for a staging folder elsewhere (Downloads). The steps edit photos in place:
 * commit the resources repo first. Each script also runs on its own
 * (scripts/README.md). Python comes from PATH, or from PYTHON if set.
 */

const folder = process.argv[2];
if (!folder || !fs.existsSync(folder) || !fs.statSync(folder).isDirectory()) {
  console.error(folder ? `Not a folder: ${folder}` : 'Usage: npm run photos -- "<folder>"');
  process.exit(2);
}

const python = process.env.PYTHON ?? "python";
const script = (name: string) => path.join(__dirname, name);

function step(name: string, args: string[]) {
  console.log(`\n── ${name} ${"─".repeat(Math.max(0, 60 - name.length))}`);
  const result = spawnSync(python, [script(name), ...args], { stdio: "inherit" });
  if (result.error) {
    console.error(`Could not run ${python}: ${result.error.message}`);
    process.exit(1);
  }
  if (result.status !== 0) process.exit(result.status ?? 1);
}

step("1_clean_jpg.py", [folder]);
step("2_make_variants.py", [folder]);

// "…/public/assets/Images/Omega/1969_Speedmaster" lists as brand folder
// "Omega"; a movement's "Movements/ETA" works the same way.
const parts = path.resolve(folder).split(path.sep);
const at = parts.findIndex(
  (p, i) => p === "Images" && parts[i - 1] === "assets" && parts[i - 2] === "public",
);
const under = at < 0 ? [] : parts.slice(at + 1);
if (under.length < 2) {
  console.log(
    "\nNot under MWatchCollectionResources/public/assets/Images, so nothing to list yet." +
      "\nMove the folder there, then run this again.",
  );
} else if (under[0] === "Journal") {
  step("3_list_images.py", ["--journal", folder]);
} else {
  step("3_list_images.py", [under.slice(0, -1).join("/"), folder]);
}

console.log(
  "\nNext: list the photos in the model (or the Journal entry), run `npm run cards`," +
    "\nthen push MWatchCollectionResources before deploying the site.",
);
