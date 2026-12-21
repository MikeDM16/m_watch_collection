/**
 * logos.ts — a brand's logo as the labels print it: in its own colours, or
 * near-black when a label asks for that (logoBlack), trimmed to its ink and
 * given a size that reads about as heavy as any other logo. The size comes
 * from the logo's ink either way, so switching to black changes its colour,
 * not its weight.
 *
 * Read from the local MWatchCollectionResources checkout (brandsDB's
 * logoImg, or LABEL_ONLY_LOGOS), changed in memory only, cached for the
 * editor's life.
 */

import fs from "fs";
import path from "path";
import sharp from "sharp";

import { RESOURCES_DIR } from "../../src/app/admin/resourcesDir";
import { brandsDB } from "../../src/app/data/brands";

// Every logo gets the same area, so wide wordmarks and compact marks read
// about equally heavy, nudged down a little when its ink is dense (a bold
// wordmark) and up when sparse (thin lines, airy stacks). Each label's
// logoScale corrects what the eye still sees.
const LOGO_AREA = 60; // mm²
const LOGO_REF_DENSITY = 0.2;
const LOGO_DENSITY_POWER = 0.25; // 0 = ignore ink density, 0.5 = equal ink
const LOGO_MIN_H = 2.8;
export const LOGO_MAX_H = 5.5; // also the card header's height
const LOGO_MAX_W = 26;
const INK_RGB = [0x1a, 0x1a, 0x1a];

export interface Logo {
  png: Buffer;
  /** At logoScale 1. */
  widthMm: number;
  heightMm: number;
  /** Share of the trimmed box that is ink, 0–1. */
  density: number;
}

function smoothstep(lo: number, hi: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - lo) / (hi - lo)));
  return t * t * (3 - 2 * t);
}

/**
 * Logos for brands a label uses before brandsDB has them (a watch not in the
 * catalogue yet), in the same resources folder. Drop a line once its brand is
 * in brandsDB.
 */
export const LABEL_ONLY_LOGOS: Record<string, string> = {
  Lancia: "public/assets/Images/Brands_Logos/lancia_logo.PNG",
};

export function logoFile(brandName: string): string | null {
  const logoImg =
    brandsDB.find((b) => b.name === brandName)?.logoImg ?? LABEL_ONLY_LOGOS[brandName];
  if (!logoImg) return null;
  const file = path.join(RESOURCES_DIR, logoImg);
  return fs.existsSync(file) ? file : null;
}

/** The bounding box of the pixels above an alpha, or null when there are none. */
function bounds(alpha: Uint8Array, width: number, height: number, above = 8) {
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (alpha[y * width + x] > above) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  return maxX < 0 ? null : { minX, minY, maxX, maxY };
}

/**
 * A logo in its own colours is the file's image as it is, only its empty
 * transparent margin trimmed. The one exception is a logo drawn on a white
 * rectangle (One, Orient, Camel Trophy, Tonino Lamborghini): when the outline
 * of its opaque part is mostly white, white goes transparent so the card
 * shows through. A logo that is all white (Momo Design) keeps its white.
 *
 * Its ink, which sets its size in either version: dark pixels and saturated
 * ones, however light (Certina's light-green wordmark), but not white or pale
 * grey. In black, the ink is all that prints, so white lettering inside a
 * shield drops out and the card shows through; a logo that is mostly light
 * (drawn for dark backgrounds) falls back to its plain silhouette.
 */
