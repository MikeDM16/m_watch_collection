import { routeToJournal } from "@/app/services/commonFunctions";
import Link from "next/link";

import JournalCardTile, { type JournalCard } from "../journal/JournalCardTile";
import Reveal from "../motion/Reveal";

/**
 * The newest Journal entries on the home page, the way into the Journal from
 * the collection. The cards are the index's own; the page passes them in
 * already narrowed, so journalService stays on the server.
 */
export default function FromTheJournal({ cards, total }: { cards: JournalCard[]; total: number }) {
  if (!cards.length) return null;

  return (
    <section id="FromTheJournal" className="scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto max-w-shell px-[clamp(1rem,4vw,3.5rem)]">
        <div className="flex flex-wrap items-baseline gap-4">
          <h2 className="font-display text-display-m font-medium">From the Journal</h2>
          <Link
            href={routeToJournal()}
            className="lab ml-auto text-brand no-underline underline-offset-4 hover:underline"
          >
            All {total} entries →
          </Link>
        </div>
        <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-muted-foreground">
          Events and collection sets: the watches out among the cars, and photographed together.
        </p>

        <div className="mt-8 grid gap-x-6 gap-y-14 sm:grid-cols-3">
          {cards.map((card, i) => (
            <Reveal key={card.slug} index={i}>
              <JournalCardTile card={card} heading="h3" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
