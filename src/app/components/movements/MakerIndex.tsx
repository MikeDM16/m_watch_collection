"use client";

import { useScrollSpy } from "@/app/services/useScrollSpy";
import { useEffect, useRef } from "react";

export interface MakerIndexItem {
  /** The section's id on the page, the maker's slug. */
  id: string;
  label: string;
  /** The full maker name, where `label` is shortened. */
  title: string;
  count: number;
}

/**
 * Brings `el` into view inside its own scroll box, along one axis, without
 * moving the page. `scrollIntoView` would scroll the window too.
 */
function keepInView(box: HTMLElement | null, el: HTMLElement | null, axis: "x" | "y") {
  if (!box || !el || box.clientWidth === 0) return;
  const [start, size, view, pos] =
    axis === "y"
      ? [el.offsetTop, el.offsetHeight, box.clientHeight, box.scrollTop]
      : [el.offsetLeft, el.offsetWidth, box.clientWidth, box.scrollLeft];
  if (start >= pos && start + size <= pos + view) return;
  const centred = start - (view - size) / 2;
  if (axis === "y") box.scrollTop = centred;
  else box.scrollLeft = centred;
}

/**
 * The makers on /movements. From lg up, a sticky column beside the calibres
 * that scrolls on its own, since forty makers are taller than a screen; below
 * lg, one sticky row of chips under the site header. Plain anchors and native
 * jumps, as on the sales report. The current maker is the last section whose
 * heading has passed under the header, and it is kept in view in both.
 *
 * The chip bar is solid, not blurred: a backdrop-filter repaints every frame in
 * Firefox.
 */
export default function MakerIndex({ makers }: { makers: MakerIndexItem[] }) {
  const active = useScrollSpy(makers.map((m) => m.id));
  const listRef = useRef<HTMLOListElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  // The maker the rail and the column already show: the first, as rendered.
  // Only a change moves them, so hydration can't snap back a rail the reader
  // has already swiped along.
  const shown = useRef(makers[0]?.id);

  useEffect(() => {
    if (!active || active === shown.current) return;
    shown.current = active;
    const selector = `[data-maker="${active}"]`;
    keepInView(listRef.current, listRef.current?.querySelector(selector) ?? null, "y");
    keepInView(railRef.current, railRef.current?.querySelector(selector) ?? null, "x");
  }, [active]);

  return (
    <>
      <aside className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
        <p className="lab mb-3 pl-4">Makers</p>
        <nav aria-label="Movement makers">
          <ol
            ref={listRef}
            className="relative max-h-[calc(100dvh-9rem)] overflow-y-auto overscroll-contain [scrollbar-width:thin]"
          >
            {makers.map((m) => (
              <li key={m.id}>
                <a
                  href={`#${m.id}`}
                  data-maker={m.id}
                  title={m.label !== m.title ? m.title : undefined}
                  aria-current={active === m.id ? "location" : undefined}
                  className={`flex items-baseline gap-3 border-l py-1.5 pl-4 pr-2 no-underline transition-colors hover:text-brand ${
                    active === m.id
                      ? "border-brand text-brand"
                      : "border-border text-muted-foreground"
                  }`}
                >
                  <span className="text-sm">{m.label}</span>
                  <span className="num ml-auto text-[0.6875rem]">{m.count}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </aside>

      <nav
        aria-label="Movement makers"
        className="sticky top-16 z-40 mx-[calc(clamp(1rem,4vw,3.5rem)*-1)] mb-8 border-b border-border bg-background px-[clamp(1rem,4vw,3.5rem)] py-2.5 lg:hidden"
      >
        {/* One scrolling row at every width below lg: forty chips wrapped
            would stack into a sticky bar taller than the content under it. */}
        <div
          ref={railRef}
          className="filter-rail relative md:flex-nowrap md:overflow-x-auto md:[scrollbar-width:none]"
        >
          {makers.map((m) => (
            <a
              key={m.id}
              href={`#${m.id}`}
              data-maker={m.id}
              aria-current={active === m.id ? "location" : undefined}
              className={`series-filter-chip no-underline ${active === m.id ? "is-active" : ""}`}
            >
              {m.label}
            </a>
          ))}
        </div>
      </nav>
    </>
  );
}