async function makeLogo(file: string, black: boolean): Promise<Logo> {
  const { data, info } = await sharp(file)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const px = width * height;
  const lum = new Float32Array(px);
  const sat = new Float32Array(px);
  const alpha = new Uint8Array(px);
  for (let i = 0; i < px; i++) {
    const r = data[i * 4];
    const g = data[i * 4 + 1];
    const b = data[i * 4 + 2];
    const max = Math.max(r, g, b);
    lum[i] = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    sat[i] = max === 0 ? 0 : (max - Math.min(r, g, b)) / max;
    alpha[i] = data[i * 4 + 3];
  }

  // A white rectangle behind the mark: the outline of the opaque part is white.
  const whiteness = (i: number) =>
    smoothstep(0.86, 0.96, lum[i]) * (1 - smoothstep(0.08, 0.2, sat[i]));
  const box = bounds(alpha, width, height, 200);
  let edge = 0;
  let whiteEdge = 0;
  const onEdge = (x: number, y: number) => {
    const i = y * width + x;
    if (alpha[i] > 200) {
      edge++;
      if (whiteness(i) > 0.5) whiteEdge++;
    }
  };
  if (box) {
    for (let x = box.minX; x <= box.maxX; x++) {
      onEdge(x, box.minY);
      onEdge(x, box.maxY);
    }
    for (let y = box.minY; y <= box.maxY; y++) {
      onEdge(box.minX, y);
      onEdge(box.maxX, y);
    }
  }
  if (edge > 0 && whiteEdge / edge > 0.6) {
    const cleared = alpha.map((a, i) => Math.round(a * (1 - whiteness(i))));
    const sum = (arr: Uint8Array) => arr.reduce((t, v) => t + v, 0);
    if (sum(cleared) > 0.1 * sum(alpha)) alpha.set(cleared);
  }

  const inkAlpha = new Uint8Array(px);
  let inkSum = 0;
  let alphaSum = 0;
  for (let i = 0; i < px; i++) {
    const ink = Math.max(1 - smoothstep(0.55, 0.85, lum[i]), smoothstep(0.2, 0.45, sat[i]));
    inkAlpha[i] = Math.round(alpha[i] * ink);
    inkSum += inkAlpha[i];
    alphaSum += alpha[i];
  }
  if (inkSum < 0.2 * alphaSum) inkAlpha.set(alpha);

  // The trim: what prints (the ink in black, every visible pixel in colour).
  const trim = bounds(black ? inkAlpha : alpha, width, height);
  if (!trim) throw new Error(`The logo has no visible pixels: ${file}`);
  const { minX, minY, maxX, maxY } = trim;
  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;

  const out = Buffer.alloc(cropW * cropH * 4);
  let cropInk = 0;
  for (let y = 0; y < cropH; y++) {
    for (let x = 0; x < cropW; x++) {
      const i = (y + minY) * width + (x + minX);
      const o = (y * cropW + x) * 4;
      if (black) {
        out[o] = INK_RGB[0];
        out[o + 1] = INK_RGB[1];
        out[o + 2] = INK_RGB[2];
        out[o + 3] = inkAlpha[i];
      } else {
        data.copy(out, o, i * 4, i * 4 + 3);
        out[o + 3] = alpha[i]; // the file's own, except under a white rectangle
      }
      cropInk += inkAlpha[i];
    }
  }
  const png = await sharp(out, { raw: { width: cropW, height: cropH, channels: 4 } })
    .png()
    .toBuffer();

  const aspect = cropW / cropH;
  const density = cropInk / (cropW * cropH * 255);
  const area = LOGO_AREA * Math.pow(LOGO_REF_DENSITY / density, 2 * LOGO_DENSITY_POWER);
  let h = Math.min(LOGO_MAX_H, Math.max(LOGO_MIN_H, Math.sqrt(area / aspect)));
  let w = h * aspect;
  if (w > LOGO_MAX_W) {
    w = LOGO_MAX_W;
    h = w / aspect;
  }
  return { png, widthMm: w, heightMm: h, density };
}

const cache = new Map<string, Promise<Logo | null>>();

/** The brand's prepared logo, in colour or black, or null when brandsDB has none on disk. */
export function getLogo(brandName: string, black = false): Promise<Logo | null> {
  const key = `${black ? "black" : "colour"}|${brandName}`;
  let hit = cache.get(key);
  if (!hit) {
    const file = logoFile(brandName);
    hit = file ? makeLogo(file, black) : Promise.resolve(null);
    cache.set(key, hit);
  }
  return hit;
}
