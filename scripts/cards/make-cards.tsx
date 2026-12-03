/**
 * make-cards.tsx — the social cards: one 1200x630 JPEG per model, per Journal
 * entry and per brand with a watch on the site, the picture a shared link
 * shows.
 *
 * They are drawn here, once, into the local MWatchCollectionResources checkout
 * (`public/assets/Cards/`), and each page's og:image points at them on GitHub
 * raw. Vercel never draws or serves a card: drawing them on demand with
 * opengraph-image.tsx routes cost ~420 MB of Fast Origin Transfer a day (see
 * socialCard in src/app/siteConfig.ts).
 *
 * Photos come from the same checkout (the 800px variant; a brand's logo as
 * stored), never the network, so a card can be made before the resources repo
 * is pushed.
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
import { brandsDB, type Brand } from "../../src/app/data/brands";
import CollectionIndex, { type CollectionIndexEntry } from "../../src/app/data/collectionIndex";
import type { JournalEntry } from "../../src/app/data/journal/journalTypes";
import { getImgURLForSizeType, SizeType } from "../../src/app/services/commonFunctions";
import journalService from "../../src/app/services/journalService";
import {
  brandCardPath,
  CARD_SIZE,
  CARDS_DIR,
  journalCardPath,
  modelCardPath,
} from "../../src/app/siteConfig";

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

/**
 * A brand's logo for its card. Most marks are drawn on transparency: those
 * become an INK silhouette of their alpha, as the site's logo wall shows them
 * (.logo-mono: brightness(0)). A few are drawn on a filled box (Orient and
 * Camel Trophy on white, Tourist on a photographed dial), where a silhouette
 * is a solid block: those keep their own colours. The two kinds are far apart
 * in how much of their bounding box is opaque (at most 0.54 against at least
 * 0.77), so 0.7 splits them.
 */
async function logoDataUrl(src: string): Promise<string | null> {
  const file = path.join(RESOURCES_DIR, src);
  if (!fs.existsSync(file)) return null;
  const { data, info } = await sharp(file)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height } = info;

  let [left, top, right, bottom] = [width, height, -1, -1];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] <= 20) continue;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
  }
  if (right < 0) return null;
  let solid = 0;
  for (let y = top; y <= bottom; y++) {
    for (let x = left; x <= right; x++) if (data[(y * width + x) * 4 + 3] > 200) solid++;
  }
  const filled = solid / ((right - left + 1) * (bottom - top + 1)) > 0.7;

  if (filled) {
    const png = await sharp(file).png().toBuffer();
    return `data:image/png;base64,${png.toString("base64")}`;
  }
  const ink = [0x16, 0x16, 0x1a];
  for (let i = 0; i < data.length; i += 4) {
    data[i] = ink[0];
    data[i + 1] = ink[1];
    data[i + 2] = ink[2];
  }
  const png = await sharp(data, { raw: { width, height, channels: 4 } })
    .png()
    .toBuffer();
  return `data:image/png;base64,${png.toString("base64")}`;
}

/** The brand card: the logo on the left, the brand and its watches here on the right. */
function BrandCard({
  brand,
  logo,
  watches,
}: {
  brand: Brand;
  logo: string;
  watches: CollectionIndexEntry[];
}) {
  const years = watches.map((w) => w.year);
  const from = Math.min(...years);
  const to = Math.max(...years);
  const kicker = [
    `${watches.length} ${watches.length === 1 ? "watch" : "watches"}`,
    from === to ? `${from}` : `${from}–${to}`,
  ].join(" · ");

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
          padding: 60,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- satori has no next/image. */}
        <img src={logo} alt="" width={420} height={300} style={{ objectFit: "contain" }} />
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
          {kicker}
        </div>

        <div
          style={{
            marginTop: 20,
            fontSize: brand.name.length > 20 ? 56 : 76,
            lineHeight: 1.1,
            fontWeight: 600,
            letterSpacing: -1.5,
          }}
        >
          {brand.name}
        </div>

        {brand.foundedInformation && (
          <div style={{ marginTop: 20, fontSize: 26, color: MUTED }}>
            {`Founded ${brand.foundedInformation.year}`}
          </div>
        )}

        <div style={footer}>M Watch Collection</div>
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
  // A brand gets a card once a watch of it is on the site, as its page does.
  const byBrand = new Map<string, CollectionIndexEntry[]>();
  for (const entry of Object.values(CollectionIndex)) {
    byBrand.set(entry.brand, [...(byBrand.get(entry.brand) ?? []), entry]);
  }

  const jobs: {
    label: string;
    cardPath: string;
    /** What the card needs from the checkout, for the skipped list. */
    needs: string;
    load: () => Promise<string | null>;
    draw: (img: string) => ReactElement;
  }[] = [
    ...Object.values(CollectionIndex).map((entry) => ({
      label: entry.modelFile,
      cardPath: modelCardPath(entry.modelFile),
      needs: getImgURLForSizeType(entry.srcImage, SizeType.GALLERY),
      load: async () => photoDataUrl(entry.srcImage),
      draw: (photo: string) => <ModelCard entry={entry} photo={photo} />,
    })),
    ...journalService.getAll().map((entry) => ({
      label: `journal/${entry.slug}`,
      cardPath: journalCardPath(entry.slug),
      needs: getImgURLForSizeType(entry.cover, SizeType.GALLERY),
      load: async () => photoDataUrl(entry.cover),
      draw: (cover: string) => <JournalCard entry={entry} cover={cover} />,
    })),
    ...brandsDB
      .filter((brand) => byBrand.has(brand.name))
      .map((brand) => ({
        label: `brand/${brand.name}`,
        cardPath: brandCardPath(brand.name),
        needs: brand.logoImg,
        load: () => logoDataUrl(brand.logoImg),
        draw: (logo: string) => (
          <BrandCard brand={brand} logo={logo} watches={byBrand.get(brand.name)!} />
        ),
      })),
  ];

  let written = 0;
  let unchanged = 0;
  let bytes = 0;
  const skipped: string[] = [];

  for (const [i, job] of jobs.entries()) {
    const file = path.join(RESOURCES_DIR, job.cardPath);
    const photo = await job.load();
    if (!photo) {
      skipped.push(`${job.label}  (no ${job.needs})`);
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
    console.log(`Skipped ${skipped.length}, missing from the checkout:`);
    for (const s of skipped) console.log(`  ${s}`);
  }
  if (written || removed.length) console.log("Push the resources repo before deploying the site.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
