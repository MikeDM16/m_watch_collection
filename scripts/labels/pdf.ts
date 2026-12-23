/**
 * pdf.ts — the label sheets as a print-ready PDF at true size, through
 * Playwright's Chromium: text stays vector with its fonts embedded. A PNG of
 * the same sheets (300 dpi) comes with each, for checking by eye.
 *
 * A card that does not fit its safe area (3 mm in from the cut, 2.5 mm at the top) stops the PDF.
 */

import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";
import { chromium, type Page } from "@playwright/test";

import { getLogo } from "./logos";
import {
  buildSheetHtml,
  OUT_NAME,
  PAGE_H,
  PAGE_W,
  sheetCount,
  type LabelEntry,
  type Mode,
} from "./sheet";

export const LABELS_DIR = path.join(process.cwd(), "scripts", "labels");
export const OUT_DIR = path.join(LABELS_DIR, "out");
export const DATA_FILE = path.join(LABELS_DIR, "labels.json");

export interface CheckItem {
  index: number;
  message: string;
}

export class FitError extends Error {
  constructor(public problems: CheckItem[]) {
    super(`Cards do not fit:\n  ${problems.map((p) => p.message).join("\n  ")}`);
  }
}

export function readLabels(): LabelEntry[] {
  if (!fs.existsSync(DATA_FILE)) return [];
  const data = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8")) as { labels?: LabelEntry[] };
  return data.labels ?? [];
}

export function writeLabels(labels: LabelEntry[]) {
  fs.writeFileSync(DATA_FILE, `${JSON.stringify({ labels }, null, 2)}\n`);
}

/** Every page must be A4 landscape, 841.89 × 595.28 pt (Chromium rounds to within 0.5 pt). */
function checkPdf(file: string, pages: number) {
  const text = fs.readFileSync(file).toString("latin1");
  const boxes = [...text.matchAll(/\/MediaBox\s*\[\s*([\d.\s-]+)\]/g)].map((m) =>
    m[1].trim().split(/\s+/).map(Number),
  );
  if (boxes.length !== pages)
    throw new Error(`${file}: expected ${pages} page(s), found ${boxes.length}`);
  for (const [x0, y0, x1, y1] of boxes) {
    if (Math.abs(x1 - x0 - 841.89) > 0.5 || Math.abs(y1 - y0 - 595.28) > 0.5) {
      throw new Error(`${file}: a page is ${x1 - x0} × ${y1 - y0} pt, not A4 landscape`);
    }
  }
}

/**
 * The simulated gold, photographed once and laid on every card as one plain
 * JPEG. Left as CSS it reaches the PDF as see-through layers on each card,
 * which Firefox's PDF viewer draws as dark or pink smears.
 */
async function bakeGold(page: Page) {
  // The first card's gold, bleed included: its text, the crop marks and the neighbours' bleed (which
  // overlaps it in the gutter) are hidden for the photo.
  await page.addStyleTag({
    content: ".baking .marks, .baking .card:not(.bake), .bake > *{visibility:hidden}",
  });
  const toggle = (on: boolean) =>
    page.evaluate(
      `document.body.classList.toggle('baking', ${on}); document.querySelector('.card').classList.toggle('bake', ${on})`,
    );
  await toggle(true);
  const jpg = await page.locator(".card").first().screenshot({ type: "jpeg", quality: 90 });
  await toggle(false);
  await page.addStyleTag({
    content: `.gold .card{background-image:url("data:image/jpeg;base64,${jpg.toString("base64")}");background-size:100% 100%}`,
  });
}

export interface PdfResult {
  files: string[];
  notes: CheckItem[];
}

export async function renderPdfs(labels: LabelEntry[], modes: Mode[]): Promise<PdfResult> {
  if (labels.length === 0) throw new Error("There are no labels to print.");
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const logos = await Promise.all(labels.map((l) => getLogo(l.brand, !!l.logoBlack)));
  const pages = sheetCount(labels.length);
  const files: string[] = [];
  let notes: CheckItem[] = [];

  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({
      viewport: { width: Math.ceil((PAGE_W / 25.4) * 96), height: Math.ceil((PAGE_H / 25.4) * 96) },
      deviceScaleFactor: 300 / 96,
    });
    for (const mode of modes) {
      const base = path.join(OUT_DIR, OUT_NAME[mode]);
      const html = buildSheetHtml({
        entries: labels,
        logos,
        logoSrc: (i) => `data:image/png;base64,${logos[i]!.png.toString("base64")}`,
        mode,
        fontBase: "../fonts/",
      });
      fs.writeFileSync(`${base}.html`, html);
      await page.goto(pathToFileURL(`${base}.html`).href);
      await page.evaluate("document.fonts.ready.then(() => true)");
      const fontsOk = await page.evaluate(
        `document.fonts.check('400 7.5pt "Inter"') && document.fonts.check('italic 500 9pt "Playfair Display"') && document.fonts.check('600 8.5pt "Inter"')`,
      );
      if (!fontsOk) throw new Error("The label fonts did not load (scripts/labels/fonts).");

      const check = (await page.evaluate("window.fitAndCheck()")) as {
        problems: CheckItem[];
        notes: CheckItem[];
      };
      if (check.problems.length) throw new FitError(check.problems);
      notes = check.notes;

      if (mode === "gold") await bakeGold(page);
      await page.pdf({
        path: `${base}.pdf`,
        width: `${PAGE_W}mm`,
        height: `${PAGE_H}mm`,
        printBackground: true,
        preferCSSPageSize: true,
        margin: { top: "0", right: "0", bottom: "0", left: "0" },
      });
      checkPdf(`${base}.pdf`, pages);
      await page.screenshot({ path: `${base}.png`, fullPage: true });
      files.push(`${base}.pdf`);
    }
  } finally {
    await browser.close();
  }
  return { files, notes };
}
