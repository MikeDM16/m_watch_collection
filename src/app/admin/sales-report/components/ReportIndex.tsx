"use client";

import { useEffect, useMemo, useState } from "react";

/** A group of the report, and the sections the index lists under it. */
export interface IndexGroup {
  id: string;
  n: number;
  label: string;
  /** What its figures follow, in a word: "Window", "Today". */
  scope: string;
  sections: { id: string; label: string }[];
}

/**
 * How far below the viewport's top a heading counts as reached: under the
 * 64px site header and the mobile bar, where `scroll-mt-28` lands a jump.
 */
const LINE = 120;

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The sales report's index. From lg up, a sticky column beside the report:
 * the window selector (`children`) above the groups, the active group's
 * sections listed under it. Below lg the selector stays in the flow and the
 * groups become one sticky row of chips under the site header.
 *
 * Plain anchors and native jumps, like the journal's contents. The active
 * entry is the last heading whose top has passed under the header. The column
 * must not scroll on its own: the year picker's list is absolute, not portalled,
 * and would be clipped.
 */
export function ReportIndex({
  groups,
  children,
}: {
  groups: IndexGroup[];
  children: React.ReactNode;
}) {
  // By value, so a re-render with the same groups keeps the scroll listener.
  const idsKey = groups.flatMap((g) => [g.id, ...g.sections.map((s) => s.id)]).join(" ");
  const ids = useMemo(() => idsKey.split(" ").filter(Boolean), [idsKey]);
  const [active, setActive] = useState<string | undefined>(ids[0]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const root = document.documentElement;
      // At the very bottom the last sections can never reach the line.
      if (window.innerHeight + window.scrollY >= root.scrollHeight - 2) {
        setActive(ids[ids.length - 1]);
        return;
      }
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= LINE) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [ids]);

  const open =
    groups.find((g) => g.id === active || g.sections.some((s) => s.id === active)) ?? groups[0];

  return (
    <>
      <aside className="mb-6 lg:sticky lg:top-24 lg:mb-0 lg:self-start">
        {children}
        <nav aria-label="Report sections" className="mt-8 hidden lg:block">
          <ol>
            {groups.map((g) => {
              const isOpen = g.id === open?.id;
              return (
                <li key={g.id}>
                  <a
                    href={`#${g.id}`}
                    aria-current={active === g.id ? "location" : undefined}
                    className={`flex items-baseline gap-3 border-l py-2 pl-4 no-underline transition-colors hover:text-brand ${
                      active === g.id
                        ? "border-brand text-brand"
                        : isOpen
                          ? "border-foreground text-foreground"
                          : "border-border text-muted-foreground"
                    }`}
                  >
                    <span className="num text-[0.6875rem] text-muted-foreground">{pad(g.n)}</span>
                    <span className="text-sm font-medium">{g.label}</span>
                    <span className="lab ml-auto">{g.scope}</span>
                  </a>
                  {isOpen && g.sections.length > 0 && (
                    <ol className="pb-2">
                      {g.sections.map((s) => (
                        <li key={s.id}>
                          <a
                            href={`#${s.id}`}
                            aria-current={active === s.id ? "location" : undefined}
                            className={`block border-l py-1 pl-[2.65rem] text-[0.8125rem] no-underline transition-colors hover:text-brand ${
                              active === s.id
                                ? "border-brand text-brand"
                                : "border-border text-muted-foreground"
                            }`}
                          >
                            {s.label}
                          </a>
                        </li>
                      ))}
                    </ol>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </aside>

      {/* Solid, not blurred: a backdrop-filter repaints every frame in Firefox. */}
      <nav
        aria-label="Report groups"
        className="sticky top-16 z-40 mx-[calc(clamp(1rem,4vw,3.5rem)*-1)] mb-8 border-b border-border bg-background px-[clamp(1rem,4vw,3.5rem)] py-2.5 lg:hidden"
      >
        <div className="filter-rail">
          {groups.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              aria-current={g.id === open?.id ? "location" : undefined}
              className={`series-filter-chip no-underline ${g.id === open?.id ? "is-active" : ""}`}
            >
              {g.label}
            </a>
          ))}
        </div>
      </nav>
    </>
  );
}
