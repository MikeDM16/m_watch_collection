import fs from "fs";
import path from "path";
import { RESOURCES_DIR } from "@/app/admin/resourcesDir";
import { applyTextEdits } from "@/app/admin/sourceEdit";
import { NextResponse } from "next/server";

import { devOnly } from "../guard";

const DATA_DIR = path.join(process.cwd(), "src", "app", "data");
const WATCH_MODELS_DIR = path.join(DATA_DIR, "watchModels");
const COLLECTION_DATA_FILE = path.join(DATA_DIR, "admin", "collectionData.tsx");
const REGISTRY_END = "\n};\n\nfunction sortCollection";

interface CreateModelRequest {
  brandFolder: string;
  filename: string;
  fileContent: string;
  collectionEntry: {
    legend: string;
    brandEnumKey: string;
    year: number;
    watchType: string;
    imgFolder: string;
  };
}

/**
 * The create-model wizard's save: the model file, its photo folder in the
 * resources checkout, and its collectionData entry, hidden until the photos are
 * in (the add-watches template). The model editor (/admin/models) adds the
 * photos, picks the cover and hover, and shows the watch on the site.
 */
export async function POST(request: Request) {
  const blocked = devOnly();
  if (blocked) return blocked;

  try {
    const body: CreateModelRequest = await request.json();
    const { brandFolder, filename, fileContent, collectionEntry } = body;

    if (!brandFolder || !filename || !fileContent || !collectionEntry) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const outputPath = path.join(WATCH_MODELS_DIR, brandFolder, filename);
    if (fs.existsSync(outputPath)) {
      return NextResponse.json({ error: `File ${filename} already exists` }, { status: 409 });
    }

    // Dev only, so nothing for the build to trace (see RESOURCES_DIR).
    const imgSrc = `public/assets/Images/${brandFolder}/${collectionEntry.imgFolder}`;
    const imgDir = path.resolve(/*turbopackIgnore: true*/ RESOURCES_DIR, imgSrc);
    if (!imgDir.startsWith(RESOURCES_DIR + path.sep)) {
      return NextResponse.json({ error: `Not a photo folder: ${imgSrc}` }, { status: 400 });
    }

    // The entry key drops the legend's "YYYY " prefix.
    const entryKey = collectionEntry.legend.substring(5);
    const collectionContent = fs.readFileSync(COLLECTION_DATA_FILE, "utf-8");
    if (collectionContent.includes(`"${entryKey}": {`)) {
      return NextResponse.json(
        { error: `collectionData.tsx already has an entry "${entryKey}"` },
        { status: 409 },
      );
    }
    if (!collectionContent.includes(REGISTRY_END)) {
      return NextResponse.json(
        { error: "Could not find the end of CollectionItemsDB in collectionData.tsx" },
        { status: 500 },
      );
    }

    const modelPath = `../watchModels/${brandFolder}/${filename.replace(/\.tsx$/, "")}`;
    const entry = [
      `// Hidden until photos are added (MWatchCollectionResources/Images/${brandFolder}/${collectionEntry.imgFolder})`,
      `// ${JSON.stringify(entryKey)}: {`,
      `//   brand: BrandsEnum.${collectionEntry.brandEnumKey},`,
      `//   legend: ${JSON.stringify(entryKey)},`,
      `//   year: ${collectionEntry.year},`,
      `//   type: WatchTypeEnum.${collectionEntry.watchType},`,
      `//   srcImage: "${imgSrc}/IMG_XXXX.JPG",`,
      `//   hoverSrc: "${imgSrc}/IMG_YYYY.JPG",`,
      `//   href: require("${modelPath}"),`,
      `//   specialCollectionItem: false,`,
      `// },`,
    ]
      .map((line) => `  ${line}`)
      .join("\n");

    // Both files are formatted before either is written, so a file prettier
    // cannot parse leaves the repo as it was.
    const model = await applyTextEdits(fileContent, [], outputPath);
    const collection = await applyTextEdits(
      collectionContent.replace(REGISTRY_END, `\n\n${entry}${REGISTRY_END}`),
      [],
      COLLECTION_DATA_FILE,
    );

    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, model, "utf-8");
    fs.writeFileSync(COLLECTION_DATA_FILE, collection, "utf-8");
    fs.mkdirSync(imgDir, { recursive: true });

    // No index run: a hidden entry is not in the index. Showing the watch from
    // the model editor regenerates it.
    return NextResponse.json({
      success: true,
      modelFile: `src/app/data/watchModels/${brandFolder}/${filename}`,
      imgFolder: imgDir,
    });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
