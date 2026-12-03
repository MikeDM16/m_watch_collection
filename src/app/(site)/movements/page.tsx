import Breadcrumbs from "@/app/components/common/Breadcrumbs";
import MovementsCatalogue from "@/app/components/movements/MovementsCatalogue";
import { routeToMainPageHeader, routeToMovements } from "@/app/services/commonFunctions";
import movementService from "@/app/services/movementService";
import { OG_BASE, SITE_CARD } from "@/app/siteConfig";
import type { Metadata } from "next";

const DESCRIPTION =
  "Every calibre in the M Watch Collection, by maker: the movements photographed, their specifications and the watches that carry them.";

export const metadata: Metadata = {
  title: "Movements",
  description: DESCRIPTION,
  alternates: { canonical: routeToMovements() },
  openGraph: {
    ...OG_BASE,
    title: "Movements",
    description: DESCRIPTION,
    images: [SITE_CARD],
  },
};

export default function MovementsPage() {
  const groups = movementService.getCatalogue();
  const calibres = groups.reduce((n, g) => n + g.calibres.length, 0);
  const watches = groups.reduce((n, g) => n + g.calibres.reduce((m, c) => m + c.watches, 0), 0);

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

      <MovementsCatalogue groups={groups} />
    </div>
  );
}
