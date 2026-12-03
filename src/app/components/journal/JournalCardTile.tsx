import {
  getExternalResource,
  getImgURLForSizeType,
  routeToJournalEntry,
  SizeType,
} from "@/app/services/commonFunctions";
import Link from "next/link";

import PlateImage from "../common/PlateImage";

/** A Journal entry narrowed to what its card shows: plain props, safe to pass to a client component. */
export interface JournalCard {
  slug: string;
  kind: "event" | "set";
  title: string;
  kicker: string;
  place?: string;
  counts: string;
  cover: string;
}

/**
 * One borderless Journal card: the cover, the kind and date, the title. The
 * Journal index and the home page's row both draw it, with the heading one
 * level under whatever titles the list.
 */
export default function JournalCardTile({
  card,
  priority = false,
  heading: Heading = "h2",
}: {
  card: JournalCard;
  priority?: boolean;
  heading?: "h2" | "h3";
}) {
  return (
    <Link href={routeToJournalEntry(card.slug)} className="group block no-underline">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <PlateImage
          src={getExternalResource(getImgURLForSizeType(card.cover, SizeType.GALLERY))}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 440px"
          priority={priority}
          className="object-cover group-hover:scale-[1.02]"
        />
      </div>
      <p className="lab mt-4">{card.kicker}</p>
      <Heading className="mt-1.5 font-display text-title font-medium leading-tight tracking-tight transition-colors group-hover:text-brand">
        {card.title}
      </Heading>
      {card.place && <p className="mt-1.5 text-sm text-muted-foreground">{card.place}</p>}
      <p className="num mt-2 text-xs text-muted-foreground">{card.counts}</p>
    </Link>
  );
}
