"use client";

import {
  routeToCollection,
  routeToJournal,
  routeToMainPageAllBrandListing,
  routeToMainPageHeader,
  routeToMovements,
} from "@/app/services/commonFunctions";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import SearchPalette from "../searchBar/SearchPalette";
import ThemeToggle from "../theme/ThemeToggle";
import MobileNav, { type NavLink } from "./MobileNav";

/**
 * Site header. One line at every width, 64px tall, never wraps.
 *
 * Transparent over the hero photograph on load, condensing to a solid surface
 * with a hairline once scrolled past it. Every href and label is byte-identical
 * to the old navbar; search, the theme toggle and the Journal are additions.
 */
export default function SiteHeader() {
  // Solid by default. Only pages that open with a photo band (home, brand) let
  // the header go transparent, and only while the band is still behind it.
  // Model pages open on the page surface, where light-on-light would be
  // unreadable.
  const [solid, setSolid] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    // No band on this page: `solid` already starts true, so there is nothing
    // to observe and nothing to set.
    const band = document.querySelector("[data-hero-band]");
    if (!band) return;

    const io = new IntersectionObserver(
      ([entry]) => setSolid(!entry.isIntersecting),
      // Fires once the band has scrolled up past the 64px header.
      { rootMargin: "-64px 0px 0px 0px", threshold: 0 },
    );
    io.observe(band);
    return () => io.disconnect();
  }, []);

  const links: NavLink[] = [
    { href: routeToCollection(), label: "Collection" },
    { href: routeToMainPageAllBrandListing(), label: "All Brands" },
    { href: routeToMovements(), label: "Movements" },
    { href: routeToJournal(), label: "Journal" },
    { href: "/#PreviousSales", label: "Sales" },
    { href: "/#AboutMe", label: "About Me" },
    { href: "/#Contacts", label: "Contacts" },
  ];

  // The way into the local authoring tools. One link to the /admin page that
  // lists them, so the header does not grow with every tool added.
  if (process.env.NODE_ENV !== "production") {
    links.push({ href: "/admin", label: "Admin" });
  }

  // The section you are in. The home-page anchors never are: they are places
  // on one page, not pages.
  for (const l of links) {
    if (l.href.includes("#")) continue;
    if (pathname === l.href) l.current = "page";
    else if (pathname.startsWith(`${l.href}/`)) l.current = "true";
  }

  return (
    <>
      {/* The anchor target for the footer's "to the top" link. It has to be a
          real element in document flow: while `id="start"` sat on the fixed nav
          below, the browser saw it as permanently in view and scrolled nowhere.
          The nav is `fixed` and so out of flow, which puts this span at the
          very top of the document. */}
      <span id="start" aria-hidden />

      <nav
        aria-label="Primary"
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          solid
            ? "border-b border-border bg-background/90 text-foreground backdrop-blur-md"
            : "border-b border-transparent bg-transparent text-scrim-foreground"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-shell items-center gap-6 px-[clamp(1rem,4vw,3.5rem)]">
          <Link href={routeToMainPageHeader()} className="shrink-0 no-underline">
            <span className="font-wordmark text-xl tracking-wide">M Watch Collection</span>
          </Link>

          {/* Seven links (eight in dev, with Admin) only just fit at 1024px:
              the tighter gap below xl and nowrap keep "All Brands" on one line. */}
          <ul className="ml-auto hidden list-none items-center gap-4 p-0 lg:flex xl:gap-6">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={l.current}
                  className="whitespace-nowrap font-mono text-[0.68rem] uppercase tracking-[0.1em] text-current/75 no-underline underline-offset-[6px] transition-colors hover:text-brand [&[aria-current]]:underline [&[aria-current]]:decoration-brand"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <SearchPalette />
            <ThemeToggle />
            <MobileNav links={links} />
          </div>
        </div>
      </nav>
    </>
  );
}
