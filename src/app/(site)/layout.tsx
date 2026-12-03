import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import SiteHeader from "../components/chrome/SiteHeader";
import SkipLink from "../components/chrome/SkipLink";

/**
 * Site chrome. Everything public lives under this group; /admin deliberately
 * sits outside it and stays bare, exactly as it does today.
 *
 * The footer is NOT here: a nested layout renders inside its parent's children
 * slot and so cannot replace a parent's footer, and the brand routes need a
 * brand-specific one. Each leaf group owns its footer instead.
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SkipLink />

      <SiteHeader />
      {/* In (site), not the root layout, so /admin stays bare like the header. */}
      <div aria-hidden className="grain" />
      <main id="main">{children}</main>

      {process.env.NODE_ENV === "production" && (
        <>
          <Analytics />
          <SpeedInsights />
        </>
      )}
    </>
  );
}
