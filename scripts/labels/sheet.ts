/**
 * sheet.ts — the label sheets as HTML, in millimetres: one A4 landscape page
 * per 15 cards, 3 × 5, 70 × 30 mm, 5 mm gutters, crop marks. The PDF and
 * the editor's preview are both this, so what the editor shows is what
 * prints.
 *
 * Card layout "E1": the brand logo on the left and the year on the right
 * (Playfair Display italic, bordeaux) over a thin bordeaux rule; the model
 * name (Inter semibold); then CASE (size · material) and CALIBRE (movement ·
 * calibre, with jewels · beat rate on a second line), in Inter. A limited
 * edition's number, when given, is a third row, EDITION (Nº 18 of 100), at the
 * size and spacing of the others, running into the bottom margin; its card's
 * text block sits 0.5 mm higher. Nothing else comes closer than 3 mm to the
 * cut edge (2.5 mm at the top): the page script below measures every card. The gold proof's gold bleeds 3 mm past
 * the trim.
 */

import { LOGO_MAX_H, type Logo } from "./logos";

export interface LabelEntry {
  /** The catalogue model it was filled from: `Roamer/Roamer_Louvre_Cushion_1963`. */
  source?: string;
  /** A brandsDB name: picks the logo. */
  brand: string;
  year: string;
  model: string;
  /** Limited-edition number, e.g. "Limited Edition Nº 3236 of 4000": printed as a row, EDITION  Nº 3236 of 4000. */
  edition?: string;
  size: string;
  material: string;
  movement: string;
  calibre: string;
  jewels: string;
  beat: string;
  /** The logo's size: 1 is the largest the header holds; above 1 its bottom is cut away. */
  logoScale?: number;
  /** Print this card's logo near-black instead of in its own colours. */
  logoBlack?: boolean;
}

/** gold: simulated metallic card, a proof. none: ink only, for real metallic card. */
export type Mode = "gold" | "none";
export const OUT_NAME: Record<Mode, string> = { gold: "labels-gold", none: "labels-print" };

// ── Geometry, in mm ─────────────────────────────────────────────────────────
export const PAGE_W = 297;
export const PAGE_H = 210;
const CARD_W = 70;
const CARD_H = 30;
const COLS = 3;
const ROWS = 5;
export const PER_SHEET = COLS * ROWS;
const GUTTER = 5;
const SAFE = 3;
// The margin above the logo is a little less, the same on every card, to give the rows more room.
const SAFE_TOP = 2.5;
// An EDITION row is a fourth data line: at the cards' spacing it runs into the bottom margin (its card's text
// block sits 0.5 mm higher, .ed), and may come this close to the bottom cut (measured to the bottom of its text
// box, which includes room for descenders).
const EDITION_FLOOR = 1.0;
// The gold proof's gold runs this far past the trim, for cutting it from thick paper. Two neighbours' bleeds
// overlap by 1 mm in the middle of a 5 mm gutter and stop 2 mm short of the next card. The print PDF has no
// background, so it has no bleed.
const BLEED = 3;
const GRID_LEFT = (PAGE_W - (COLS * CARD_W + (COLS - 1) * GUTTER)) / 2; // 38.5
const GRID_TOP = (PAGE_H - (ROWS * CARD_H + (ROWS - 1) * GUTTER)) / 2; // 20
// A sheet a hair shorter than the page: Chromium's PDF page comes out
// 0.11 mm under 210 mm, and a full-height sheet would spill a blank page.
export const SHEET_H = 209.5;

// Crop marks extend each cut line from 1 mm off the card. In a 5 mm gutter
// they stop short of the middle so a neighbour's marks never meet them. On
// the gold proof the sheet's outer marks start 1 mm past the bleed; the gutter
// marks can't (the bleeds fill the gutter), so they are drawn over the gold.
const MARK_OFFSET = 1;
const MARK_GUTTER = 1.2;
const MARK_OUTER = 5;
const MARK_STROKE = (0.25 * 25.4) / 72; // 0.25 pt

// ── Colours ─────────────────────────────────────────────────────────────────
const INK = "#1c1a17";
const BORDEAUX = "#c40d2e"; // the site's brand colour (globals.css --brand, light theme)
const YEAR = BORDEAUX;
const RULE = BORDEAUX;
const LABEL = BORDEAUX;

// Sizes for reading at about 40 cm on a reflective card. The data rows never
// shrink: a line too wide is flagged for shortening. The model name may shrink
// to fit, but never below the data rows.
const MODEL_PT = 8.5;
const VAL_PT = 7.5;

