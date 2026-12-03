"use client";

import { setQueryString, useQueryString } from "@/app/services/useQueryState";
import { clsx } from "clsx";
import { useMemo } from "react";

import Reveal from "../motion/Reveal";
import JournalCardTile, { type JournalCard } from "./JournalCardTile";

export type { JournalCard };

const FILTERS = [
  { key: "", label: "All" },
  { key: "event", label: "Events" },
  { key: "set", label: "Collection sets" },
] as const;

/**
 * The Journal index: every entry as a borderless card, newest first, with the
 * kind filter in the URL (?kind=event). The chips only appear once both kinds
 * exist; a filter with one value is furniture.
 *
 * Reads the URL through useQueryString rather than useSearchParams, so the
 * grid stays in the prerendered HTML. See useQueryState.
 */
export default function JournalIndexGrid({ cards }: { cards: JournalCard[] }) {
  const search = useQueryString();
  const kind = useMemo(() => {
    const raw = new URLSearchParams(search).get("kind");
    return raw === "event" || raw === "set" ? raw : "";
  }, [search]);

  const showFilter = new Set(cards.map((c) => c.kind)).size > 1;
  const visible = kind ? cards.filter((c) => c.kind === kind) : cards;

  const choose = (key: string) => {
    const next = new URLSearchParams(search);
    if (key) next.set("kind", key);
    else next.delete("kind");
    setQueryString(next);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 border-b border-border py-5">
        {showFilter &&
          FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => choose(f.key)}
              aria-pressed={kind === f.key}
              className={clsx("series-filter-chip", kind === f.key && "is-active")}
            >
              {f.label}
            </button>
          ))}
        <span className="num ml-auto text-xs text-muted-foreground">
          {visible.length} {visible.length === 1 ? "entry" : "entries"}
        </span>
      </div>

      <div className="grid gap-x-6 gap-y-14 py-10 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((card, i) => (
          <Reveal key={card.slug} index={i}>
            <JournalCardTile card={card} priority={i < 3} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
