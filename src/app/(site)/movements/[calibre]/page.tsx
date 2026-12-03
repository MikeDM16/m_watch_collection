import Breadcrumbs from "@/app/components/common/Breadcrumbs";
import PlateImage from "@/app/components/common/PlateImage";
import WatchTile from "@/app/components/common/WatchTile";
import ContactSheet from "@/app/components/model/ContactSheet";
import MovementSection from "@/app/components/model/MovementSection";
import {
  getExternalResource,
  getImgURLForSizeType,
  routeToMainPageHeader,
  routeToMovement,
  routeToMovementMaker,
  routeToMovements,
  SizeType,
} from "@/app/services/commonFunctions";
import movementService from "@/app/services/movementService";
import { OG_BASE, SITE_CARD } from "@/app/siteConfig";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

// Every calibre is prerendered, and an unknown slug is a real 404: with
// loading.tsx streaming first, notFound() alone would answer 200 (see the
// Journal entry page).
export const dynamicParams = false;

export function generateStaticParams() {
  return movementService.getAll().map((m) => ({ calibre: m.slug }));
}

const watchCount = (n: number) => `${n} ${n === 1 ? "watch" : "watches"}`;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ calibre: string }>;
}): Promise<Metadata> {
  const calibre = movementService.getBySlug((await params).calibre);
  if (!calibre) return { title: "Movements" };

  const n = movementService.getWatches(calibre.slug).length;
  const description = `${calibre.title}, by ${calibre.maker}: its photographs, specification and the ${watchCount(n)} in the M Watch Collection that carry it.`;

  return {
    title: calibre.title,
    description,
    alternates: { canonical: routeToMovement(calibre.slug) },
    // The site's own card, rather than a square movement photo. It has to be
    // named: a page's own openGraph does not inherit the root card.
    openGraph: {
      ...OG_BASE,
      title: calibre.title,
      description,
      images: [SITE_CARD],
    },
  };
}

export default async function CalibrePage({ params }: { params: Promise<{ calibre: string }> }) {
  const calibre = movementService.getBySlug((await params).calibre);
  if (!calibre) notFound();

  const watches = movementService.getWatches(calibre.slug);
  const sameBase = movementService.getSameBase(calibre.slug);
  const hasPhotos = calibre.sliderImages.length > 0;

  const glance: { label: string; value?: string }[] = [
    { label: "Type", value: calibre.details.type },
    { label: "Jewels", value: calibre.details.jewels },
    { label: "Frequency", value: calibre.details.frequency },
    { label: "Reserve", value: calibre.details.reserve },
  ];

  return (
    <div className="mx-auto max-w-shell px-[clamp(1rem,4vw,3.5rem)] pt-24">
      <div className="border-b border-border pb-4">
        <Breadcrumbs
          items={[
            { label: "M Watch Collection", href: routeToMainPageHeader() },
            { label: "Movements", href: routeToMovements() },
            { label: calibre.maker, href: routeToMovementMaker(calibre.makerSlug) },
            { label: calibre.title },
          ]}
        />
      </div>

      {/* Hero plate, as on a model page. A calibre never photographed has no
          plate: the newest watch's photo would read as the movement. */}
      <section
        className={`grid items-center gap-8 py-10 ${hasPhotos ? "lg:grid-cols-[1fr_1fr] lg:gap-14" : ""}`}
      >
        {/* PlateImage, a client component: it carries the variant loader (see
            the model page's hero), and keeps the eager <img> out of the RSC
            payload, so prefetching this page does not download the photo. */}
        {hasPhotos && (
          <PlateImage
            src={getExternalResource(
              getImgURLForSizeType(calibre.sliderImages[0], SizeType.FULL_HD),
            )}
            alt={`${calibre.title} movement`}
            width={1200}
            height={1200}
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority
            className="plate max-h-[58vh] p-4"
          />
        )}

        <div>
          <p className="lab">
            <Link
              href={routeToMovementMaker(calibre.makerSlug)}
              className="no-underline transition-colors hover:text-brand"
            >
              {calibre.maker}
            </Link>
          </p>
          <h1 className="mt-2 font-display text-display-l font-medium">{calibre.title}</h1>
          {calibre.details.modelReference && (
            <p className="num mt-2 text-sm text-muted-foreground">
              {calibre.details.modelReference}
            </p>
          )}

          <dl className="mt-8 grid grid-cols-2 gap-px border border-border bg-border">
            {glance
              .filter((g) => g.value)
              .map((g) => (
                <div key={g.label} className="bg-background p-3">
                  <dt className="lab">{g.label}</dt>
                  <dd className="num mt-1 text-sm">{g.value}</dd>
                </div>
              ))}
          </dl>

          <a
            href="#watches"
            className="lab mt-6 inline-block text-brand underline-offset-4 hover:underline"
          >
            {watchCount(watches.length)} with this calibre ↓
          </a>

          {/* The same base calibre under other names or jewel counts: a brand's
              renamed movement and its ébauche, so a hunt by either finds both. */}
          {sameBase.length > 0 && (
            <div className="mt-6 border-t border-border pt-4">
              <p className="lab">Same base calibre</p>
              <ul className="mt-2 flex list-none flex-wrap gap-x-5 gap-y-1 p-0">
                {sameBase.map((m) => (
                  <li key={m.slug}>
                    <Link
                      href={routeToMovement(m.slug)}
                      className="text-sm text-brand underline-offset-4 hover:underline"
                    >
                      {m.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <ContactSheet images={calibre.sliderImages} />

      <div className="mt-14">
        <MovementSection caliber={calibre} title="Specification" />
      </div>

      <section id="watches" className="mt-16 scroll-mt-28 border-t border-border pt-8">
        <div className="flex flex-wrap items-baseline gap-3">
          <h2 className="font-display text-title">Watches with this calibre</h2>
          <span className="num ml-auto text-sm text-muted-foreground">{watches.length}</span>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5">
          {watches.map((w) => (
            <WatchTile
              key={w.legend}
              brand={w.brand}
              legend={w.legend}
              year={w.year}
              srcImage={w.srcImage}
              hoverSrc={w.hoverSrc}
              sold={w.saleReport !== null || w.returned || w.sold}
              showBrand
            />
          ))}
        </div>
      </section>
    </div>
  );
}