export interface SheetOptions {
  entries: LabelEntry[];
  /** One per entry; null draws the brand name instead. */
  logos: (Logo | null)[];
  /** The URL of entry i's logo. */
  logoSrc: (i: number) => string;
  mode: Mode;
  /** Where fonts/ is, relative to the page or absolute, ending in "/". */
  fontBase: string;
  /** The editor's preview: sheets spaced out, card outlines, and the check posted to the parent. */
  preview?: boolean;
}

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const mm = (n: number) => `${+n.toFixed(3)}mm`;
const joinDot = (...parts: string[]) =>
  parts
    .map((p) => p.trim())
    .filter(Boolean)
    .join(" · ");

function cardPosition(k: number) {
  const col = k % COLS;
  const row = Math.floor(k / COLS);
  return {
    col,
    row,
    x: GRID_LEFT + col * (CARD_W + GUTTER),
    y: GRID_TOP + row * (CARD_H + GUTTER),
  };
}

function cropMarks(count: number, bleed: number): string {
  const d: string[] = [];
  // [offset from the card, length] of a mark on an outer side of the grid or in a gutter.
  const side = (outer: boolean) =>
    outer ? [MARK_OFFSET + bleed, MARK_OUTER] : [MARK_OFFSET, MARK_GUTTER];
  for (let k = 0; k < count; k++) {
    const { col, row, x, y } = cardPosition(k);
    const [lo, left] = side(col === 0);
    const [ro, right] = side(col === COLS - 1);
    const [uo, up] = side(row === 0);
    const [bo, down] = side(row === ROWS - 1);
    const x2 = x + CARD_W;
    const y2 = y + CARD_H;
    for (const yy of [y, y2]) {
      d.push(`M${x - lo} ${yy}H${x - lo - left}`);
      d.push(`M${x2 + ro} ${yy}H${x2 + ro + right}`);
    }
    for (const xx of [x, x2]) {
      d.push(`M${xx} ${y - uo}V${y - uo - up}`);
      d.push(`M${xx} ${y2 + bo}V${y2 + bo + down}`);
    }
  }
  return (
    `<svg class="marks" viewBox="0 0 ${PAGE_W} ${SHEET_H}" xmlns="http://www.w3.org/2000/svg">` +
    `<path d="${d.join("")}" fill="none" stroke="#000" stroke-width="${MARK_STROKE.toFixed(4)}"/></svg>`
  );
}

function cardHtml(o: SheetOptions, i: number): string {
  const e = o.entries[i];
  const logo = o.logos[i];
  const { x, y } = cardPosition(i % PER_SHEET);
  const scale = e.logoScale ?? 1;
  // Taller than the header, the logo keeps its scale and loses its bottom (.logo's object-fit).
  const mark = logo
    ? `<img class="logo" src="${esc(o.logoSrc(i))}" alt="${esc(e.brand)}" style="width:${mm(logo.widthMm * scale)};height:${mm(Math.min(logo.heightMm * scale, LOGO_MAX_H))}">`
    : `<span class="brandtext">${esc(e.brand)}</span>`;
  // "Limited Edition Nº 18 of 100" prints as EDITION  Nº 18 of 100; other text prints as typed.
  const edition = e.edition?.trim().replace(/^Limited Edition\s+/i, "");
  const caseLine = joinDot(e.size, e.material);
  const calLine = joinDot(e.movement, e.calibre);
  const detail = joinDot(e.jewels, e.beat);
  const rows: string[] = [];
  if (caseLine)
    rows.push(`<div class="lbl">Case</div><div class="val"><div>${esc(caseLine)}</div></div>`);
  if (calLine || detail) {
    rows.push(
      `<div class="lbl">Calibre</div><div class="val">` +
        (calLine ? `<div>${esc(calLine)}</div>` : "") +
        (detail ? `<div>${esc(detail)}</div>` : "") +
        `</div>`,
    );
  }
  if (edition)
    rows.push(
      `<div class="lbl edition">Edition</div><div class="val edition"><div>${esc(edition)}</div></div>`,
    );
  return `
  <div class="card${edition ? " ed" : ""}" data-index="${i}" data-name="${esc(joinDot(e.brand, e.model) || `Card ${i + 1}`)}" style="left:${mm(x)};top:${mm(y)}">
    <div class="safe">
      <div class="head">${mark}<span class="year">${esc(e.year)}</span></div>
      <div class="rule"></div>
      <div class="model">${esc(e.model)}</div>
      <div class="rows">${rows.join("")}</div>
    </div>
  </div>`;
}

// fontsource's unicode ranges for the two subsets.
const LATIN =
  "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD";
const LATIN_EXT =
  "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF";

