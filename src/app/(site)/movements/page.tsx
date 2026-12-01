import Breadcrumbs from "@/app/components/common/Breadcrumbs";
import CalibreTile from "@/app/components/movements/CalibreTile";
import MakerIndex, { type MakerIndexItem } from "@/app/components/movements/MakerIndex";
import { routeToMainPageHeader, routeToMovements } from "@/app/services/commonFunctions";
import movementService from "@/app/services/movementService";
import type { Metadata } from "next";

const DESCRIPTION =
  "Every calibre in the M Watch Collection, by maker: the movements photographed, their specifications and the watches that carry them.";

export const metadata: Metadata = {
  title: "Movements",
  description: DESCRIPTION,
  alternates: { canonical: routeToMovements() },
  openGraph: { title: "Movements", description: DESCRIPTION },
};

/** "FEF (Fabrique d'Ébauches de Fleurier)" reads as "FEF" in the index. */
const shortMaker = (maker: string) => maker.replace(/\s*\(.*\)\s*$/, "") || maker;

export default function MovementsPage() {
  const groups = movementService.getGroups();
  const counts = movementService.getWatchCounts();
  const calibres = groups.reduce((n, g) => n + g.calibres.length, 0);
  const watches = [...counts.values()].reduce((n, c) => n + c, 0);

  const makers: MakerIndexItem[] = groups.map((g) => ({
    id: g.makerSlug,
    label: shortMaker(g.maker),
    title: g.maker,
    count: g.calibres.length,
  }));

  return (
    <div className="mx-auto max-w-shell px-[clamp(1rem,4vw,3.5rem)] pt-24">
      <div className="border-b border-border pb-4">
        <Breadcrumbs
          items={[
            { label: "M Watch Collection", href: routeToMainPageHeader() },
            { label: "Movements" },
          ]}
        />
      </div>

      <header className="py-10">
        <h1 className="font-display text-display-l font-medium">Movements</h1>
        <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-muted-foreground">
          Every calibre in the collection, by maker. Open one for its photographs, its specification
          and the watches that carry it.
        </p>
        <div className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
          {[
            ["Makers", groups.length],
            ["Calibres", calibres],
            ["Watches", watches],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="lab">{label}</p>
              <p className="num mt-1 text-sm">{value}</p>
            </div>
          ))}
        </div>
      </header>

      <div className="pb-16 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12">
        <MakerIndex makers={makers} />

        <div>
          {groups.map((g) => (
            <section
              key={g.makerSlug}
              id={g.makerSlug}
              className="scroll-mt-28 border-t border-border pb-12 pt-6"
            >
              <div className="flex flex-wrap items-baseline gap-3">
                <h2 className="font-display text-title">{g.maker}</h2>
                <span className="num ml-auto text-sm text-muted-foreground">
                  {g.calibres.length}
                </span>
              </div>
              {/* Denser than a brand grid: this page is for scanning, and most
                  makers hold one to three calibres. */}
              <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {g.calibres.map((c) => (
                  <CalibreTile
                    key={c.slug}
                    slug={c.slug}
                    title={c.title}
                    cover={movementService.getCover(c)}
                    jewels={movementService.getJewelCount(c.details.jewels)}
                    watches={counts.get(c.slug) ?? 0}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
