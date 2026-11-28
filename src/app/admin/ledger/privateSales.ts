/**
 * Sales made privately (to a friend) live only in the ledger: the repo is
 * public, so their model files never get a saleReport. The admin reports and
 * the workbook matcher add these to the catalogue's own sales, so each still
 * counts as its model's sale. A friend's sale has no fees, so its gross is the
 * payout.
 *
 * Pure, and its imports are type-only: scripts and dev pages both call it.
 */
import type { CatalogueSaleRef, LedgerStore } from "./ledger.types";

/** "2026-03-14" → "14/03/2026". */
const toDmy = (iso: string) => iso.split("-").reverse().join("/");

/** Every watch marked `privateSale`, sold and linked to a model, as a catalogue sale. */
export function privateSales(store: LedgerStore): CatalogueSaleRef[] {
  const out: CatalogueSaleRef[] = [];
  for (const w of store.watches) {
    if (!w.privateSale || w.status !== "sold" || !w.modelFile) continue;
    const sales = store.lines
      .filter((l) => l.direction === "in" && l.kind === "sale")
      .flatMap((l) => {
        const h = l.holders.find((x) => x.id === w.id);
        return h ? [{ date: l.date, amount: l.amount * h.share }] : [];
      })
      .sort((a, b) => a.date.localeCompare(b.date));
    if (!sales.length) continue;
    const price = Math.round(sales.reduce((s, x) => s + x.amount, 0) * 100) / 100;
    out.push({ modelFile: w.modelFile, price, date: toDmy(w.sold ?? sales[0].date) });
  }
  return out;
}
