"use client";

import { CollectionIndexEntry } from "@/app/data/collectionIndex";
import { routeToCollectionBrandModelPage } from "@/app/services/commonFunctions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Fragment, useCallback, useMemo, useState } from "react";

import type { SourceReport } from "../ledger/ledgerSources";
import type { MarketView } from "../ledger/valuation";
import { forSaleNet } from "./collectionStats";
import {
  MarketOverview,
  MarketValueCard,
  UnlinkedNote,
  ValuationTable,
} from "./components/MarketSection";
import {
  CapitalInWatches,
  CashFlow,
  forSaleItems,
  KeptTable,
  MoneyByYear,
  NoDailyNotice,
  StockTable,
} from "./components/MoneySection";
import {
  AdminTable,
  ReportGroup,
  SectionHeader,
  StatTile,
  SubHeader,
  Th,
  WatchLink,
} from "./components/primitives";
import { EVERY_SALE_ID, ProfitabilitySection } from "./components/ProfitabilitySection";
import { ReconciliationPanel } from "./components/ReconciliationPanel";
import { ReportIndex, type IndexGroup } from "./components/ReportIndex";
import { SalesByBrandChart } from "./components/SalesByBrandChart";
import { SalesOverTimeChart } from "./components/SalesOverTimeChart";
import { SourceSection, type SourceModels } from "./components/SourceSection";
import { WindowSelector } from "./components/WindowSelector";
import type { KeptWatchFinancials, SalesFinancials } from "./salesData.types";
import {
  brandBreakdown,
  bucketSalesOverTime,
  computeReport,
  DEFAULT_WINDOW_ID,
  entriesInWindow,
  findWindow,
  formatMoney,
  formatPrice,
  priceOf,
  profitTotals,
  TimeWindowId,
  TOP_BRANDS_LIMIT,
  WINDOW_OPTIONS,
  yearWindowOptions,
} from "./salesStats";

/** Where the report's money figures come from. */
export type ReportSource = "workbook" | "ledger";

const SOURCES: { id: ReportSource; label: string; href: string }[] = [
  { id: "workbook", label: "Workbook", href: "/admin/sales-report" },
  { id: "ledger", label: "Back-office", href: "/admin/sales-report?source=ledger" },
];

/**
 * One block of a group. The first sits straight under the group's heading
 * (its note, if any, as a line above it); the others get a section heading
 * and an entry in the index.
 */
interface Block {
  id: string;
  title: string;
  /** Its index entry, when shorter than the title. */
  label?: string;
  note?: string;
  body: React.ReactNode;
  /** Anchors inside its body that the index lists too. */
  also?: { id: string; label: string }[];
}

interface Group {
  id: string;
  title: string;
  /** What its figures follow, in full, beside its heading. */
  scope: string;
  /** The same in a word, for the index. */
  short: string;
  blocks: Block[];
}

function GroupBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <Fragment key={b.id}>
          {i === 0 ? (
            b.note && <p className="mb-3 text-xs text-muted-foreground">{b.note}</p>
          ) : (
            <SectionHeader as="h3" id={b.id} title={b.title} note={b.note} />
          )}
          {b.body}
        </Fragment>
      ))}
    </>
  );
}

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export default function SalesReportDashboard({
  sold,
  financials,
  stale,
  keptModels = {},
  source = "workbook",
  hasLedger = false,
  ledgerIssues = [],
  sources = null,
  sourceModels = {},
  market = null,
}: {
  sold: CollectionIndexEntry[];
  /** The P&L from the active source, or null until it exists. */
  financials: SalesFinancials | null;
  stale: boolean;
  /** Catalogue brand and legend of each kept watch's model, by modelFile. */
  keptModels?: Record<string, { brand: string; legend: string }>;
  source?: ReportSource;
  /** Has the back-office ledger been seeded (`npm run ledger:import`)? */
  hasLedger?: boolean;
  /** Problems the ledger build found: a line not fully held, a sold watch with no sale. */
  ledgerIssues?: string[];
  /** Where the watches were bought, from the ledger; null before it exists. */
  sources?: SourceReport | null;
  /** Catalogue brand and legend of the watches under each source, by modelFile. */
  sourceModels?: SourceModels;
  /** What the kept watches are worth on Chrono24; null before `npm run chrono24:sync`. */
  market?: MarketView | null;
}) {
  const keptLink = (k: KeptWatchFinancials) => {
    const m = k.modelFile ? keptModels[k.modelFile] : undefined;
    if (!m) return k.label;
    return (
      <Link
        href={routeToCollectionBrandModelPage(m.brand, m.legend)}
        className="underline-offset-4 transition-colors hover:text-brand hover:underline"
        title={k.label === m.legend ? undefined : `Collection tab: ${k.label}`}
      >
        {m.legend}
      </Link>
    );
  };
  // The name keptLink shows, so the kept table sorts by what is read.
  const keptName = useCallback(
    (k: KeptWatchFinancials) => (k.modelFile && keptModels[k.modelFile]?.legend) || k.label,
    [keptModels],
  );
  const [windowId, setWindowId] = useState<TimeWindowId>(DEFAULT_WINDOW_ID);

  const years = useMemo(() => yearWindowOptions(sold), [sold]);
  const opt = useMemo(() => findWindow(windowId, sold), [windowId, sold]);
  const filtered = useMemo(() => entriesInWindow(sold, opt), [sold, opt]);
  const report = useMemo(() => computeReport(filtered), [filtered]);
  const timeData = useMemo(() => bucketSalesOverTime(filtered, opt), [filtered, opt]);
  const brandData = useMemo(() => brandBreakdown(filtered, { top: 10 }), [filtered]);
  // Whether the "Every sale" table renders, so the index lists it only then.
  const covered = useMemo(
    () => (financials ? profitTotals(filtered, financials.byModel).covered : 0),
    [filtered, financials],
  );
  const forSale = useMemo(() => (financials ? forSaleItems(financials) : []), [financials]);

  const isEmpty = report.count === 0;
  const kept = financials?.kept;

  // ───── 01 Sales: follows the window ─────
  const sales: Block[] = isEmpty
    ? [
        {
          id: "sales-overview",
          title: "Overview",
          body: (
            <div className="border border-dashed border-border p-12 text-center text-sm text-muted-foreground">
              No sales in this window.
            </div>
          ),
        },
      ]
    : [
        {
          id: "sales-overview",
          title: "Overview",
          body: (
            <>
              <div className="grid grid-cols-2 border-l border-t border-border md:grid-cols-3 xl:grid-cols-5">
                <StatTile label="Total sold" value={report.count.toString()} />
                <StatTile label="Total revenue" value={formatPrice(report.total)} />
                <StatTile label="Mean" value={formatPrice(report.mean)} />
                <StatTile label="Median" value={formatPrice(report.median)} />
                {report.highest && (
                  <StatTile
                    label="Highest"
                    value={formatPrice(priceOf(report.highest))}
                    sub={<WatchLink entry={report.highest} />}
                  />
                )}
              </div>
              {!financials && (
                <p className="mt-8 border border-dashed border-border p-6 text-sm text-muted-foreground">
                  No profit data yet. Run{" "}
                  <code className="font-mono text-foreground">npm run sales:sync</code> to link each
                  sale to the sales ledger and see real costs, profit and margin here.
                </p>
              )}
            </>
          ),
        },
        ...(financials
          ? [
              {
                id: "profitability",
                title: "Profitability",
                body: (
                  <ProfitabilitySection
                    entries={filtered}
                    fin={financials.byModel}
                    opt={opt}
                    stale={stale}
                  />
                ),
                also: covered ? [{ id: EVERY_SALE_ID, label: "Every sale" }] : [],
              },
            ]
          : []),
        {
          id: "sales-over-time",
          title: "Sales over time",
          body: (
            <Card>
              <CardHeader className="pb-0">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Revenue (bars) &amp; sales count (line)
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <SalesOverTimeChart data={timeData} />
              </CardContent>
            </Card>
          ),
        },
        {
          id: "brands",
          title: "Top brands by revenue",
          label: "Brands",
          body: (
            <>
              <Card>
                <CardContent className="pt-6">
                  <SalesByBrandChart data={brandData} />
                </CardContent>
              </Card>
              <SubHeader title={`Sales by brand (top ${TOP_BRANDS_LIMIT})`} />
              <AdminTable>
                <thead>
                  <tr className="border-b border-border">
                    <Th>Brand</Th>
                    <Th>Sales</Th>
                    <Th>Total</Th>
                    <Th>Mean</Th>
                    <Th>Min</Th>
                    <Th>Max</Th>
                  </tr>
                </thead>
                <tbody>
                  {report.brandRows.map((r) => (
                    <tr
                      key={r.label}
                      className={`border-b border-border/60 ${r.isOther ? "text-muted-foreground" : ""}`}
                    >
                      <td className="py-2 pr-4 font-medium">
                        {r.isOther ? (
                          r.label
                        ) : (
                          <Link
                            href={`/collection/${encodeURIComponent(r.label)}`}
                            className="underline-offset-4 transition-colors hover:text-brand hover:underline"
                          >
                            {r.label}
                          </Link>
                        )}
                      </td>
                      <td className="num py-2 pr-4">{r.count}</td>
                      <td className="num py-2 pr-4">{formatPrice(r.total)}</td>
                      <td className="num py-2 pr-4">{formatPrice(r.mean)}</td>
                      <td className="num py-2 pr-4">
                        {formatPrice(priceOf(r.min))}
                        {!r.isOther && (
                          <span className="text-xs text-muted-foreground">
                            {" "}
                            · <WatchLink entry={r.min} />
                          </span>
                        )}
                      </td>
                      <td className="num py-2 pr-4">
                        {formatPrice(priceOf(r.max))}
                        {!r.isOther && (
                          <span className="text-xs text-muted-foreground">
                            {" "}
                            · <WatchLink entry={r.max} />
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </AdminTable>
            </>
          ),
        },
        {
          id: "top-bottom",
          title: "Top & bottom sales",
          label: "Top & bottom",
          body: (
            <div className="grid grid-cols-1 border-l border-t border-border md:grid-cols-2">
              {report.highest && (
                <div className="border-b border-r border-border p-5">
                  <div className="lab">Highest sale</div>
                  <div className="num mt-2 text-xl font-medium text-brand">
                    {formatPrice(priceOf(report.highest))}
                  </div>
                  <div className="mt-1 text-sm">
                    <WatchLink entry={report.highest} />
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    {report.highest.brand} · {report.highest.saleReport!.date}
                  </div>
                </div>
              )}
              {report.lowest && (
                <div className="border-b border-r border-border p-5">
                  <div className="lab">Lowest sale</div>
                  <div className="num mt-2 text-xl font-medium">
                    {formatPrice(priceOf(report.lowest))}
                  </div>
                  <div className="mt-1 text-sm">
                    <WatchLink entry={report.lowest} />
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    {report.lowest.brand} · {report.lowest.saleReport!.date}
                  </div>
                </div>
              )}
            </div>
          ),
        },
        {
          id: "sales-by-year",
          title: "Sales by year",
          label: "By year",
          body: (
            <AdminTable>
              <thead>
                <tr className="border-b border-border">
                  <Th>Year</Th>
                  <Th>Sales</Th>
                  <Th>Total</Th>
                  <Th>Mean</Th>
                  <Th>Min</Th>
                  <Th>Max</Th>
                </tr>
              </thead>
              <tbody>
                {report.yearRows.map((r) => (
                  <tr key={r.year} className="border-b border-border/60">
                    <td className="num py-2 pr-4 font-medium">{r.year}</td>
                    <td className="num py-2 pr-4">{r.count}</td>
                    <td className="num py-2 pr-4">{formatPrice(r.total)}</td>
                    <td className="num py-2 pr-4">{formatPrice(r.mean)}</td>
                    <td className="num py-2 pr-4">
                      {formatPrice(priceOf(r.min))}{" "}
                      <span className="text-xs text-muted-foreground">
                        · <WatchLink entry={r.min} />
                      </span>
                    </td>
                    <td className="num py-2 pr-4">
                      {formatPrice(priceOf(r.max))}{" "}
                      <span className="text-xs text-muted-foreground">
                        · <WatchLink entry={r.max} />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </AdminTable>
          ),
        },
      ];
  // The ledger's sources: bought and spent are all time, the sales follow the window.
  if (sources)
    sales.push({
      id: "sources",
      title: "Where they came from",
      label: "By source",
      body: (
        <SourceSection
          entries={filtered}
          fin={financials?.byModel ?? null}
          report={sources}
          models={sourceModels}
        />
      ),
    });

  // ───── 02 Collection kept: today ─────
  const keptBlocks: Block[] = [];
  if (market)
    keptBlocks.push(
      { id: "kept-market", title: "Market value", body: <MarketOverview data={market} /> },
      {
        id: "kept-value",
        title: "Value against cost",
        note: "Month by month since the first kept watch was bought.",
        body: <MarketValueCard data={market} />,
      },
      {
        id: "kept-watches",
        title: "Watch by watch",
        note: "Hover a market value for Chrono24's range. Click a column to sort, again to reverse.",
        body: (
          <>
            <ValuationTable rows={market.rows} total />
            <UnlinkedNote data={market} />
          </>
        ),
      },
    );
  if (kept)
    keptBlocks.push({
      id: "kept-cost",
      title: "Cost breakdown",
      note: "The Collection tab. Click a column to sort, again to reverse.",
      body: kept.length ? (
        <KeptTable watches={kept} link={keptLink} name={keptName} />
      ) : (
        <p className="text-sm text-muted-foreground">The Collection tab is empty.</p>
      ),
    });
  const keptCount = kept?.length ?? market?.totals.count;

  // ───── 03 To sell: today ─────
  const toSell: Block[] = [];
  if (financials)
    toSell.push({
      id: "stock",
      title: "Bought to sell, not sold yet",
      label: "Not sold yet",
      note: "Click a column to sort, again to reverse.",
      body: forSale.length ? (
        <StockTable items={forSale} />
      ) : (
        <p className="text-sm text-muted-foreground">Nothing in stock.</p>
      ),
    });
  if (market?.stock.length)
    toSell.push({
      id: "stock-market",
      title: "On Chrono24",
      note: "Stock Chrono24 also values; not in Collection kept's figures.",
      body: <ValuationTable rows={market.stock} total={false} />,
    });
  const forSaleCost = forSale.reduce((s, i) => s + forSaleNet(i), 0);

  // ───── 04 Books: the window's flows, balances at its end; reconciliation all time ─────
  const books: Block[] = [];
  if (financials) {
    if (financials.daily)
      books.push(
        {
          id: "cash-flow",
          title: "Cash flow",
          body: <CashFlow data={financials} opt={opt} source={source} />,
        },
        {
          id: "capital",
          title: "Capital in watches",
          note: "A watch counts from the day money went into it until it sold.",
          body: <CapitalInWatches data={financials} opt={opt} />,
        },
        {
          id: "money-by-year",
          title: "Money by year",
          label: "By year",
          note: "By the date each line moved, like the workbook's Resumo.",
          body: <MoneyByYear data={financials} />,
        },
      );
    else books.push({ id: "cash-flow", title: "Cash flow", body: <NoDailyNotice /> });
    books.push({
      id: "reconciliation",
      title: "Where the ledger's money went",
      label: "Reconciliation",
      note: "All time.",
      body: <ReconciliationPanel data={financials} />,
    });
  }

  const groups: Group[] = [
    {
      id: "sales",
      title: "Sales",
      scope: `${opt.label} · ${plural(report.count, "sale", "sales")}`,
      short: "Window",
      blocks: sales,
    },
    {
      id: "kept",
      title: "Collection kept",
      scope: keptCount === undefined ? "Today" : `Today · ${plural(keptCount, "watch", "watches")}`,
      short: "Today",
      blocks: keptBlocks,
    },
    {
      id: "to-sell",
      title: "To sell",
      scope: financials
        ? `Today · ${plural(forSale.length, "item", "items")} · ${formatMoney(forSaleCost)} at cost`
        : "Today",
      short: "Today",
      blocks: toSell,
    },
    {
      id: "books",
      title: "Books",
      scope: opt.id === "all" ? opt.label : `${opt.label} · reconciliation all time`,
      short: "Window",
      blocks: books,
    },
  ].filter((g) => g.blocks.length > 0);

  const index: IndexGroup[] = groups.map((g, i) => ({
    id: g.id,
    n: i + 1,
    label: g.title,
    scope: g.short,
    sections: g.blocks.flatMap((b, j) => [
      ...(j === 0 ? [] : [{ id: b.id, label: b.label ?? b.title }]),
      ...(b.also ?? []),
    ]),
  }));

  return (
    <div className="pb-24">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="lab">Local tool</p>
          <h1 className="mt-2 font-display text-display-m font-medium">Sales Report</h1>
        </div>
        <div className="flex flex-col items-end gap-3">
          {hasLedger && (
            <nav aria-label="Figures from" className="flex items-center gap-1 text-sm">
              <span className="lab mr-2">Figures from</span>
              {SOURCES.map((s) => (
                <Link
                  key={s.id}
                  href={s.href}
                  aria-current={source === s.id ? "page" : undefined}
                  className={`rounded-sm border px-2.5 py-1 text-xs transition-colors ${
                    source === s.id
                      ? "border-brand text-brand"
                      : "border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {s.label}
                </Link>
              ))}
            </nav>
          )}
          <div className="flex gap-4 text-sm">
            {hasLedger && (
              <Link
                href="/admin/ledger"
                className="text-muted-foreground underline-offset-4 transition-colors hover:text-brand hover:underline"
              >
                Back-office ledger →
              </Link>
            )}
            {financials && source === "workbook" && (
              <Link
                href="/admin/sales-report/review"
                className="text-muted-foreground underline-offset-4 transition-colors hover:text-brand hover:underline"
              >
                Review workbook matches →
              </Link>
            )}
          </div>
        </div>
      </div>

      {ledgerIssues.length > 0 && (
        <div className="mb-6 border border-brand/40 bg-brand/5 px-4 py-3 text-sm">
          The back-office ledger has {ledgerIssues.length}{" "}
          {ledgerIssues.length === 1 ? "problem" : "problems"}, so some figures may be off:
          <ul className="mt-2 list-disc pl-5 text-xs text-muted-foreground">
            {ledgerIssues.slice(0, 8).map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12">
        <ReportIndex groups={index}>
          <div className="flex flex-col gap-3">
            <p className="lab">Window</p>
            <WindowSelector
              value={windowId}
              presets={WINDOW_OPTIONS}
              years={years}
              onChange={setWindowId}
            />
            <p className="text-sm text-muted-foreground">
              Showing <span className="font-medium text-foreground">{opt.label}</span> ·{" "}
              <span className="num">{report.count}</span> {report.count === 1 ? "sale" : "sales"}.
            </p>
          </div>
        </ReportIndex>

        <div className="min-w-0">
          {groups.map((g, i) => (
            <ReportGroup key={g.id} id={g.id} n={i + 1} title={g.title} scope={g.scope}>
              <GroupBlocks blocks={g.blocks} />
            </ReportGroup>
          ))}
        </div>
      </div>
    </div>
  );
}
