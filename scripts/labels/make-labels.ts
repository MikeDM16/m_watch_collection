/**
 * make-labels.ts — the label PDFs from scripts/labels/labels.json, without the
 * editor (`npm run labels` is the editor, and its Make PDF does the same).
 *
 * Usage: npm run labels:pdf                 both backgrounds
 *        npm run labels:pdf -- --bg gold    (or --bg none) just one
 * Output: scripts/labels/out/labels-gold.{pdf,png,html}   simulated gold, a proof
 *         scripts/labels/out/labels-print.{pdf,png,html}  ink only, for metallic card
 * Print at "Actual size" / 100 %, never "Fit to page".
 */

import { getLogo, LOGO_MAX_H } from "./logos";
import { DATA_FILE, readLabels, renderPdfs } from "./pdf";
import type { Mode } from "./sheet";

function parseModes(argv: string[]): Mode[] {
  const i = argv.indexOf("--bg");
  if (i === -1) return ["gold", "none"];
  const v = argv[i + 1];
  if (v !== "gold" && v !== "none")
    throw new Error(`--bg takes gold or none, not ${v ?? "nothing"}`);
  return [v];
}

async function main() {
  const modes = parseModes(process.argv.slice(2));
  const labels = readLabels();
  if (labels.length === 0)
    throw new Error(`No labels in ${DATA_FILE} (make them with npm run labels).`);

  console.log(`${labels.length} labels`);
  for (const l of labels) {
    const logo = await getLogo(l.brand, !!l.logoBlack);
    const scale = l.logoScale ?? 1;
    const cut = logo ? logo.heightMm * scale - LOGO_MAX_H : 0;
    console.log(
      `  ${l.brand.padEnd(18)} ` +
        (logo
          ? `logo ${(logo.widthMm * scale).toFixed(1)} × ${Math.min(logo.heightMm * scale, LOGO_MAX_H).toFixed(1)} mm` +
            (scale !== 1 ? `, scale ${scale}` : "") +
            (cut > 0.005 ? `, bottom ${cut.toFixed(1)} mm cut` : "") +
            (l.logoBlack ? ", black" : "")
          : "no logo: brand name in text"),
    );
  }
  const { files, notes } = await renderPdfs(labels, modes);
  for (const n of notes) console.log(`  note: ${n.message}`);
  for (const f of files) console.log(`Written: ${f} (+ .png)`);
  console.log('Print at "Actual size" / 100 %, never "Fit to page".');
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