function fontFaces(base: string): string {
  const faces: string[] = [];
  const subsets: [string, string][] = [
    ["latin", LATIN],
    ["latin-ext", LATIN_EXT],
  ];
  for (const [subset, range] of subsets) {
    for (const weight of [400, 500, 600]) {
      faces.push(
        `@font-face{font-family:"Inter";font-style:normal;font-weight:${weight};font-display:block;` +
          `src:url("${base}inter-${subset}-${weight}-normal.woff2") format("woff2");unicode-range:${range}}`,
      );
    }
    faces.push(
      `@font-face{font-family:"Playfair Display";font-style:italic;font-weight:500;font-display:block;` +
        `src:url("${base}playfair-display-${subset}-500-italic.woff2") format("woff2");unicode-range:${range}}`,
    );
  }
  return faces.join("\n");
}

// Brushed grain for the simulated gold: stretched horizontal noise. Kept faint,
// like the sheen bands below, so it doesn't read as noise behind small text.
const BRUSHED =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="530" height="227" preserveAspectRatio="none">` +
      `<filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.004 0.9" numOctaves="2" seed="7"/>` +
      `<feColorMatrix values="0 0 0 0 1  0 0 0 0 0.97  0 0 0 0 0.85  0 0 0 0.28 -0.06"/></filter>` +
      `<rect width="100%" height="100%" filter="url(#n)"/></svg>`,
  );

// The card's box grows by the bleed on every side, its padding by the same, so the text stays put.
const GOLD_CSS = `
.gold .card{
  margin:-${BLEED}mm;width:${CARD_W + 2 * BLEED}mm;height:${CARD_H + 2 * BLEED}mm;
  padding:${SAFE_TOP + BLEED}mm ${SAFE + BLEED}mm ${SAFE + BLEED}mm;
  background-color:#d6b765;
  background-image:
    url("${BRUSHED}"),
    linear-gradient(112deg, rgba(255,250,225,0) 16%, rgba(255,250,225,.28) 33%, rgba(255,250,225,0) 47%,
                            rgba(255,246,210,0) 60%, rgba(255,246,210,.16) 71%, rgba(255,246,210,0) 83%),
    linear-gradient(180deg, #ecd798 0%, #dabd70 36%, #c9a455 64%, #ddc27d 100%);
  background-size:100% 100%;
}`;

const PREVIEW_CSS = `
html{background:#d9d5cc}
.sheet{margin:0 0 6mm;box-shadow:0 0.5mm 3mm rgba(0,0,0,.18)}
.none .card{outline:0.15mm dashed rgba(0,0,0,.25)}
.card.bad{outline:0.9mm solid #c0392b;outline-offset:0.5mm}`;

/**
 * Runs in the page: shrinks a model name that would not fit (MODEL_PT down to
 * the data rows' VAL_PT), then lists any text or logo outside its
 * card's 3 mm safe area and any text under 5 pt. The shrink measures the text
 * as the check does, so a name either fits or is flagged. A plain string so no
 * bundler helper leaks into the page.
 */
const PAGE_SCRIPT = `
window.fitAndCheck = function () {
  var PT = 96 / 72, MM = 96 / 25.4, TOL = 0.05 * MM;
  var problems = [], notes = [];
  document.querySelectorAll(".card").forEach(function (card) {
    var index = +card.dataset.index, name = card.dataset.name;
    card.classList.remove("bad");
    var safe = card.querySelector(".safe").getBoundingClientRect();
    var model = card.querySelector(".model");
    model.style.fontSize = "";
    var size = ${MODEL_PT};
    var text = document.createRange();
    text.selectNodeContents(model);
    while (text.getBoundingClientRect().right > safe.right + TOL && size > ${VAL_PT}) {
      size = Math.max(${VAL_PT}, Math.round((size - 0.25) * 100) / 100);
      model.style.fontSize = size + "pt";
    }
    if (size < ${MODEL_PT}) notes.push({ index: index, message: name + ": model name set at " + size + " pt to fit" });
    card.querySelectorAll(".safe *").forEach(function (el) {
      var r, what;
      if (el.tagName === "IMG") { r = el.getBoundingClientRect(); what = "the logo"; }
      else if (el.children.length === 0 && el.textContent.trim()) {
        var range = document.createRange();
        range.selectNodeContents(el);
        r = range.getBoundingClientRect();
        what = '"' + el.textContent.trim() + '"';
        var pt = parseFloat(getComputedStyle(el).fontSize) / PT;
        if (pt < 4.99) problems.push({ index: index, message: name + ": " + what + " is " + pt.toFixed(2) + " pt, under 5 pt" });
      } else return;
      // An EDITION row may run into the bottom margin, down to EDITION_FLOOR from the cut.
      var bottom = el.closest(".edition") ? safe.bottom + ${SAFE - EDITION_FLOOR} * MM : safe.bottom;
      if (r.left < safe.left - TOL || r.right > safe.right + TOL || r.top < safe.top - TOL || r.bottom > bottom + TOL) {
        var over = Math.max(safe.left - r.left, r.right - safe.right, safe.top - r.top, r.bottom - bottom) / MM;
        problems.push({ index: index, message: name + ": " + what + " is " + over.toFixed(2) + " mm outside the safe area" });
        card.classList.add("bad");
      }
    });
  });
  return { problems: problems, notes: notes };
};`;

