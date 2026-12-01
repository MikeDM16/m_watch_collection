/**
 * make-cards.tsx — the social cards: one 1200x630 JPEG per model and per
 * Journal entry, the picture a shared link shows.
 *
 * They are drawn here, once, into the local MWatchCollectionResources checkout
 * (`public/assets/Cards/`), and each page's og:image points at them on GitHub
 * raw. Vercel never draws or serves a card: drawing them on demand with
 * opengraph-image.tsx routes cost ~420 MB of Fast Origin Transfer a day (see
 * socialCard in src/app/siteConfig.ts).
 *
 * Photos come from the same checkout (the 800px variant), never the network, so
 * a card can be made before the resources repo is pushed.
 *
 * Re-runnable: a card is written only when its bytes change, and a card whose
 * model or entry is gone (renamed, removed) is deleted. The Cards tree belongs
 * to this script.
 *
 * Usage: npm run cards        (regenerates the collection index first)
 * Then push the resources repo before deploying the site, or og:image 404s.
 */

import fs from "fs";
import path from "path";
import { ImageResponse } from "next/og";
import type { ReactElement } from "react";
import sharp from "sharp";

import { RESOURCES_DIR } from "../../src/app/admin/resourcesDir";
import CollectionIndex, { type CollectionIndexEntry } from "../../src/app/data/collectionIndex";
import type { JournalEntry } from "../../src/app/data/journal/journalTypes";
import { getImgURLForSizeType, SizeType } from "../../src/app/services/commonFunctions";
import journalService from "../../src/app/services/journalService";
import { CARD_SIZE, CARDS_DIR, journalCardPath, modelCardPath } from "../../src/app/siteConfig";

const PAPER = "#f7f7f6";
const INK = "#16161a";
const MUTED = "#6b6b73";
const BRAND = "#c40d2e";
const RULE = "#dcdcd8";

const JPEG_QUALITY = 82;

const footer = {
  marginTop: 44,
  paddingTop: 22,
  borderTop: `1px solid ${RULE}`,
  fontSize: 22,
  letterSpacing: 3,
  textTransform: "uppercase",
  color: MUTED,
} as const;

/** A local 800px photo variant as a data URL, or null when it is missing. */
function photoDataUrl(src: string): string | null {
  const file = path.join(RESOURCES_DIR, getImgURLForSizeType(src, SizeType.GALLERY));
  if (!fs.existsSync(file)) return null;
  const mime = /\.png$/i.test(file) ? "image/png" : "image/jpeg";
  return `data:${mime};base64,${fs.readFileSync(file).toString("base64")}`;
}

/** The model card: the photograph letterboxed on the left, the piece named on the right. */
function ModelCard({ entry, photo }: { entry: CollectionIndexEntry; photo: string }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: PAPER,
        color: INK,
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          width: 540,
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 40,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- satori has no next/image. */}
        <img src={photo} alt="" width={460} height={460} style={{ objectFit: "contain" }} />
      </div>

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 72px 0 24px",
        }}
      >
        <div style={{ fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: BRAND }}>
          {`${entry.year} · ${entry.brand}`}
        </div>

        <div
          style={{
            marginTop: 20,
            fontSize: entry.legend.length > 34 ? 52 : 68,
            lineHeight: 1.1,
            fontWeight: 600,
            letterSpacing: -1.5,
          }}
        >
          {entry.legend}
        </div>

        {entry.movementTitle && (
          <div style={{ marginTop: 20, fontSize: 26, color: MUTED }}>{entry.movementTitle}</div>
        )}

        <div style={footer}>M Watch Collection</div>
      </div>
    </div>
  );
}

/**
 * The Journal card: the cover cropped to fill the left half, because an event
 * photo is a scene rather than an object, and the title on the right.
 */
function JournalCard({ entry, cover }: { entry: JournalEntry; cover: string }) {
  const kicker = [
    journalService.kindLabel(entry),
    entry.kind === "event" ? journalService.formatDate(entry.date) : entry.brand,
  ]
    .filter(Boolean)
    .join(" · ");
  const subtitle = entry.place ?? entry.dek;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: PAPER,
        color: INK,
        fontFamily: "sans-serif",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- satori has no next/image. */}
      <img src={cover} alt="" width={560} height={630} style={{ objectFit: "cover" }} />

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 64px",
        }}
      >
        <div style={{ fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: BRAND }}>
          {kicker}
        </div>

        <div
          style={{
            marginTop: 20,
            fontSize: entry.title.length > 28 ? 52 : 68,
            lineHeight: 1.1,
            fontWeight: 600,
            letterSpacing: -1.5,
          }}
        >
          {entry.title}
        </div>

        {subtitle && <div style={{ marginTop: 20, fontSize: 26, color: MUTED }}>{subtitle}</div>}

        <div style={footer}>M Watch Collection · Journal</div>
      </div>
    </div>
  );
}

