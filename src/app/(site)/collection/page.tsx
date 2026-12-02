import SiteFooter from "@/app/components/chrome/SiteFooter";
import CollectionBrowser, {
  type CollectionWatch,
} from "@/app/components/collection/CollectionBrowser";
import Breadcrumbs from "@/app/components/common/Breadcrumbs";
import { parseSeries } from "@/app/data/watchModels/seriesGroup";
import collectionService from "@/app/services/collectionService";
import { routeToCollection, routeToMainPageHeader } from "@/app/services/commonFunctions";
import { watchTerms } from "@/app/services/watchTerms";
import { CARD_SIZE } from "@/app/siteConfig";
import type { Metadata } from "next";

const DESCRIPTION =
  "Every watch in the M Watch Collection, across brands: filter by brand, series, movement and years, or search within for a reference or a calibre.";

export const metadata: Metadata = {
  title: "Collection",
  description: DESCRIPTION,
  alternates: { canonical: routeToCollection() },
  // A page that sets its own openGraph loses the inherited card, so the root
  // card (src/app/opengraph-image.tsx, prerendered) is named here.
  openGraph: {
    title: "Collection",
    description: DESCRIPTION,
    images: [
      { url: "/opengraph-image", ...CARD_SIZE, type: "image/png", alt: "M Watch Collection" },
    ],
  },
};

/**
 * Every watch, filterable across brands: for a hunt that starts from features
 * (a decade, a movement type, what is still here) rather than a brand.
 *
 * The footer is rendered here, not in a collection/layout.tsx: that layout
 * would also wrap the brand pages, whose [brand]/layout.tsx renders their own.
 */
export default function CollectionPage() {
  const entries = Object.values(collectionService.getAllCollectionItems()).sort(
    (a, b) => b.year - a.year,
  );

  // Plain props across the client boundary, so the index stays on the server.
  const watches: CollectionWatch[] = entries.map((e) => ({
    brand: e.brand,
    legend: e.legend,
    year: e.year,
    srcImage: e.srcImage,
    hoverSrc: e.hoverSrc,
    movementTitle: e.movementTitle,
    kind: e.movementKind,
    series: parseSeries(e.series).group,
    sold: e.saleReport !== null || e.returned || e.sold,
    terms: watchTerms(e),
  }));

  const brands = new Set(entries.map((e) => e.brand)).size;
  const years = entries.map((e) => e.year).filter(Boolean);

  return (
    <>
      <div className="mx-auto max-w-shell px-[clamp(1rem,4vw,3.5rem)] pt-24">
        <div className="border-b border-border pb-4">
          <Breadcrumbs
            items={[
              { label: "M Watch Collection", href: routeToMainPageHeader() },
              { label: "Collection" },
            ]}
          />
        </div>

        <header className="py-10">
          <h1 className="font-display text-display-l font-medium">Collection</h1>
          <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-muted-foreground">
            Every watch, across brands. Narrow it by brand, movement and years, or search within for
            a reference or a calibre.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
            {[
              ["Watches", String(entries.length)],
              ["Brands", String(brands)],
              ["Years", `${Math.min(...years)}-${Math.max(...years)}`],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="lab">{label}</p>
                <p className="num mt-1 text-sm">{value}</p>
              </div>
            ))}
          </div>
        </header>

        <CollectionBrowser watches={watches} />
      </div>
      <SiteFooter seed="collection" />
    </>
  );
}