const PREVIEW_SCRIPT = `
document.fonts.ready.then(function () {
  var result = window.fitAndCheck();
  parent.postMessage({ type: "labels-check", problems: result.problems, notes: result.notes }, "*");
});`;

export function sheetCount(n: number): number {
  return Math.max(1, Math.ceil(n / PER_SHEET));
}

export function buildSheetHtml(o: SheetOptions): string {
  const sheets: string[] = [];
  for (let s = 0; s < sheetCount(o.entries.length); s++) {
    const first = s * PER_SHEET;
    const count = Math.min(PER_SHEET, o.entries.length - first);
    const cards: string[] = [];
    for (let i = first; i < first + count; i++) cards.push(cardHtml(o, i));
    // The marks come after the cards, so the gold's bleed never covers them.
    const bleed = o.mode === "gold" ? BLEED : 0;
    sheets.push(
      `<section class="sheet">${cards.join("")}${count > 0 ? cropMarks(count, bleed) : ""}</section>`,
    );
  }
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Watch labels (${o.mode})</title>
<style>
${fontFaces(o.fontBase)}
@page{size:${PAGE_W}mm ${PAGE_H}mm;margin:0}
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{-webkit-print-color-adjust:exact;print-color-adjust:exact;
  font-family:"Inter";color:${INK};font-kerning:normal;text-rendering:geometricPrecision}
.sheet{position:relative;width:${PAGE_W}mm;height:${SHEET_H}mm;overflow:hidden;background:#fff;break-after:page}
.sheet:last-child{break-after:auto}
.marks{position:absolute;left:0;top:0;width:${PAGE_W}mm;height:${SHEET_H}mm}
.card{position:absolute;width:${CARD_W}mm;height:${CARD_H}mm;padding:${SAFE_TOP}mm ${SAFE}mm ${SAFE}mm}
.safe{width:100%;height:100%;display:flex;flex-direction:column}
.head{height:${LOGO_MAX_H}mm;flex:none;display:flex;align-items:flex-end;justify-content:space-between;gap:3mm}
.logo{display:block;flex:none;object-fit:cover;object-position:top}
.brandtext{font-weight:600;font-size:7pt;line-height:1;letter-spacing:0.14em;text-transform:uppercase;
  white-space:nowrap;text-box:trim-both cap alphabetic}
.year{font-family:"Playfair Display";font-style:italic;font-weight:500;font-size:9pt;line-height:1;
  color:${YEAR};text-box:trim-both cap alphabetic;font-variant-numeric:lining-nums;white-space:nowrap}
/* Every card has the same spacing. An EDITION row (a fourth data line) follows at that spacing and runs into the
   bottom margin; the model name must not shrink to make room for it (flex:none). */
.rule{flex:none;margin-top:1.2mm;border-top:0.3pt solid ${RULE}}
.model{flex:none;margin-top:1.4mm;font-weight:600;font-size:${MODEL_PT}pt;line-height:1.1;
  white-space:nowrap;overflow:hidden;min-height:1em}
.rows{margin-top:1.1mm;display:grid;grid-template-columns:auto 1fr;column-gap:1.6mm;row-gap:0.6mm;
  align-items:baseline}
.lbl{font-weight:500;font-size:6pt;line-height:1;letter-spacing:0.12em;text-transform:uppercase;color:${LABEL}}
.val{font-weight:400;font-size:${VAL_PT}pt;line-height:1.22;white-space:nowrap}
/* An edition card's text block sits 0.5 mm higher, a little further from the bottom cut: the room comes from the
   two gaps above the model name. The header and the rows keep their spacing. */
.ed .rule{margin-top:1mm}
.ed .model{margin-top:1.1mm}
${o.mode === "gold" ? GOLD_CSS : ""}
${o.preview ? PREVIEW_CSS : ""}
</style></head>
<body class="${o.mode}">
${sheets.join("\n")}
<script>${PAGE_SCRIPT}${o.preview ? PREVIEW_SCRIPT : ""}</script>
</body></html>`;
}
