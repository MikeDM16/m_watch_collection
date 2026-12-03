"use client";

import collectionImageLoader from "@/app/services/imageLoader";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";

// The same import specifier the contact sheet uses, so all three resolve to the
// one already-split lightbox chunk.
const LightboxViewer = dynamic(() => import("../common/LightboxViewer"), { ssr: false });

/**
 * The model page's large photograph, as a door into the viewer: it opens on
 * this photograph within the whole record, on any screen, as a thumbnail on the
 * contact sheet does.
 *
 * A client component, which also keeps the eager <img> out of the route's RSC
 * payload: a server-rendered one puts a preload hint there, so every prefetch
 * of this page would download the 1200px photograph (see HeroImage).
 */
export default function HeroPhoto({
  src,
  raw,
  photos,
  alt,
}: {
  /** The resolved 1200px URL the plate shows. */
  src: string;
  /** Its catalogue path, to find it in `photos`. */
  raw: string;
  /** The whole photographic record, as the contact sheet gets it. */
  photos: string[];
  alt: string;
}) {
  const [index, setIndex] = useState(-1);
  // check:data keeps the cover in the record; the fallback is for a watch that
  // somehow isn't, so the viewer still opens on the right photograph.
  const images = photos.includes(raw) ? photos : [raw, ...photos];

  return (
    <>
      <button
        type="button"
        onClick={() => setIndex(images.indexOf(raw))}
        aria-label="Open the photograph"
        className="group relative block w-full cursor-zoom-in overflow-hidden"
      >
        {/* The loader picks the pregenerated variant the screen needs (800 on a
            2x phone, 1200 on a 3x one), straight from GitHub raw: never
            /_next/image (see the note on the page). */}
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={1200}
          loader={collectionImageLoader}
          sizes="(min-width: 1024px) 50vw, 100vw"
          priority
          className="plate max-h-[58vh] p-4"
        />
        {/* aria-hidden: the button already carries its accessible name. */}
        <span aria-hidden className="tile-cue">
          <span className="lab text-foreground">Zoom</span>
        </span>
      </button>

      {index >= 0 && <LightboxViewer images={images} index={index} onClose={() => setIndex(-1)} />}
    </>
  );
}
