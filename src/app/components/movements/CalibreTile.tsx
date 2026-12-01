import PlateImage from "@/app/components/common/PlateImage";
import {
  getExternalResource,
  getImgURLForSizeType,
  routeToMovement,
  SizeType,
} from "@/app/services/commonFunctions";
import Link from "next/link";

/**
 * One calibre on /movements, borderless like a WatchTile: the movement's photo
 * on its plate, the title, and the jewels and watch count. The jewels are what
 * tell two same-titled calibres apart (Valjoux 7750 at 17 and at 25).
 */
export default function CalibreTile({
  slug,
  title,
  cover,
  jewels,
  watches,
}: {
  slug: string;
  title: string;
  /** Raw resources path, from movementService.getCover. */
  cover: string;
  jewels: number | null;
  watches: number;
}) {
  const meta = [
    jewels !== null && `${jewels} ${jewels === 1 ? "jewel" : "jewels"}`,
    `${watches} ${watches === 1 ? "watch" : "watches"}`,
  ].filter(Boolean);

  return (
    <Link href={routeToMovement(slug)} className="group block text-center no-underline">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <PlateImage
          src={getExternalResource(getImgURLForSizeType(cover, SizeType.GALLERY))}
          alt={title}
          width={800}
          height={800}
          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 15vw"
          loading="lazy"
          className="absolute inset-0 size-full object-contain p-2"
        />
        {/* aria-hidden: the Link takes its accessible name from the caption. */}
        <span aria-hidden className="tile-cue">
          <span className="lab text-foreground">Details</span>
        </span>
      </div>

      <div className="mt-3">
        <div className="text-sm leading-snug transition-colors group-hover:text-brand">{title}</div>
        <div className="num mt-0.5 truncate text-xs text-muted-foreground">{meta.join(" · ")}</div>
      </div>
    </Link>
  );
}
