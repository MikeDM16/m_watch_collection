import Link from "next/link";

import SiteHeader from "./components/chrome/SiteHeader";
import SkipLink from "./components/chrome/SkipLink";
import { routeToMainPageAllBrandListing } from "./services/commonFunctions";

/**
 * A real 404 for every unknown URL, instead of the old redirect to "/", which
 * turned every unknown URL into a soft 404 across 412 pages.
 *
 * A server component. It is bundled into every page, so it must stay light:
 * the old app's /WatchDetails?model= links are resolved by
 * src/app/WatchDetails/page.tsx, not here.
 */
export default function NotFound() {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main
        id="main"
        className="mx-auto flex min-h-[70dvh] max-w-shell flex-col justify-center px-[clamp(1rem,4vw,3.5rem)] pt-24"
      >
        <p className="lab">Error 404</p>
        <h1 className="mt-3 font-display text-display-l font-medium">Page not found</h1>
        <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-muted-foreground">
          That page is not part of the collection. It may have moved, or the link may be older than
          the current site.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="series-filter-chip is-active">
            Home
          </Link>
          <Link href={routeToMainPageAllBrandListing()} className="series-filter-chip">
            All brands
          </Link>
        </div>
      </main>
    </>
  );
}
