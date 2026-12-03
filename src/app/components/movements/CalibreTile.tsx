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
 * on its plate, the title, and its type (Manual, Automatic, Quartz). The jewels
 * and the watches that carry it are on the calibre's own page.
 */
export default function CalibreTile({
  slug,
  title,
  kind,
  cover,
}: {
  slug: string;
  title: string;
  kind: string | null;
  /** Raw resources path, from movementService.getCover. */
  cover: string;
}) {
  return (
    <Link href={routeToMovement(slug)} className="group block text-center no-underline">
      <div className="relative aspect-square overflow-hidden bg-muted">
        {/* alt="": the caption below names the calibre, and the Link reads it once. */}
        <PlateImage
          src={getExternalResource(getImgURLForSizeType(cover, SizeType.GALLERY))}
          alt=""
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
        {kind && <div className="num mt-0.5 truncate text-xs text-muted-foreground">{kind}</div>}
      </div>
    </Link>
  );
}