async function toJpeg(element: ReactElement): Promise<Buffer> {
  const png = Buffer.from(await new ImageResponse(element, CARD_SIZE).arrayBuffer());
  return sharp(png).jpeg({ quality: JPEG_QUALITY, mozjpeg: true }).toBuffer();
}

/** Writes only when the bytes differ, so a re-run leaves the resources repo clean. */
function writeIfChanged(file: string, bytes: Buffer): boolean {
  if (fs.existsSync(file) && fs.readFileSync(file).equals(bytes)) return false;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, bytes);
  return true;
}

function listFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const full = path.join(dir, d.name);
    return d.isDirectory() ? listFiles(full) : [full];
  });
}

/** Removes directories left empty, deepest first. Never the root itself. */
function removeEmptyDirs(dir: string, root: string) {
  if (!fs.existsSync(dir)) return;
  for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
    if (d.isDirectory()) removeEmptyDirs(path.join(dir, d.name), root);
  }
  if (dir !== root && fs.readdirSync(dir).length === 0) fs.rmdirSync(dir);
}

async function main() {
  if (!fs.existsSync(path.join(RESOURCES_DIR, "public/assets/Images"))) {
    throw new Error(`No resources checkout at ${RESOURCES_DIR} (set WATCH_RESOURCES_DIR).`);
  }

  const cardsRoot = path.join(RESOURCES_DIR, CARDS_DIR);
  const jobs: {
    label: string;
    cardPath: string;
    src: string;
    draw: (img: string) => ReactElement;
  }[] = [
    ...Object.values(CollectionIndex).map((entry) => ({
      label: entry.modelFile,
      cardPath: modelCardPath(entry.modelFile),
      src: entry.srcImage,
      draw: (photo: string) => <ModelCard entry={entry} photo={photo} />,
    })),
    ...journalService.getAll().map((entry) => ({
      label: `journal/${entry.slug}`,
      cardPath: journalCardPath(entry.slug),
      src: entry.cover,
      draw: (cover: string) => <JournalCard entry={entry} cover={cover} />,
    })),
  ];

  let written = 0;
  let unchanged = 0;
  let bytes = 0;
  const skipped: string[] = [];

  for (const [i, job] of jobs.entries()) {
    const file = path.join(RESOURCES_DIR, job.cardPath);
    const photo = photoDataUrl(job.src);
    if (!photo) {
      skipped.push(`${job.label}  (no ${getImgURLForSizeType(job.src, SizeType.GALLERY)})`);
      continue;
    }
    const jpeg = await toJpeg(job.draw(photo));
    bytes += jpeg.length;
    if (writeIfChanged(file, jpeg)) written++;
    else unchanged++;
    process.stdout.write(`\r${i + 1}/${jobs.length}`);
  }
  process.stdout.write("\n");

  // A card is only removed once its model or entry is gone. One skipped for a
  // missing photo keeps whatever card it already had.
  const keep = new Set(jobs.map((j) => path.normalize(path.join(RESOURCES_DIR, j.cardPath))));
  const removed = listFiles(cardsRoot).filter((f) => !keep.has(path.normalize(f)));
  for (const f of removed) fs.unlinkSync(f);
  removeEmptyDirs(cardsRoot, cardsRoot);

  const made = written + unchanged;
  console.log(
    `Cards: ${written} written, ${unchanged} unchanged, ${removed.length} removed` +
      (made ? `, average ${Math.round(bytes / made / 1024)} KB` : "") +
      ` → ${cardsRoot}`,
  );
  for (const f of removed) console.log(`  removed ${path.relative(RESOURCES_DIR, f)}`);
  if (skipped.length) {
    console.log(`Skipped ${skipped.length}, no 800px photo in the checkout:`);
    for (const s of skipped) console.log(`  ${s}`);
  }
  if (written || removed.length) console.log("Push the resources repo before deploying the site.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
